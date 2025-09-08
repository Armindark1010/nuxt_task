<template>
  <div class="flex flex-col gap-2">
    <input type="file" ref="fileInput" class="hidden" @change="handleFileChange" accept=".jpg,.jpeg" />
    <button class="bg-gray-200 px-4 py-2 rounded" @click="fileInput.click()">Choose photo...</button>

    <div v-if="previewUrl" class="w-32 h-32 mt-2 border rounded overflow-hidden">
      <img :src="previewUrl" class="w-full h-full object-cover" />
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'

const fileInput = ref(null)
const previewUrl = ref('')

// وقتی فایل انتخاب شد
const handleFileChange = (event) => {
  const file = event.target.files[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = () => {
    previewUrl.value = reader.result  // Base64
  }
  reader.readAsDataURL(file)
}
</script>
