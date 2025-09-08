<template>
  <div class="px-6 py-8 max-w-7xl mx-auto">
    <!-- Header -->
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-light text-gray-800">Drivers</h1>
      <div class="flex space-x-4">
        <div class="relative">
          <input
            type="text"
            placeholder="Search drivers..."
            class="w-64 py-2 px-4 pl-10 bg-gray-50 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent transition-all"
          >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 absolute left-3 top-2.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <button class="px-4 py-2 bg-red-500 text-white rounded-full text-sm font-medium flex items-center transition-all hover:bg-red-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add Driver
        </button>
      </div>
    </div>

    <!-- Filters -->
    <div class="flex flex-wrap gap-3 mb-8">
      <button class="px-4 py-2 bg-red-500 text-white rounded-full text-sm font-medium transition-all hover:bg-red-600">All Drivers</button>
      <button class="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 transition-all hover:bg-gray-50">Active</button>
      <button class="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 transition-all hover:bg-gray-50">Inactive</button>
      <button class="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 transition-all hover:bg-gray-50">On Delivery</button>
    </div>

    <!-- Drivers List -->
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-100">
          <thead class="bg-gray-50">
            <tr>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Driver</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Current Order</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-100">
            <tr class="hover:bg-gray-50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="flex-shrink-0 h-10 w-10">
                    <img class="h-10 w-10 rounded-full object-cover" src="https://picsum.photos/seed/driver1/100/100.jpg" alt="Driver">
                  </div>
                  <div class="mr-4">
                    <div class="text-sm font-medium text-gray-900">Mohammad Rezaei</div>
                    <div class="text-sm text-gray-500">ID: 12345</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">09123456789</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Active</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#12345</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                  <span class="text-sm text-gray-700 ml-1">4.8</span>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <button class="text-red-500 hover:text-red-700 font-medium">View</button>
              </td>
            </tr>

            <!-- Other drivers translated similarly -->
          </tbody>
        </table>
      </div>


    </div>
  </div>
</template>

<script setup>
useHead({
  title:'Drivers'
})
</script>
