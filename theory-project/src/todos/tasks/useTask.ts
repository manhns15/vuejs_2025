import { computed, ref } from 'vue'

export function useTask() {
  const tasks = ref<any[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const searchFilter = ref<'all' | 'true' | 'false'>('all')

  async function fetchTasks() {
    isLoading.value = true
    try {
      const response = await fetch('http://localhost:3000/tasks')
      tasks.value = await response.json()
    } catch (err) {
      error.value = 'Không thể tải danh sách công việc'
    } finally {
      isLoading.value = false
    }
  }
  async function fetchTask(id: any) {
    isLoading.value = true
    try {
      const response = await fetch(`http://localhost:3000/tasks/${id}`)
      return await response.json()
    } catch (err) {
      error.value = 'Không thể tải công việc'
    } finally {
      isLoading.value = false
    }
  }
  async function deleteTask(id: any) {
    isLoading.value = true
    try {
      await fetch(`http://localhost:3000/tasks/${id}`, {
        method: 'DELETE',
      })
      tasks.value = tasks.value.filter((task: any) => task.id !== id)
    } catch (err) {
      error.value = 'Không thể xóa công việc'
    } finally {
      isLoading.value = false
    }
  }
  async function addTask(task: any) {
    isLoading.value = true
    try {
      await fetch('http://localhost:3000/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task),
      })
      tasks.value.push(task)
    } catch (err) {
      error.value = 'Không thể thêm công việc'
    } finally {
      isLoading.value = false
    }
  }
  async function updateTask(id: any, changes: any) {
    isLoading.value = true
    try {
      await fetch(`http://localhost:3000/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(changes),
      })
      tasks.value = tasks.value.map((t: any) => (t.id === id ? { ...t, ...changes } : t))
    } catch (err) {
      error.value = 'Không thể cập nhật công việc'
    } finally {
      isLoading.value = false
    }
  }
  const filteredTasks = computed(() => {
    if (searchFilter.value == 'all') return tasks.value
    const isDone = searchFilter.value === 'true'

    return tasks.value.filter((task: any) => task.done === isDone)
  })

  return {
    tasks,
    isLoading,
    error,
    fetchTasks,
    fetchTask,
    deleteTask,
    updateTask,
    addTask,
    filteredTasks,
    searchFilter,
  }
}
