<template>
  <div>
    <div
      class="w-[100%] xl:w-[100%] 2xl:w-[260px] h-[280px] lg:h-[300px] mx-auto rounded-2xl relative bg-white shadow-lg p-1 md:p-4 text-center md:mt-0 mt-4"
    >
       <div class="flex justify-center -translate-y-8 w-1/2 mx-auto h-2/6 rounded-t-xl">
        <img
  :src="'/' + product.image"
  @error="handleImageError"
  class="w-full h-full"
  alt=""
  loading="lazy"
/>

      </div>
      <div class="h-3/6 overflow-hidden">
        <div class="font-bold text-base lg:text-xl text-gray-800">{{ product.name }}</div>
        <div class="text-sm text-gray-500">{{ product.weight_g }}g</div>
        <div class="text-xs text-gray-400 mt-2">
            <span v-for="ingredients in product.ingredients"> {{ingredients}} ,</span>
        </div>
      </div>


      <div class="flex h-1/6 w-full px-0 md:px-2 items-center">
        <div class="w-1/2 text-left font-bold text-gray-800 text-xl md:text-2xl">${{ product.price_usd }}</div>
        <div class="w-1/2 flex gap-1">
          <button @click="$emit('view-product', product);" class="text-black cursor-pointer  w-1/2 hover:text-gray-800 text-base md:text-2xl rounded-sm border-2 border-gray-400/50"><i class="fa-solid fa-eye"></i></button>
          <button @click="$emit('settings-product', product);" class="text-black  cursor-pointer w-1/2 hover:text-gray-800 text-base md:text-2xl rounded-sm border-2 border-gray-400/50"><i class="fa-solid fa-gear"></i></button>
        </div>
        <div class="absolute top-2 right-2 md:top-4 md:right-4 text-green-400 text-xl px-2 py-1 rounded-full"
        :class="product.suitable_for_vegans ? 'block' : 'hidden'">
        <i class="fa-solid fa-leaf fa-flip-horizontal"></i>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
defineProps({
  product: Object
})


const defaultImage = '/default-product.png'

const handleImageError = (event) => {
  event.target.src = defaultImage
}

</script>
