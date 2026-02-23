import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const usePostStore = defineStore('post', () => {
  // 1. State
  const posts = ref([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // 2. Getters
  const postCount = computed(() => posts.value.length)

  // 3. Actions (Xử lý bất đồng bộ với Fake API)
  async function fetchPosts() {
    isLoading.value = true
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      posts.value = await response.json()
    } catch (err) {
      error.value = 'Không thể tải bài viết'
    } finally {
      isLoading.value = false
    }
  }

  function deletePost(id: any) {
    // Xóa trong state (UI sẽ update ngay lập tức)
    posts.value = posts.value.filter((post: any) => post.id !== id)
  }

  return { posts, isLoading, error, postCount, fetchPosts, deletePost }
})
