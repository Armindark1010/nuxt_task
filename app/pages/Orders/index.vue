<template>
  <div class="px-6 py-8 max-w-7xl mx-auto">
    <!-- هدر -->
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-light text-gray-800">سفارشات</h1>
      <div class="relative">
        <input 
          type="text" 
          placeholder="جستجو در سفارشات..." 
          class="w-64 py-2 px-4 pl-10 bg-gray-50 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent transition-all"
        >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 absolute left-3 top-2.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>

    <!-- فیلترها -->
    <div class="flex flex-wrap gap-3 mb-8">
      <button class="px-4 py-2 bg-red-500 text-white rounded-full text-sm font-medium transition-all hover:bg-red-600">همه سفارشات</button>
      <button class="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 transition-all hover:bg-gray-50">در انتظار</button>
      <button class="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 transition-all hover:bg-gray-50">در حال آماده‌سازی</button>
      <button class="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 transition-all hover:bg-gray-50">در حال ارسال</button>
      <button class="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 transition-all hover:bg-gray-50">تحویل داده شده</button>
    </div>

    <!-- لیست سفارشات -->
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-100">
          <thead class="bg-gray-50">
            <tr>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">شماره سفارش</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">مشتری</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">تاریخ</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">مبلغ</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">وضعیت</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">عملیات</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-100">
            <tr class="hover:bg-gray-50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#12345</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">احمد رضایی</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">1402/05/12</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">$45.99</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">در حال آماده‌سازی</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <button class="text-red-500 hover:text-red-700 font-medium">مشاهده</button>
              </td>
            </tr>
            <tr class="hover:bg-gray-50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#12344</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">سارا محمدی</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">1402/05/12</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">$32.50</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">در حال ارسال</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <button class="text-red-500 hover:text-red-700 font-medium">مشاهده</button>
              </td>
            </tr>
            <tr class="hover:bg-gray-50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#12343</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">رضا قاسمی</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">1402/05/11</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">$67.80</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">تحویل داده شده</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <button class="text-red-500 hover:text-red-700 font-medium">مشاهده</button>
              </td>
            </tr>
            <tr class="hover:bg-gray-50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#12342</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">زهرا کریمی</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">1402/05/11</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">$28.40</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">در انتظار</span>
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
          نمایش <span class="font-medium">1</span> تا <span class="font-medium">10</span> از <span class="font-medium">97</span> نتیجه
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
          <button class="px-3 py-1 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200">10</button>
          <button class="px-3 py-1 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>