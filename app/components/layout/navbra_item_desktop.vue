<template>
    <nuxt-link :to="to" active-class="active">
        <div class="relative py-4 px-8 text-base lg:text-xl">
            <div class="absolute top-0 right-0 bottom-0 w-1 show hidden bg-gradient-to-b from-[#adca73]  from-60%   to-emerald-500">
                
            </div>
            <div class="absolute inset-0 bg-gradient-to-r from-[#adca73]/10 via-sky-500/10 to-emerald-500/10 show hidden">
                
            </div>
            <div class="flex gap-3 items-center">
                                    <i :class="icon"></i> <span class="font-bold">{{ name }}</span>
            </div>

        </div> 
    </nuxt-link>
</template>
<script setup>

defineProps({
    icon: String,
    to: String,
    name:String,
})
</script>