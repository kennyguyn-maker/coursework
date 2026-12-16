<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todos'

const store = useTodoStore()
const title = ref('')

async function submit() {
  const added = await store.addTask(title.value)
  if (added) title.value = ''
}
</script>

<template>
  <form class="task-input" @submit.prevent="submit">
    <label class="sr-only" for="new-task">New task</label>
    <input
      id="new-task"
      v-model="title"
      type="text"
      maxlength="120"
      placeholder="What needs to be done?"
      autocomplete="off"
      @input="store.clearFormError()"
    />
    <button type="submit">Add task</button>
  </form>
  <p v-if="store.formError" class="form-error" role="alert">{{ store.formError }}</p>
</template>
