<template>
  <div>
    <h1>Computed & Watch</h1>
    <div>
      <input v-model="searchName" placeholder="Tìm kiếm user..." />

      <ul>
        <li v-for="user in filteredUser" :key="user.id">
          {{ user.name }}
        </li>
      </ul>

      <p v-if="filteredUser?.length === 0">Không tìm thấy ai!</p>

      <div class="history">Lịch sử tìm kiếm: {{ searchHistory.join(', ') }}</div>
    </div>
  </div>
</template>
<script setup>
import { useData } from './useData'

const { searchName, filteredUser, searchHistory } = useData()
</script>
<style scoped></style>
