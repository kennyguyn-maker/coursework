import { defineStore } from 'pinia'

async function readError(response) {
  try {
    const body = await response.json()
    return body.error || 'Something went wrong. Please try again.'
  } catch {
    return 'Something went wrong. Please try again.'
  }
}

export const useTodoStore = defineStore('todos', {
  state: () => ({
    tasks: [],
    filter: 'all',
    loading: false,
    // A general save/load error, shown as a banner.
    error: '',
    // A validation message for the add form.
    formError: '',
  }),

  getters: {
    activeCount: (state) => state.tasks.filter((task) => !task.completed).length,
    completedCount: (state) => state.tasks.filter((task) => task.completed).length,
    visibleTasks(state) {
      if (state.filter === 'active') return state.tasks.filter((task) => !task.completed)
      if (state.filter === 'completed') return state.tasks.filter((task) => task.completed)
      return state.tasks
    },
  },

  actions: {
    clearError() {
      this.error = ''
    },
    clearFormError() {
      this.formError = ''
    },
    setFilter(filter) {
      this.filter = filter
    },

    async fetchTasks() {
      this.loading = true
      this.error = ''
      try {
        const response = await fetch('/api/tasks')
        if (!response.ok) throw new Error(await readError(response))
        // Replace local state with the saved state from the server.
        this.tasks = await response.json()
      } catch (error) {
        this.error = error.message || 'Could not load tasks. Please try again.'
      } finally {
        this.loading = false
      }
    },

    async addTask(title) {
      const clean = typeof title === 'string' ? title.trim() : ''
      if (!clean) {
        this.formError = 'Please enter a task title.'
        return false
      }
      this.formError = ''
      this.error = ''
      try {
        const response = await fetch('/api/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: clean }),
        })
        if (!response.ok) throw new Error(await readError(response))
        const task = await response.json()
        // Only change local state after the save succeeds, so a failure keeps
        // the last saved task list visible.
        this.tasks.unshift(task)
        return true
      } catch (error) {
        this.error = error.message || 'Saving failed. Please try again.'
        return false
      }
    },

    async renameTask(id, title) {
      const clean = typeof title === 'string' ? title.trim() : ''
      if (!clean) {
        this.error = 'Please enter a task title.'
        return false
      }
      this.error = ''
      try {
        const response = await fetch(`/api/tasks/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: clean }),
        })
        if (!response.ok) throw new Error(await readError(response))
        const saved = await response.json()
        const index = this.tasks.findIndex((task) => task.id === id)
        if (index !== -1) this.tasks[index] = saved
        return true
      } catch (error) {
        this.error = error.message || 'Saving failed. Please try again.'
        return false
      }
    },

    async toggleTask(task) {
      const next = !task.completed
      this.error = ''
      try {
        const response = await fetch(`/api/tasks/${task.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ completed: next }),
        })
        if (!response.ok) throw new Error(await readError(response))
        const saved = await response.json()
        const index = this.tasks.findIndex((item) => item.id === task.id)
        if (index !== -1) this.tasks[index] = saved
      } catch (error) {
        // Local state is untouched, so the last saved title and status remain.
        this.error = error.message || 'Saving failed. Please try again.'
      }
    },

    async removeTask(id) {
      this.error = ''
      try {
        const response = await fetch(`/api/tasks/${id}`, { method: 'DELETE' })
        if (!response.ok) throw new Error(await readError(response))
        this.tasks = this.tasks.filter((task) => task.id !== id)
      } catch (error) {
        this.error = error.message || 'Deleting failed. Please try again.'
      }
    },
  },
})
