import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import { createDatabase } from './db.js'
import { createApp } from './app.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(here, '..')
const isProduction = process.env.NODE_ENV === 'production'
const port = Number(process.env.PORT) || 3001
const dbFile = process.env.DB_FILE || path.join(projectRoot, 'data', 'todos.db')

const db = createDatabase(dbFile)
const app = createApp(db)

if (isProduction) {
  // In production one process serves both the API and the built SPA.
  const dist = path.join(projectRoot, 'dist')
  app.use(express.static(dist))
  app.get('/{*path}', (_req, res) => res.sendFile(path.join(dist, 'index.html')))
}

const server = app.listen(port, () => {
  console.log(`To-do API listening on http://localhost:${port}`)
})

function shutdown() {
  server.close(() => {
    db.close()
    process.exit(0)
  })
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
