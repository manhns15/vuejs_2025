<template>
  <div>
    <h1>Product Detail</h1>
    <div v-if="isLoading">Loading...</div>
    <div v-else-if="error">Error: {{ error }}</div>
    <div v-else-if="product">
      <h2>{{ product.title }}</h2>
      <p>{{ product.description }}</p>
      <p>Price: ${{ product.price }}</p>
    </div>
  </div>
</template>
<script setup>
import { useProductDetail } from './useProductDetail'

const props = defineProps(['id'])
const { product, isLoading, error } = useProductDetail(props.id)
</script>
