<script setup>
import { onMounted } from 'vue'
import { useTodoStore } from './stores/todos'
import TaskInput from './components/TaskInput.vue'
import TaskFilters from './components/TaskFilters.vue'
import TaskItem from './components/TaskItem.vue'

const store = useTodoStore()
onMounted(() => store.fetchTasks())
</script>

<template>
  <main class="app">
    <header class="header">
      <div class="brand">
        <span class="brand__mark" aria-hidden="true">✓</span>
        <div>
          <h1>Tidy</h1>
          <p>A calm place to keep track of your tasks</p>
        </div>
      </div>
    </header>

    <section class="card" aria-label="To-do list">
      <TaskInput />

      <div v-if="store.error" class="banner" role="alert">
        <span>{{ store.error }}</span>
        <button type="button" aria-label="Dismiss message" @click="store.clearError()">&times;</button>
      </div>

      <TaskFilters />

      <p v-if="store.loading" class="status">Loading your tasks…</p>

      <ul v-else-if="store.visibleTasks.length" class="tasks">
        <TaskItem v-for="task in store.visibleTasks" :key="task.id" :task="task" />
      </ul>

      <p v-else class="status empty">
        {{
          store.filter === 'active'
            ? 'No active tasks. Enjoy the quiet.'
            : store.filter === 'completed'
              ? 'No completed tasks yet.'
              : 'Your list is empty. Add a task above to get started.'
        }}
      </p>

      <footer class="footer">
        <span>{{ store.activeCount }} active</span>
        <span>{{ store.completedCount }} completed</span>
      </footer>
    </section>

    <p class="hint">Your tasks are saved to a local database and stay here after a refresh.</p>
  </main>
</template>
