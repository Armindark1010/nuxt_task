<template>
  <div class="px-6 py-8 max-w-7xl mx-auto">
    <!-- Header -->
    <div class="flex justify-between items-center mb-10">
      <h1 class="text-3xl font-light text-gray-800">Dashboard</h1>
      <div class="relative">
        <input
          type="text"
          placeholder="Search..."
          class="w-64 py-2 px-4 pl-10 bg-gray-50 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent transition-all"
        >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 absolute left-3 top-2.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-500 text-sm">Today's Orders</p>
            <p class="text-2xl font-bold text-gray-800 mt-1">142</p>
            <p class="text-green-500 text-xs mt-2 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
              </svg>
              12% Increase
            </p>
          </div>
          <div class="p-3 bg-red-50 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-500 text-sm">Today's Revenue</p>
            <p class="text-2xl font-bold text-gray-800 mt-1">$2,456</p>
            <p class="text-green-500 text-xs mt-2 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
              </svg>
              8% Increase
            </p>
          </div>
          <div class="p-3 bg-green-50 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-500 text-sm">New Customers</p>
            <p class="text-2xl font-bold text-gray-800 mt-1">24</p>
            <p class="text-red-500 text-xs mt-2 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
              3% Decrease
            </p>
          </div>
          <div class="p-3 bg-blue-50 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-500 text-sm">Completed</p>
            <p class="text-2xl font-bold text-gray-800 mt-1">98%</p>
            <p class="text-green-500 text-xs mt-2 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
              </svg>
              2% Increase
            </p>
          </div>
          <div class="p-3 bg-yellow-50 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Chart & Recent Activities -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-lg font-medium text-gray-800">Weekly Sales Chart</h3>
          <div class="flex space-x-2">
            <button class="text-xs px-3 py-1 bg-red-50 text-red-500 rounded-full">Week</button>
            <button class="text-xs px-3 py-1 text-gray-500 hover:bg-gray-100 rounded-full">Month</button>
            <button class="text-xs px-3 py-1 text-gray-500 hover:bg-gray-100 rounded-full">Year</button>
          </div>
        </div>
        <div class="h-64 flex items-end justify-between">
          <div class="flex flex-col items-center flex-1">
            <div class="w-3/4 bg-red-400 rounded-t-lg" style="height: 60%"></div>
            <span class="mt-2 text-xs text-gray-500">Saturday</span>
          </div>
          <div class="flex flex-col items-center flex-1">
            <div class="w-3/4 bg-red-400 rounded-t-lg" style="height: 80%"></div>
            <span class="mt-2 text-xs text-gray-500">Sunday</span>
          </div>
          <div class="flex flex-col items-center flex-1">
            <div class="w-3/4 bg-red-400 rounded-t-lg" style="height: 45%"></div>
            <span class="mt-2 text-xs text-gray-500">Monday</span>
          </div>
          <div class="flex flex-col items-center flex-1">
            <div class="w-3/4 bg-red-400 rounded-t-lg" style="height: 70%"></div>
            <span class="mt-2 text-xs text-gray-500">Tuesday</span>
          </div>
          <div class="flex flex-col items-center flex-1">
            <div class="w-3/4 bg-red-400 rounded-t-lg" style="height: 90%"></div>
            <span class="mt-2 text-xs text-gray-500">Wednesday</span>
          </div>
          <div class="flex flex-col items-center flex-1">
            <div class="w-3/4 bg-red-400 rounded-t-lg" style="height: 75%"></div>
            <span class="mt-2 text-xs text-gray-500">Thursday</span>
          </div>
          <div class="flex flex-col items-center flex-1">
            <div class="w-3/4 bg-red-500 rounded-t-lg" style="height: 85%"></div>
            <span class="mt-2 text-xs text-gray-500">Friday</span>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 class="text-lg font-medium text-gray-800 mb-6">Recent Activities</h3>
        <div class="space-y-5">
          <div class="flex items-start">
            <div class="flex-shrink-0 mt-1">
              <div class="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <div class="mr-3">
              <p class="text-sm font-medium text-gray-800">Order #1234 completed</p>
              <p class="text-xs text-gray-400 mt-1">10 minutes ago</p>
            </div>
          </div>

          <div class="flex items-start">
            <div class="flex-shrink-0 mt-1">
              <div class="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
            </div>
            <div class="mr-3">
              <p class="text-sm font-medium text-gray-800">New product added</p>
              <p class="text-xs text-gray-400 mt-1">1 hour ago</p>
            </div>
          </div>

          <div class="flex items-start">
            <div class="flex-shrink-0 mt-1">
              <div class="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
            </div>
            <div class="mr-3">
              <p class="text-sm font-medium text-gray-800">Product stock is low</p>
              <p class="text-xs text-gray-400 mt-1">2 hours ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
useHead({
  title: 'Dashboard'
})
</script>
