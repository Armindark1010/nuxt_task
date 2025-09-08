<template>
  <div v-if="showSettings">
    <div
      :class="[
        'fixed top-0 right-0 h-full w-[100%] sm:w-[70%] md:w-1/2 lg:w-[40%] xl:w-[30%]  bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out',
        showSettings ? 'translate-x-0' : 'translate-x-full'
      ]"
    >
      <div class="p-6">
        <div class="flex justify-between items-center mb-8">
          <div>
            {{ type === 'edit' ? 'Edit Product' : type === 'view' ? 'View Product' : 'Add New Product' }}
          </div>
          <button @click="toggleSettings" class="text-gray-500 hover:text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="space-y-6">
          <text_input v-model="productName" lable_text="Name of the product" :disabled="isView"/>
          <tag_input v-model="Ingredients" :disabled="isView"/>
          <div class="flex gap-3 items-center text-xl">
            <click_btn v-model="suitable" :disabled="isView"/>
<i class="fa-solid fa-leaf fa-flip-horizontal text-green-600"></i>
<div>
Suitable for vegans
</div>
          </div>
          <div class="flex gap-4">
            <number_input v-model="Weight" lable_text="Weight in grams" :disabled="isView"/>
            <number_input v-model="Calories" lable_text="Calories" :disabled="isView"/>
          </div>
          <price_input v-model="price" lable_text="Price of the product" :disabled="isView"/>
          <file_input v-model="selectedPhoto" :disabled="isView"/>

          <!-- دکمه ذخیره فقط وقتی add یا edit باشه -->
          <div
            v-if="type !== 'view'"
            class="bg-gray-900 rounded-lg w-full py-3 px-4 flex justify-center mt-6 gap-3 text-white cursor-pointer items-center md:text-xl"
            @click="handleSave"
          >
           <i class="fa-solid fa-burger"></i> Save Product
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="showSettings"
      @click="toggleSettings"
      class="fixed inset-0 bg-black/10 bg-opacity-50 z-40 transition-opacity duration-300"
    >
  <!-- {{ selectedPhoto }} -->
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'

const props = defineProps({
  card: Object,
  showSettings: Boolean,
  type: String, // add | edit | view
  selectedCategory: String
})

const emit = defineEmits(['update:showSettings', 'saved'])

// فرم ها
const productName = ref('')
const price = ref('')
const Calories = ref('')
const Weight = ref('')
const Ingredients = ref([])
const suitable = ref(false)
const selectedPhoto = ref(null)

const isView = computed(() => props.type === 'view') // چک کن ویو باشه

const toggleSettings = () => {
  emit('update:showSettings', !props.showSettings)
}

const resetForm = () => {
  productName.value = ''
  price.value = ''
  Calories.value = ''
  Weight.value = ''
  Ingredients.value = []
  suitable.value = false
  selectedPhoto.value = null
}

watch(
  [() => props.type, () => props.card],
  ([newType, newCard]) => {
    if ((newType === 'edit' || newType === 'view') && newCard) {
      productName.value = newCard.name || ''
      price.value = newCard.price_usd || 10
      Calories.value = newCard.calories_kcal || 0
      Weight.value = newCard.weight_g || 0
      Ingredients.value = [...(newCard.ingredients || [])]
      suitable.value = newCard.suitable_for_vegans || false
      selectedPhoto.value = newCard.image || null
    } else {
      resetForm()
    }
  },
  { immediate: true }
)

const handleSave = () => {
  const productData = {
    name: productName.value,
    price_usd: price.value,
    calories_kcal: Calories.value,
    weight_g: Weight.value,
    ingredients: Ingredients.value,
    suitable_for_vegans: suitable.value,
    image: selectedPhoto.value,
    category: props.selectedCategory
  }

  let products = JSON.parse(localStorage.getItem('products') || '[]')

  if (props.type === 'edit' && props.card?.id) {
    const index = products.findIndex(p => p.id === props.card.id)
    if (index !== -1) {
      products[index] = { ...productData, id: props.card.id }
    }
    alert('Product updated locally!')
  } else if (props.type === 'add') {
    const newId = Date.now()
    products.push({ ...productData, id: newId })
    alert('Product added locally!')
  }

  localStorage.setItem('products', JSON.stringify(products))
  emit('saved')

  resetForm()      // ← فرم‌ها اینجا کلیر میشن
  toggleSettings()
}
</script>
