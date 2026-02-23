import { reactive, ref, toRef } from 'vue'

export function useReactive() {
  // Reactivity theory
  const count = ref(0)
  const increment = () => count.value++

  const userForm = reactive({
    userName: '',
    email: '',
    role: 'developer',
  })
  const submitForm = () => {
    console.log('Dữ liệu gửi đi:', userForm)
  }
  const userName = toRef(userForm, 'userName')

  return {
    count,
    increment,
    userForm,
    userName,
    submitForm,
  }
}
