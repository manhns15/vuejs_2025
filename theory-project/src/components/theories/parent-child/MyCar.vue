<template>
  <div>
    <div class="card">
      <h3>{{ title }}</h3>

      <div class="content">
        <slot></slot>
      </div>

      <p>Cars: {{ carName }}</p>
      <button @click="handleUpdateCar">Update car</button>
      <button @click="handleDeleteCar">Delete car</button>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({
  title: 'Car',
  carName: '',
})
const emit = defineEmits(['updateCar', 'deleteCar'])
// Bắn event lên cha kèm dữ liệu
const handleUpdateCar = () => {
  emit('updateCar', 'Lamborghini')
}
const handleDeleteCar = () => {
  emit('deleteCar', props.carName)
}
</script>
<style scoped></style>
