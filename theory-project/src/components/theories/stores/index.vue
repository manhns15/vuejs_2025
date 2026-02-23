<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { usePostStore } from './postStore'

const postStore = usePostStore()
// Dùng storeToRefs để giữ tính reactivity cho data
const { posts, isLoading, error, postCount } = storeToRefs(postStore)
const { fetchPosts, deletePost } = postStore

onMounted(() => {
  localStorage.setItem('isLogin', 'true')
  if (posts.value.length === 0) {
    fetchPosts() // Chỉ load nếu chưa có dữ liệu
  }
})
</script>

<template>
  <div>
    <p>Số lượng bài viết: {{ postCount }}</p>
    <div v-if="isLoading">Đang tải bài viết từ JSONPlaceholder...</div>
    <div v-if="error">{{ error }}</div>

    <ul v-else>
      <li v-for="post in posts" :key="post.id" class="post-item">
        <h4>{{ post.title }}</h4>
        <button @click="deletePost(post.id)">Xóa bài này</button>
      </li>
    </ul>
  </div>
</template>
