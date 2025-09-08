<template>
  <div class="flex gap-2 items-center">
    <div class="w-5/12">
      <label class="text-black">Upload photo</label>
      <p class="text-gray-500 text-[12px] mt-1 opacity-60">JPG/PNG, max. 2MB</p>
    </div>

    <div class="w-7/12">
      <div class="flex items-center mt-2">
        <input
          type="file"
          ref="fileInput"
          class="hidden"
          accept=".jpg,.jpeg,.png"
          @change="handleFileChange"
          :disabled="disabled"
        />

        <button
          @click="triggerFileInput"
          :class="['flex items-center gap-3 pl-6 py-4 w-full transition-colors',
                   disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-gray-200 hover:bg-gray-300']"
          :disabled="disabled"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <span class="text-black text-base">Choose photo...</span>
        </button>
      </div>
    </div>

    <div v-if="errorMessage" class="mt-2 text-sm text-red-500">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  modelValue: String,   // چون فقط اسم فایل رو می‌فرستیم
  disabled: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue'])

const fileInput = ref(null)
const errorMessage = ref('')
const triggerFileInput = () => {
  alert("لطفا اگر به صورت محلی از تسک استفاده میکنید عکس را داخل 'public' و استفاده کنید در غیر این صورت عکس نمایش پیدا نمیکند")
  if(props.disabled) return
  fileInput.value.click()
}

const handleFileChange = (event) => {
  const file = event.target.files[0]
  if (!file) return

  emit('update:modelValue', file.name)  // فقط اسم فایل به والد ارسال می‌شود
}
</script>
