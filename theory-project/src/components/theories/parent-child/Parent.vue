<template>
  <div>
    <h1>Parent</h1>
    <MyCar
      title="Thông tin xe"
      :car-name="curentCar"
      @delete-car="deleteCar"
      @update-car="updateCar"
    >
      <p>Đây là mô tả chi tiết nằm trong Slot.</p>
    </MyCar>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import MyCar from './MyCar.vue'

const curentCar = ref('BMW M4')
const deleteCar = (carName) => {
  alert(`Cha đã nhận lệnh xóa cho: ${carName}`)
  // Cha tự thay đổi data của mình
  curentCar.value = ''
}
const updateCar = (carName) => {
  alert(`Cha đã nhận lệnh cập nhật cho: ${carName}`)
  // Cha tự thay đổi data của mình
  curentCar.value = carName
}
</script>
<style scoped></style>
