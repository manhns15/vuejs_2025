import { ref } from 'vue'

export function useTodos() {
  // Syntax theory
  const todos = ref([
    { id: 1, text: 'Học Vue Core', done: false },
    { id: 2, text: 'Làm bài tập Directive', done: true },
    { id: 3, text: 'Làm bài tập Composables', done: false },
  ])
  // Syntax theory
  const addTodo = (data: any) => {
    const newTodo = {
      id: todos.value.length + 1,
      text: data.textValue,
      done: data.satusValue,
    }
    todos.value.push(newTodo)
    data.textValue = ''
  }

  return {
    todos,
    addTodo,
  }
}
