<template>
  <h1>Syntax</h1>
  <div class="task">
    <label for="">New task</label>
    <input type="text" v-model="textValue" />
  </div>
  <div class="">
    <label for="">status</label>
    <input type="checkbox" v-model="satusValue" />
  </div>

  <button @click="addTodo({ textValue, satusValue })">Add</button>
  <ul>
    <li v-for="todo in todos" :key="todo.id">{{ todo.text }} - {{ todo.done }}</li>
  </ul>
  <div v-html="'<strong>Lưu ý:</strong> Đừng quên học bài!'"></div>
</template>
<script setup>
import { useTodos } from './useSyntax'

const { todos, addTodo } = useTodos()
</script>
<style scoped></style>
