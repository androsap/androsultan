import { createServer } from 'node:http'
import sirv from 'sirv'
import { createApi } from './api.js'

const api = createApi()
const assets = sirv('dist', { single: true, gzip: true })
const port = Number(process.env.PORT) || 3000

createServer((req, res) => api(req, res, () => assets(req, res))).listen(port, () =>
  console.log(`Website running at http://localhost:${port}`),
)
