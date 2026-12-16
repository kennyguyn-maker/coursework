import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createApp } from '../app.js'
import { createDatabase } from '../db.js'

let server
let baseUrl

before(async () => {
  const db = createDatabase(':memory:')
  server = createApp(db).listen(0)
  await new Promise((resolve) => server.once('listening', resolve))
  baseUrl = `http://127.0.0.1:${server.address().port}`
})

after(async () => {
  await new Promise((resolve) => server.close(resolve))
})

async function request(path, options) {
  const response = await fetch(`${baseUrl}${path}`, options)
  const text = await response.text()
  return { status: response.status, body: text ? JSON.parse(text) : null }
}

const json = (method, body) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})

test('blank titles are rejected and leave the list unchanged', async () => {
  const blank = await request('/api/tasks', json('POST', { title: '   ' }))
  assert.equal(blank.status, 400)
  assert.match(blank.body.error, /enter a task title/i)

  const list = await request('/api/tasks')
  assert.deepEqual(list.body, [])
})

test('new tasks start active and can be listed', async () => {
  const created = await request('/api/tasks', json('POST', { title: 'Write the report' }))
  assert.equal(created.status, 201)
  assert.equal(created.body.title, 'Write the report')
  assert.equal(created.body.completed, false)

  const list = await request('/api/tasks')
  assert.equal(list.body.length, 1)
  assert.equal(list.body[0].id, created.body.id)
})

test('tasks can be renamed and marked complete or active again', async () => {
  const created = await request('/api/tasks', json('POST', { title: 'Draft slides' }))
  const id = created.body.id

  const renamed = await request(`/api/tasks/${id}`, json('PATCH', { title: 'Finish slides' }))
  assert.equal(renamed.status, 200)
  assert.equal(renamed.body.title, 'Finish slides')
  assert.equal(renamed.body.completed, false)

  const completed = await request(`/api/tasks/${id}`, json('PATCH', { completed: true }))
  assert.equal(completed.body.completed, true)

  const activeAgain = await request(`/api/tasks/${id}`, json('PATCH', { completed: false }))
  assert.equal(activeAgain.body.completed, false)
})

test('deleting a task keeps it deleted', async () => {
  const created = await request('/api/tasks', json('POST', { title: 'Temporary task' }))
  const id = created.body.id

  const removed = await request(`/api/tasks/${id}`, { method: 'DELETE' })
  assert.equal(removed.status, 204)

  const missing = await request(`/api/tasks/${id}`, json('PATCH', { completed: true }))
  assert.equal(missing.status, 404)

  const list = await request('/api/tasks')
  assert.equal(list.body.some((task) => task.id === id), false)
})

test('invalid ids and non-boolean completed values are rejected', async () => {
  const badId = await request('/api/tasks/not-a-number', { method: 'DELETE' })
  assert.equal(badId.status, 404)

  const created = await request('/api/tasks', json('POST', { title: 'Check validation' }))
  const badValue = await request(
    `/api/tasks/${created.body.id}`,
    json('PATCH', { completed: 'yes' }),
  )
  assert.equal(badValue.status, 400)
})
