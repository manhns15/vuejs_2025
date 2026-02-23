<template>
  <div class="">ProductForm</div>
  <form @submit.prevent="submitForm">
    <input type="text" v-model="task.title" />
    <input type="checkbox" v-model="task.done" />
    <button type="submit">Submit</button>
  </form>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTask } from './useTask'

const route = useRoute()
const router = useRouter()
const { addTask, updateTask, fetchTask } = useTask()

const task = ref({
  title: '',
  done: false,
})

onMounted(async () => {
  const id = route.params.id
  if (id) {
    const data = await fetchTask(id)
    if (data) task.value = data
  }
})

async function submitForm() {
  if (task.value.id) {
    await updateTask(task.value.id, task.value)
  } else {
    await addTask(task.value)
  }
  router.push({ name: 'tasks' })
}
</script>
