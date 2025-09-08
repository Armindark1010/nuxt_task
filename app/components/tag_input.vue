<template>
  <div class="w-full mx-auto mt-4">
    <label class="block font-medium text-gray-700 mb-2 text-xl"
      >Ingredients</label
    >
    <div
      class="flex flex-wrap items-center border border-gray-300 rounded-md p-2 space-x-2 "
        :class="{ 'cursor-not-allowed': disabled }"

    >
      <div class="flex flex-wrap items-center gap-2 w-full">
        <div
          v-for="(tag, index) in tags"
          :key="index"
          class="flex items-center bg-gray-200 px-2 py-1 text-1xl rounded"
        >
          <button
            v-if="!disabled"
            type="button"
            class="mr-2 text-gray-500 hover:text-gray-700 text-1xl cursor-pointer"
            @click="removeTag(index)"
          >
            &times;
          </button>
          <span>{{ tag }}</span>
        </div>
      </div>

      <input
        v-model="inputValue"
        @keyup.enter.prevent="addTag"
        inputmode="text"
        enterkeyhint="done"
        type="text"
        placeholder="Add an ingredient..."
        class="flex-1 border-none outline-none focus:ring-0"
        :readonly="disabled"
        :class="{ 'cursor-not-allowed': disabled }"
      />
    </div>

    <p v-if="tags.length >= 5" class="mt-2 text-sm text-red-500">
      You can only add up to 5 tags.
    </p>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  modelValue: { type: Array, default: () => [] },
  disabled: { type: Boolean, default: false },
});

const emit = defineEmits(["update:modelValue"]);

const inputValue = ref("");
const tags = ref([...props.modelValue]);

watch(
  () => props.modelValue,
  (val) => {
    tags.value = [...val];
  }
);

const addTag = () => {
  if (props.disabled) return;
  const newTag = inputValue.value.trim();
  if (!newTag) return;

  if (tags.value.length >= 5) {
    inputValue.value = "";
    return;
  }

  if (!tags.value.includes(newTag)) {
    tags.value.push(newTag);
    emit("update:modelValue", tags.value);
  }

  inputValue.value = "";
};

const removeTag = (index) => {
  if (props.disabled) return;
  tags.value.splice(index, 1);
  emit("update:modelValue", tags.value);
};
</script>
