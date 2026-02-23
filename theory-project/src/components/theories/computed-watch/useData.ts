import { computed, ref, watch } from 'vue'

export function useData() {
  const users = ref([
    {
      id: 1,
      name: 'Manh',
      age: 30,
    },
    {
      id: 2,
      name: 'Manh Nguyen Sy',
      age: 25,
    },
    {
      id: 3,
      name: 'Sinh',
      age: 35,
    },
  ])
  const searchName = ref<string>('')
  const searchHistory = ref<string[]>([])
  const filteredUser = computed(() => {
    console.log('Computed đang chạy...')
    if (!searchName.value) return null
    return users.value.filter((user) =>
      user.name.toLocaleLowerCase().includes(searchName.value.toLocaleLowerCase()),
    )
  })
  watch(searchName, (newValue, oldValue) => {
    console.log('Watch đang lưu lịch sử...')
    if (newValue.length > 2) {
      searchHistory.value.push(newValue)
    }
  })
  return {
    searchName,
    filteredUser,
    searchHistory,
  }
}
