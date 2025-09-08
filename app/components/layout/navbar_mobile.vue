<template>
  <div class="relative">
    <button v-if="!isOpen"
      @click="toggleMenu" 
      class="fixed md:hidden bottom-6 right-6 z-50 bg-gradient-to-r from-[#adca73] to-emerald-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
    >
      <i class="fa-solid fa-bars text-xl" ></i>
    </button>

    <transition name="slide-up">
      <div 
        v-if="isOpen" 
        class="fixed inset-x-0 bottom-0 z-40 bg-white rounded-t-3xl shadow-2xl overflow-hidden"
        style="height: 85vh; max-height: 85vh;"
      >
          <button @click="toggleMenu" class="text-gray-500 hover:text-gray-700 absolute top-5 right-5 cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        <div class="w-full h-full flex flex-col justify-between">
          <!-- هدر منو -->
          <div class="h-1/6 flex justify-center items-start pt-6">
            <div class="font-bold text-2xl flex justify-center gap-2 items-center">
              <div><img src="/icon.PNG" class="w-5 h-7"  alt="Icon"></div>
              <div>avoburger</div>
            </div>
          </div>

          <!-- آیتم‌های منو -->
          <div class="h-4/6 overflow-y-auto px-4">
            <layout-navbra-item-desktop @click="toggleMenu" to="/" icon="fa-solid fa-grip" name="Dashboard" />
            <layout-navbra-item-desktop @click="toggleMenu" to="/orders" icon="fa-solid fa-bag-shopping" name="Orders" />
            <layout-navbra-item-desktop @click="toggleMenu" to="/products" icon="fa-solid fa-burger" name="Products" />
            <layout-navbra-item-desktop @click="toggleMenu" to="/restaurants" icon="fa-solid fa-location-dot" name="Restaurants" />
            <layout-navbra-item-desktop @click="toggleMenu" to="/drivers" icon="fa-solid fa-user-tie" name="Drivers" />
          </div>

          <!-- فوتر منو -->
          <div class="h-1/6 flex flex-col justify-end pb-6">
            <div class="text-center xl:text-xl mb-4">
              Done for the day?
            </div>
            <div class="bg-gradient-to-r from-[#adca73] to-emerald-500 rounded-md mx-5 py-3 px-6 flex gap-3 text-white text-base xl:text-xl items-center justify-center mb-4">
              <span><i class="fa-solid fa-paper-plane fa-rotate-by" style="--fa-rotate-angle: 50deg;"></i></span>
              <span>Send daily report</span>
            </div>
            <hr class="mb-4">
            <div class="flex px-4 gap-3 justify-between text-xl lg:text-xl items-center">
              <div class="relative">
                <div class="bg-green-400 absolute -top-1 -right-1 h-4 w-4 rounded-full"></div>
                <img src="" class="h-12 w-12 rounded-full bg-red-500" alt="">
              </div>
              <div>Annalise Wallis</div>
              <div><i class="fa-solid fa-ellipsis-vertical"></i></div>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- پس‌زمینه تیره هنگام باز بودن منو -->
    <transition name="fade">
      <div 
        v-if="isOpen" 
        @click="toggleMenu" 
        class="fixed inset-0 bg-black/50 backdrop-blur-3xl bg-opacity-50 z-30"
      ></div>
    </transition>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isOpen: false,
    };
  },
  methods: {
    toggleMenu() {
      this.isOpen = !this.isOpen;
    },
  },
};
</script>

<style>
.active {
  background-color: rgba(239, 68, 68, 0.1);
}

.active .show {
  display: block;
}

/* انیمیشن باز شدن منو از پایین */
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}

/* انیمیشن محو شدن پس‌زمینه */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>