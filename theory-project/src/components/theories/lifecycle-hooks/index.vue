<template>
  <div>
    <h1>Lifecycle Hooks</h1>
    <h1>Danh sách bài viết</h1>
    <ul>
      <li v-for="product in products" :key="product.id">
        <router-link :to="{ name: 'product-detail', params: { id: product.id } }">
          {{ product.title }}
        </router-link>
      </li>
    </ul>
  </div>
</template>
<script setup>
import { useProducts } from './useProducts'

const { products } = useProducts()
console.log('vue', products)
</script>
