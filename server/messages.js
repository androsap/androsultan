// Tampilkan pesan yang masuk: npm run messages
import { openDb } from './api.js'

const rows = openDb().prepare('SELECT * FROM messages ORDER BY id DESC').all()
if (!rows.length) console.log('No messages yet.')
// Buang karakter kontrol supaya isi pesan tidak bisa memanipulasi terminal.
const safe = (s) => s.replace(/[\x00-\x09\x0b-\x1f\x7f-\x9f]/g, '')
for (const r of rows) console.log(`#${r.id} | ${r.created_at} | ${safe(r.name)} <${safe(r.email)}>\n${safe(r.message)}\n`)
