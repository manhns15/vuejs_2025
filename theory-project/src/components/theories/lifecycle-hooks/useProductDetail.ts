import { onMounted, ref } from 'vue'

export const useProductDetail = (productId: number) => {
  const product = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  const fetchProduct = async () => {
    console.log('proID', productId)

    isLoading.value = true
    error.value = null
    try {
      const response = await fetch(`https://dummyjson.com/products/${productId}`)
      if (!response.ok) {
        throw new Error('Không thể lấy dữ liệu sản phẩm')
      }
      // Lấy data từ response và gán vào product
      const data = await response.json()
      product.value = data
      console.log('Product data:2', data)
    } catch (e) {
      console.log(e)
    } finally {
      isLoading.value = false
    }
  }
  onMounted(() => {
    fetchProduct()
  })
  return {
    product,
    isLoading,
    error,
    fetchProduct,
  }
}
