<template>
  <div>
    <h1>Reactivity</h1>
    <div class="practice-container">
      <section>
        <h3>Counter: {{ count }}</h3>
        <button @click="increment">Tăng số</button>
      </section>

      <hr />

      <section>
        <h3>Đăng ký (User: {{ userName }})</h3>
        <form @submit.prevent="submitForm">
          <input v-model="userForm.userName" placeholder="Tên đăng nhập" />
          <input v-model="userForm.email" type="email" placeholder="Email" />

          <select v-model="userForm.role">
            <option value="developer">Developer</option>
            <option value="manager">Manager</option>
          </select>

          <button type="submit">Gửi</button>
        </form>
      </section>
    </div>
  </div>
</template>
<script setup>
import { useReactive } from './useReactive'

const { count, increment, userForm, userName, submitForm } = useReactive()
</script>
<style scoped></style>
