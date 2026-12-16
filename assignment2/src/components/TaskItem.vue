<script setup>
import { nextTick, ref } from 'vue'
import { useTodoStore } from '../stores/todos'

const props = defineProps({
  task: { type: Object, required: true },
})
const store = useTodoStore()
const editing = ref(false)
const draft = ref('')
const input = ref(null)

async function startEditing() {
  draft.value = props.task.title
  editing.value = true
  await nextTick()
  input.value?.focus()
}

async function save() {
  const ok = await store.renameTask(props.task.id, draft.value)
  if (ok) editing.value = false
}

function cancel() {
  editing.value = false
  draft.value = ''
}
</script>

<template>
  <li class="task" :class="{ 'task--done': task.completed }">
    <label class="check">
      <input
        type="checkbox"
        :checked="task.completed"
        :aria-label="`Mark ${task.title} as ${task.completed ? 'active' : 'complete'}`"
        @change="store.toggleTask(task)"
      />
      <span class="check__box" aria-hidden="true"></span>
    </label>

    <form v-if="editing" class="rename" @submit.prevent="save">
      <label class="sr-only" :for="`edit-${task.id}`">Edit task title</label>
      <input
        :id="`edit-${task.id}`"
        ref="input"
        v-model="draft"
        type="text"
        maxlength="120"
        @keydown.esc.prevent="cancel"
      />
      <button type="submit" class="link-button">Save</button>
      <button type="button" class="link-button link-button--muted" @click="cancel">Cancel</button>
    </form>

    <div v-else class="task__body">
      <span class="task__title">{{ task.title }}</span>
      <button type="button" class="link-button" @click="startEditing">Rename</button>
    </div>

    <button
      type="button"
      class="delete-button"
      :aria-label="`Delete ${task.title}`"
      @click="store.removeTask(task.id)"
    >
      &times;
    </button>
  </li>
</template>
