<template>
  <div class="flex w-full md:w-2/3 items-center gap-3 p-2 border-b border-gray-300 focus-within:border-gray-600 transition-colors">
    <!-- آیکون جستجو -->
    <label for="search">
        <i class="fa-solid fa-magnifying-glass text-gray-500"></i>
    </label>

    <!-- اینپوت جستجو -->
    <div class="flex-1">
      <input
      id="search"
        type="text"
        v-model="searchQuery"
        @input="onSearch"
        placeholder="Search products by name or tags..."
        class="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400"
      />
    </div>

    <!-- دکمه جستجو -->
    <button
      @click="onSearch"
      class="text-gray-600 hover:text-gray-800 transition-colors"
    >
      Search
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search'])

const searchQuery = ref('')

// وقتی تایپ می‌کنه یا دکمه زده میشه
const onSearch = () => {
  emit('search', searchQuery.value.trim().toLowerCase())
}
</script>
