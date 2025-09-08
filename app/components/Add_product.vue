<template>
  <div>
    <div
      @click="$emit('update:modelValue', 'add')"
      class="w-[100%] xl:w-[100%] 2xl:w-[260px] h-[280px] lg:h-[300px] mx-auto flex justify-center items-center text-2xl font-bold rounded-2xl bg-transparent border border-black shadow-lg p-4 text-center cursor-pointer"
    >
      Add new <br />
      Product
    </div>
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: String, default: "" },
});
defineEmits(["update:modelValue"]);
</script>
