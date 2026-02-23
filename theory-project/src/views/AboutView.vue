<script setup lang="ts">
import Theory from '@/components/theories/Theory.vue'
</script>

<template>
  <div class="about">
    <Theory />
  </div>
</template>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>
