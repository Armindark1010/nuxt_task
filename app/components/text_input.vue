<template>
  <div>
    <label class="block font-medium text-gray-700 mb-2 text-xl">{{
      lable_text
    }}</label>
    <input
      type="text"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      :disabled="disabled"
      class="w-full px-4 py-2 border text-xl border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-600 focus:border-gray-600 outline-none transition"
        :class="{ 'cursor-not-allowed': disabled }"

    />
  </div>
</template>

<script setup>
defineProps({
  lable_text: { type: String, default: "" },
  modelValue: { type: String, default: "" },
  disabled: { type: Boolean, default: false },
});
defineEmits(["update:modelValue"]);
</script>
