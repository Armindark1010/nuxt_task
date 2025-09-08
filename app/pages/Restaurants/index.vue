<template>
  <div class="px-6 py-8 max-w-7xl mx-auto h-screen overflow-y-auto">
    <!-- Header -->
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-2xl font-semibold text-gray-800">Restaurants</h1>
      <div class="flex items-center gap-3">
        <div class="relative">
          <input
            type="text"
            placeholder="Search..."
            class="w-56 py-2 px-4 pl-10 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent text-sm transition-all"
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 absolute left-3 top-2.5 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <button
          class="px-4 py-2 bg-red-500 text-white rounded-xl text-sm flex items-center gap-2 hover:bg-red-600 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
          Add
        </button>
      </div>
    </div>

    <!-- Restaurants List -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <!-- Card -->
      <div
        class="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition"
      >
        <div class="h-40 relative">
          <img
            src="https://picsum.photos/seed/restaurant1/400/300.jpg"
            alt="Restaurant"
            class="w-full h-full object-cover"
          />
          <div
            class="absolute top-2 right-2 px-2 py-1 text-xs rounded-md bg-green-500 text-white"
          >
            Active
          </div>
        </div>
        <div class="p-4">
          <div class="flex justify-between items-start">
            <h3 class="text-base font-semibold text-gray-800">
              Italian Restaurant
            </h3>
            <div class="flex items-center text-yellow-400 text-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-4 w-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                />
              </svg>
              <span class="ml-1 text-gray-600">4.5</span>
            </div>
          </div>
          <p class="text-sm text-gray-500 mt-1">Italian, Pizza</p>
          <div class="mt-2 flex items-center text-xs text-gray-500 gap-2">
            <svg
              class="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            Tehran, Saadat Abad
          </div>
          <div class="mt-2 flex items-center text-xs text-gray-500 gap-2">
            <svg
              class="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            10:00 AM - 11:00 PM
          </div>
          <div class="mt-4 flex justify-between text-sm">
            <button class="text-red-500 hover:text-red-600">View Menu</button>
            <button class="text-gray-500 hover:text-gray-700">Edit</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
useHead({
  title: "Restaurants",
});
</script>
