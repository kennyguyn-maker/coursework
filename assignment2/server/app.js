import express from 'express'
import { toTask } from './db.js'

/** A title is valid only when it contains at least one non-space character. */
export function normaliseTitle(value) {
  return typeof value === 'string' ? value.trim() : ''
}

/**
 * Build the Express application around a SQLite database.
 * Keeping this separate from server/index.js lets the tests use an in-memory DB.
 */
export function createApp(db) {
  const app = express()
  app.use(express.json())

  const listTasks = db.prepare('SELECT * FROM tasks ORDER BY id DESC')
  const findTask = db.prepare('SELECT * FROM tasks WHERE id = ?')
  const insertTask = db.prepare('INSERT INTO tasks (title) VALUES (?)')
  const renameTask = db.prepare(
    "UPDATE tasks SET title = ?, updated_at = datetime('now') WHERE id = ?",
  )
  const setCompleted = db.prepare(
    "UPDATE tasks SET completed = ?, updated_at = datetime('now') WHERE id = ?",
  )
  const removeTask = db.prepare('DELETE FROM tasks WHERE id = ?')

  // List all tasks. This is the state the client refreshes from on load.
  app.get('/api/tasks', (_req, res) => {
    const tasks = listTasks.all().map(toTask)
    res.json(tasks)
  })

  // Add a task. New tasks always start as active (completed = 0 by default).
  app.post('/api/tasks', (req, res) => {
    const title = normaliseTitle(req.body?.title)
    if (!title) {
      return res.status(400).json({ error: 'Please enter a task title.' })
    }
    const result = insertTask.run(title)
    return res.status(201).json(toTask(findTask.get(result.lastInsertRowid)))
  })

  // Rename a task and/or change its completed state.
  app.patch('/api/tasks/:id', (req, res) => {
    const id = Number(req.params.id)
    const existing = Number.isInteger(id) ? findTask.get(id) : undefined
    if (!existing) {
      return res.status(404).json({ error: 'Task not found.' })
    }

    const body = req.body ?? {}
    if (Object.hasOwn(body, 'title')) {
      const title = normaliseTitle(body.title)
      if (!title) {
        return res.status(400).json({ error: 'Please enter a task title.' })
      }
      renameTask.run(title, id)
    }
    if (Object.hasOwn(body, 'completed')) {
      if (typeof body.completed !== 'boolean') {
        return res.status(400).json({ error: 'Completed must be true or false.' })
      }
      setCompleted.run(body.completed ? 1 : 0, id)
    }

    return res.json(toTask(findTask.get(id)))
  })

  // Delete a task permanently.
  app.delete('/api/tasks/:id', (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
      return res.status(404).json({ error: 'Task not found.' })
    }
    const result = removeTask.run(id)
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Task not found.' })
    }
    return res.status(204).end()
  })

  // Malformed JSON and unexpected server errors return a readable message.
  app.use((err, _req, res, _next) => {
    if (err instanceof SyntaxError && 'body' in err) {
      return res.status(400).json({ error: 'Request body is not valid JSON.' })
    }
    console.error(err)
    return res.status(500).json({ error: 'Saving failed. Please try again.' })
  })

  return app
}
