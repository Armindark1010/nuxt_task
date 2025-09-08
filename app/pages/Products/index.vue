<template>
  <div class=" py-6 h-screen">
    <div class="h-[10vh] px-6 md:px-12">
      <LayoutProductsSearchBox @search="handleSearch" />
    </div>

    <div class="h-[10vh] px-6 md:px-12">
      <LayoutProductsTabProducts @select-category="handleCategorySelect" />
    </div>

<div class="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:pb-0 pb-12 md:gap-8 mt-4 pt-4 max-h-[75vh] overflow-y-auto px-3 mx-3 md:px-6 md:mx-6">
  <Card
    v-for="product in filteredProducts"
    :key="product.id"
    :product="product"
    @settings-product="handleSettings"
    @view-product="handleView"
  />
  <Add_product @click="handleAddProduct" />
</div>

    <LayoutProductsSlider
      :card="selectedProduct"
      v-model:showSettings="showSlider"
      :type="type"
      :selectedCategory="selectedCategory"
      @saved="loadProducts"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useProducts } from '~/composables/useProducts'

useHead({
  title:'products'
})
const { products, loadProducts } = useProducts()

const selectedCategory = ref('Main courses')
const searchTerm = ref('')
const selectedProduct = ref(null)
const showSlider = ref(false)
const type = ref('')

onMounted(async () => {
  await loadProducts()
})

// وقتی Settings زده شد (ویرایش)
const handleSettings = (product) => {
  selectedProduct.value = { ...product }
  showSlider.value = true
  type.value = 'edit'
}
const handleView = (product) => {
  selectedProduct.value = { ...product }
  showSlider.value = true
  type.value = 'view'
}
const handleAddProduct = () => {
  type.value = 'add'
  showSlider.value = true
}
const handleCategorySelect = (category) => {
  selectedCategory.value = category
}
const handleSearch = (query) => {
  searchTerm.value = query
}

// اینجا یک computed داریم که هم جستجو و هم دسته‌بندی رو اعمال میکنه
const filteredProducts = computed(() => {
  return products.value.filter(p => {
    const categoryMatch = p.category === selectedCategory.value
    const nameMatch = p.name.toLowerCase().includes(searchTerm.value.toLowerCase())
    const tagMatch = p.ingredients.some(i => i.toLowerCase().includes(searchTerm.value.toLowerCase()))
    return categoryMatch && (nameMatch || tagMatch)
  })
})

</script>
