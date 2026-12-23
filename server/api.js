import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'

// Di Railway, database otomatis disimpan di volume yang terpasang.
const volume = process.env.RAILWAY_VOLUME_MOUNT_PATH
const defaultPath = process.env.DB_PATH || (volume ? join(volume, 'messages.db') : 'data/messages.db')

// Proxy Railway mengisi X-Real-IP dengan alamat asli pengunjung.
// Di tempat lain header ini bisa dipalsukan, jadi diabaikan.
const clientIp = (req) =>
  (process.env.RAILWAY_PROJECT_ID && req.headers['x-real-ip']) || req.socket.remoteAddress

export function openDb(path = defaultPath) {
  mkdirSync(dirname(path), { recursive: true })
  const db = new DatabaseSync(path)
  db.exec(`CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
  )`)
  return db
}

const LIMIT = 5
const WINDOW = 10 * 60 * 1000
const MAX_BODY = 32 * 1024

const clean = (v, max) => (typeof v === 'string' && v.trim() && v.trim().length <= max ? v.trim() : null)

// Middleware untuk server Vite (dev) dan server/index.js (produksi).
export function createApi(db = openDb()) {
  const insert = db.prepare('INSERT INTO messages (name, email, message) VALUES (?, ?, ?)')
  const hits = new Map()

  const limited = (ip) => {
    const now = Date.now()
    for (const [key, times] of hits) if (now - times.at(-1) > WINDOW) hits.delete(key)
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW)
    if (recent.length >= LIMIT) return true
    hits.set(ip, [...recent, now])
    return false
  }

  return async (req, res, next) => {
    const path = req.url.split('?')[0]
    if (!path.startsWith('/api/')) return next()
    const send = (code, body) => {
      res.writeHead(code, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify(body))
    }
    try {
      if (path !== '/api/messages') return send(404, { error: 'not_found' })
      if (req.method !== 'POST') return send(405, { error: 'method_not_allowed' })
      if (!req.headers['content-type']?.startsWith('application/json')) return send(415, { error: 'json_only' })

      const chunks = []
      let size = 0
      for await (const chunk of req) {
        size += chunk.length
        if (size > MAX_BODY) return send(413, { error: 'too_large' })
        chunks.push(chunk)
      }
      let body
      try { body = JSON.parse(Buffer.concat(chunks).toString()) } catch { return send(400, { error: 'bad_json' }) }

      if (body?.website) return send(201, { ok: true }) // jebakan bot: pura-pura berhasil
      const name = clean(body?.name, 100)
      const email = clean(body?.email, 200)
      const message = clean(body?.message, 5000)
      if (!name || !message || !email || !/^\S+@\S+$/.test(email)) return send(400, { error: 'invalid' })
      if (limited(clientIp(req))) return send(429, { error: 'rate_limited' })

      insert.run(name, email, message)
      send(201, { ok: true })
    } catch (err) {
      console.error('Failed to save message:', err)
      if (!res.headersSent) send(500, { error: 'server_error' })
    }
  }
}
