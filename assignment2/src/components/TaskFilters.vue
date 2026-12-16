<script setup>
import { useTodoStore } from '../stores/todos'

const store = useTodoStore()
const filters = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
]
</script>

<template>
  <div class="filters" role="group" aria-label="Filter tasks">
    <button
      v-for="filter in filters"
      :key="filter.key"
      type="button"
      :class="{ 'filters__button--active': store.filter === filter.key }"
      :aria-pressed="store.filter === filter.key"
      @click="store.setFilter(filter.key)"
    >
      {{ filter.label }}
      <span class="count">
        {{ filter.key === 'all' ? store.tasks.length : filter.key === 'active' ? store.activeCount : store.completedCount }}
      </span>
    </button>
  </div>
</template>
