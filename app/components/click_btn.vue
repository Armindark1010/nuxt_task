<template>
  <div
    class="w-8 h-8 border-2 border-gray-300 rounded-md cursor-pointer transition-colors duration-200"
    :class="[
      modelValue ? 'bg-gray-400 border-gray-400' : 'bg-gray-200',
      disabled ? 'opacity-50 !cursor-not-allowed' : ''
    ]"
    @click="!disabled && toggleActiveStatus()"
  ></div>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue'])

const toggleActiveStatus = () => {
  emit('update:modelValue', !props.modelValue)
}
</script>
