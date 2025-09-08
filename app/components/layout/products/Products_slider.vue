<template>
  <div v-if="showSettings">
    <div
      :class="[
        'fixed top-0 right-0 h-full overflow-y-auto w-[100%] sm:w-[70%] md:w-1/2 lg:w-[40%] xl:w-[30%]  bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out',
        showSettings ? 'translate-x-0' : 'translate-x-full',
      ]"
    >
      <div class="p-6">
        <div class="flex justify-between items-center mb-8">
          <div>
            {{
              type === "edit"
                ? "Edit Product"
                : type === "view"
                ? "View Product"
                : "Add New Product"
            }}
          </div>
          <button
            @click="toggleSettings"
            class="text-gray-500 hover:text-gray-700 cursor-pointer"
          >
          <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div class="space-y-6" @keydown.enter.prevent="handleSave">
          <text_input
            v-model="productName"
            lable_text="Name of the product"
            :disabled="isView"
          />
          <tag_input v-model="Ingredients" :disabled="isView" />
          <div class="flex gap-3 items-center text-xl">
            <click_btn v-model="suitable" :disabled="isView" />
            <i class="fa-solid fa-leaf fa-flip-horizontal text-green-600"></i>
            <div>Suitable for vegans</div>
          </div>
          <div class="flex gap-4">
            <number_input
              v-model="Weight"
              lable_text="Weight in grams"
              :disabled="isView"
            />
            <number_input
              v-model="Calories"
              lable_text="Calories"
              :disabled="isView"
            />
          </div>
          <price_input
            v-model="price"
            lable_text="Price of the product"
            :disabled="isView"
          />
          <file_input v-model="selectedPhoto" :disabled="isView" />
          <div class="flex">
<div class="bg-gradient-to-r from-[#adca73]  to-emerald-500 w-1/2 h-2"></div>
          </div>
          <div
            v-if="type !== 'view'"
            class="bg-gray-900 rounded-lg w-full py-3 px-4 flex justify-center mt-6 gap-3 text-white cursor-pointer items-center md:text-xl cursor-pointer"
            @click="handleSave"
          >
            <i class="fa-solid fa-plus"></i>
            <i class="fa-solid fa-burger"></i>
            {{
              type === "edit"
                ? "Edit Product"
                : "Add Product"
            }}
            to the menu
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="showSettings"
      @click="toggleSettings"
      class="fixed inset-0 bg-black/10 bg-opacity-50 z-40 transition-opacity duration-300"
    ></div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from "vue";

const props = defineProps({
  card: Object,
  showSettings: Boolean,
  type: String,
  selectedCategory: String,
});

const emit = defineEmits(["update:showSettings", "saved"]);
const productName = ref("");
const price = ref("");
const Calories = ref("");
const Weight = ref("");
const Ingredients = ref([]);
const suitable = ref(false);
const selectedPhoto = ref(null);
const isView = computed(() => props.type === "view");

const toggleSettings = () => {
  emit("update:showSettings", !props.showSettings);
};

const resetForm = () => {
  productName.value = "";
  price.value = "";
  Calories.value = "";
  Weight.value = "";
  Ingredients.value = [];
  suitable.value = false;
  selectedPhoto.value = null;
};

watch(
  [() => props.type, () => props.card],
  ([newType, newCard]) => {
    if ((newType === "edit" || newType === "view") && newCard) {
      productName.value = newCard.name || "";
      price.value = newCard.price_usd || 10;
      Calories.value = newCard.calories_kcal || 0;
      Weight.value = newCard.weight_g || 0;
      Ingredients.value = [...(newCard.ingredients || [])];
      suitable.value = newCard.suitable_for_vegans || false;
      selectedPhoto.value = newCard.image || null;
    } else {
      resetForm();
    }
  },
  { immediate: true }
);

const handleSave = () => {
  const productData = {
    name: productName.value,
    price_usd: price.value,
    calories_kcal: Calories.value,
    weight_g: Weight.value,
    ingredients: Ingredients.value,
    suitable_for_vegans: suitable.value,
    image: selectedPhoto.value,
    category: props.selectedCategory,
  };

  let products = JSON.parse(localStorage.getItem("products") || "[]");

  if (props.type === "edit" && props.card?.id) {
    const index = products.findIndex((p) => p.id === props.card.id);
    if (index !== -1) {
      products[index] = { ...productData, id: props.card.id };
    }
  } else if (props.type === "add") {
    const newId = Date.now();
    products.push({ ...productData, id: newId });
  }

  localStorage.setItem("products", JSON.stringify(products));
  emit("saved");

  resetForm();
  toggleSettings();
};
</script>
