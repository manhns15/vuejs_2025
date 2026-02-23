<template>
  <div class="">
    <h1>Task List</h1>
    <router-link to="/sc/new-task">New Task</router-link>
    <div v-if="isLoading">Loading...</div>
    <div v-else-if="error">{{ error }}</div>
    <div v-else>
      <select name="filter" id="" v-model="searchFilter">
        <option value="all">All</option>
        <option value="true">Done</option>
        <option value="false">Not Done</option>
      </select>
      <ul>
        <li v-for="task in filteredTasks" :key="task.id">
          {{ task.title }}
          <input
            type="checkbox"
            :checked="task.done"
            @change="updateTask(task.id, { done: !task.done })"
          />
          <router-link :to="`/sc/edit-task/${task.id}`">Edit Task</router-link>
          <button @click="deleteTask(task.id)">Delete Task</button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { useTask } from './useTask'

const { tasks, isLoading, error, fetchTasks, deleteTask, updateTask, searchFilter, filteredTasks } =
  useTask()

fetchTasks()
</script>
