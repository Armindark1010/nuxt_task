<template>
  <div>
    <NuxtRouteAnnouncer />
    <div class="flex w-full h-screen">
      <div class="md:w-4/12 lg:w-3/12 xl:w-2/12 md:block hidden">
        <LayoutNavbarDesktop />
<!-- test nav -->
      </div>
      <main class="bg-neutral-200 md:w-8/12 lg:w-9/12 xl:w-10/12 w-full transition-auto">
        <NuxtPage />
        <LayoutNavbarMobile />
         <!-- testmain -->

         <!-- <Test/> -->
      </main>
    </div>
  </div>
</template>
<script setup>
useHead({
  link: [
    { rel: 'icon', type: 'image/png', href: '/icon.PNG' }
  ],
  title:'avoburger'
})
</script>
