<template>
        <div>
            <label class="block text-xl font-medium text-gray-700 mb-2">{{ lable_text }}</label>
            <input
              type="number"
              :value="modelValue"
              :disabled="disabled"
      @input="$emit('update:modelValue', $event.target.value)"
              class="w-full text-xl px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-600 focus:border-gray-600 outline-none transition"
              :class="{ 'cursor-not-allowed': disabled }"
            >

        </div>
</template>
<script setup>
defineProps({
  lable_text: { type: String, default: '' },
  modelValue: { type: Number, default: 0 },
disabled: { type: Boolean, default: false }
})
defineEmits(['update:modelValue'])
</script>