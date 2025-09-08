// composables/useProducts.js
import { ref, onMounted } from 'vue'

export function useProducts() {
  const products = ref([])

  const loadProducts = async () => {
    // فقط روی کلاینت
    if (process.client) {
      // بررسی localStorage
      const local = localStorage.getItem('products')
      if (local) {
        products.value = JSON.parse(local)
        return
      }

      // اگر localStorage خالی بود، از db.json بخون و بریز تو localStorage
      try {
        const res = await fetch('/db.json')
        if (!res.ok) throw new Error('Failed to fetch db.json')
        const data = await res.json()
        products.value = data
        localStorage.setItem('products', JSON.stringify(data))
      } catch (error) {
        console.error(error)
      }
    }
  }

  const updateProducts = (newProducts) => {
    products.value = newProducts
    localStorage.setItem('products', JSON.stringify(newProducts))
  }

  return { products, loadProducts, updateProducts }
}
