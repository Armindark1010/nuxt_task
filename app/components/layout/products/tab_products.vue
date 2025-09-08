<script setup>
import { ref } from 'vue'
const emit = defineEmits(['select-category'])
const categories = [
  { name: 'Main courses', icon: 'fa-solid fa-burger' },
  { name: 'Side dishes', icon: 'fa-solid fa-bowl-food' },
  { name: 'Drinks', icon: 'fa-solid fa-mug-saucer' },
  { name: 'Other', icon: 'fa-solid fa-basket-shopping' },
]
const activeCategory = ref('Main courses') // پیشفرض
const showMobileMenu = ref(false)
const selectCategory = (cat) => {
  activeCategory.value = cat.name
  emit('select-category', cat.name)
  showMobileMenu.value = false // بستن منوی موبایل پس از انتخاب
}
</script>

<template>
  <div class="rounded-2xl bg-white shadow-sm">
    <div class="hidden lg:flex justify-between px-12 items-center">
      <div class="flex lg:w-[90%] xl:w-3/4">
        <div
          v-for="cat in categories"
          :key="cat.name"
          class="py-6 flex justify-center items-center gap-2 w-full cursor-pointer text-base xl:text-xl"
          :class="{
            'border-b-[3px] border-gray-800': activeCategory === cat.name,
            'border-b-0': activeCategory !== cat.name
          }"
          @click="selectCategory(cat)"
        >
          <i :class="cat.icon"></i> {{ cat.name }}
        </div>
      </div>
      <div><i class="fa-solid fa-ellipsis-vertical"></i></div>
    </div>


    <div class="lg:hidden relative">
      <div class="flex justify-between items-center px-4 py-3 ">
        <h3 class="text-lg font-semibold">
          {{ activeCategory }}</h3>
        <button 
          @click="showMobileMenu = !showMobileMenu"
          class="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <i class="fa-solid fa-bars text-xl"></i>
        </button>
      </div>
      
      <!-- منوی کشویی برای موبایل -->
      <div v-show="showMobileMenu" class="absolute right-4 left-4 mt-1 bg-white rounded-xl shadow-lg z-10 border border-gray-200">
        <div
          v-for="cat in categories"
          :key="cat.name"
          class="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors"
          :class="{
            'bg-gray-100 font-medium': activeCategory === cat.name
          }"
          @click="selectCategory(cat)"
        >
          <i :class="cat.icon"></i>
          <span>{{ cat.name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hide-scrollbar {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}
.hide-scrollbar::-webkit-scrollbar {
  display: none;  /* Chrome, Safari and Opera */
}
</style>