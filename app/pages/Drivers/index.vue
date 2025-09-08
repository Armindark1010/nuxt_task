<template>
  <div class="px-6 py-8 max-w-7xl mx-auto">
    <!-- هدر -->
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-light text-gray-800">رانندگان</h1>
      <div class="flex space-x-4">
        <div class="relative">
          <input 
            type="text" 
            placeholder="جستجو در رانندگان..." 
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
          افزودن راننده
        </button>
      </div>
    </div>

    <!-- فیلترها -->
    <div class="flex flex-wrap gap-3 mb-8">
      <button class="px-4 py-2 bg-red-500 text-white rounded-full text-sm font-medium transition-all hover:bg-red-600">همه رانندگان</button>
      <button class="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 transition-all hover:bg-gray-50">فعال</button>
      <button class="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 transition-all hover:bg-gray-50">غیرفعال</button>
      <button class="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 transition-all hover:bg-gray-50">در حال تحویل</button>
    </div>

    <!-- لیست رانندگان -->
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-100">
          <thead class="bg-gray-50">
            <tr>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">راننده</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">شماره تماس</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">وضعیت</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">سفارش فعلی</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">امتیاز</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">عملیات</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-100">
            <tr class="hover:bg-gray-50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="flex-shrink-0 h-10 w-10">
                    <img class="h-10 w-10 rounded-full object-cover" src="https://picsum.photos/seed/driver1/100/100.jpg" alt="راننده">
                  </div>
                  <div class="mr-4">
                    <div class="text-sm font-medium text-gray-900">محمد رضایی</div>
                    <div class="text-sm text-gray-500">کد: 12345</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">09123456789</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">فعال</span>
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
                <button class="text-red-500 hover:text-red-700 font-medium">مشاهده</button>
              </td>
            </tr>
            <tr class="hover:bg-gray-50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="flex-shrink-0 h-10 w-10">
                    <img class="h-10 w-10 rounded-full object-cover" src="https://picsum.photos/seed/driver2/100/100.jpg" alt="راننده">
                  </div>
                  <div class="mr-4">
                    <div class="text-sm font-medium text-gray-900">علی حسینی</div>
                    <div class="text-sm text-gray-500">کد: 12346</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">09123456788</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">در حال تحویل</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#12344</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                  <span class="text-sm text-gray-700 ml-1">4.5</span>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <button class="text-red-500 hover:text-red-700 font-medium">مشاهده</button>
              </td>
            </tr>
            <tr class="hover:bg-gray-50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="flex-shrink-0 h-10 w-10">
                    <img class="h-10 w-10 rounded-full object-cover" src="https://picsum.photos/seed/driver3/100/100.jpg" alt="راننده">
                  </div>
                  <div class="mr-4">
                    <div class="text-sm font-medium text-gray-900">رضا قاسمی</div>
                    <div class="text-sm text-gray-500">کد: 12347</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">09123456787</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">غیرفعال</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">-</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                  <span class="text-sm text-gray-700 ml-1">4.2</span>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <button class="text-red-500 hover:text-red-700 font-medium">مشاهده</button>
              </td>
            </tr>
            <tr class="hover:bg-gray-50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="flex-shrink-0 h-10 w-10">
                    <img class="h-10 w-10 rounded-full object-cover" src="https://picsum.photos/seed/driver4/100/100.jpg" alt="راننده">
                  </div>
                  <div class="mr-4">
                    <div class="text-sm font-medium text-gray-900">سعید احمدی</div>
                    <div class="text-sm text-gray-500">کد: 12348</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">09123456786</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">فعال</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">-</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                  <span class="text-sm text-gray-700 ml-1">4.9</span>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <button class="text-red-500 hover:text-red-700 font-medium">مشاهده</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <!-- صفحه‌بندی -->
      <div class="bg-white px-6 py-4 flex items-center justify-between border-t border-gray-100">
        <div class="text-sm text-gray-500">
          نمایش <span class="font-medium">1</span> تا <span class="font-medium">10</span> از <span class="font-medium">42</span> نتیجه
        </div>
        <div class="flex space-x-2">
          <button class="px-3 py-1 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button class="px-3 py-1 rounded-full bg-red-500 text-white">1</button>
          <button class="px-3 py-1 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200">2</button>
          <button class="px-3 py-1 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200">3</button>
          <button class="px-3 py-1 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200">...</button>
          <button class="px-3 py-1 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200">5</button>
          <button class="px-3 py-1 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- نقشه رانندگان -->
    <div class="mt-12 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 class="text-lg font-medium text-gray-800 mb-6">موقعیت رانندگان</h3>
      <div class="h-96 bg-gray-50 rounded-xl flex items-center justify-center">
        <div class="text-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
          <p class="mt-2 text-gray-400">نقشه موقعیت رانندگان در اینجا نمایش داده می‌شود</p>
        </div>
      </div>
    </div>
  </div>
</template>