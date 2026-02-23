<template>
  <div>
    <h1>Theory</h1>
    <Syntax />
    <Reactivity />
    <ComputedWatch />
    <Parent />
    <Stores />
  </div>
</template>
<script setup>
import Syntax from './syntax/index.vue'
import Reactivity from './reactivity/index.vue'
import ComputedWatch from './computed-watch/index.vue'
import Parent from './parent-child/Parent.vue'
import Stores from './stores/index.vue'
</script>
<style scoped></style>
