import { onBeforeUnmount, onMounted, ref } from 'vue'

export function useProducts() {
  const products = ref([])
  const product = ref(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const fetchProducts = async () => {
    isLoading.value = true
    error.value = null
    try {
      const response = await fetch(`https://dummyjson.com/products`)
      if (!response.ok) {
        throw new Error('Không thể lấy dữ liệu sản phẩm')
      }
      // Lấy data từ response và gán vào product
      const data = await response.json()
      products.value = data.products
      console.log('Product data1:', products.value)
    } catch (e) {
      console.log(e)
    } finally {
      isLoading.value = false
    }
  }

  onMounted(() => {
    fetchProducts()
  })
  onBeforeUnmount(() => {})
  return {
    products,
    isLoading,
    error,
    fetchProducts,
  }
}
