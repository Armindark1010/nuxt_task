<template>
  <div>
    <label class="block font-medium text-gray-700 mb-2 text-xl">{{ lable_text }}</label>
    <div
      class="flex items-center w-full px-4 py-1 border border-gray-300 rounded-lg transition focus-within:ring-2 focus-within:ring-gray-600 focus-within:border-gray-600"
    >
      <span class="text-1xl font-bold">$</span>
      <input
      type="number"
      :value="modelValue"
:disabled="disabled"
      @input="$emit('update:modelValue', $event.target.value)"
        class="w-full px-4 py-1 outline-none text-xl"
        :class="{ 'cursor-not-allowed': disabled }"

      />
    </div>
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
