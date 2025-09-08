<template>
  <div class="w-full flex flex-col justify-between h-full ">
    <div class="h-1/6 flex justify-center items-start">
    <div class="font-bold text-2xl flex justify-center gap-2 items-center mt-5">
    <div><img src="/icon.PNG" class="w-5 h-7" alt=""></div>
        <div>avoburger</div>
        </div>
    </div>
    <div class="h-4/6">
        <layout-navbra-item-desktop to="/" icon="fa-solid fa-grip" name="Dashboard" />
        <layout-navbra-item-desktop to="/orders" icon="fa-solid fa-bag-shopping" name="Orders" />
        <layout-navbra-item-desktop to="/products" icon="fa-solid fa-burger" name="Products" />
        <layout-navbra-item-desktop to="/restaurants" icon="fa-solid fa-location-dot" name="Restaurants" />
        <layout-navbra-item-desktop to="/drivers" icon="fa-solid fa-user-tie" name="Drivers" />
    </div>
    <div class="h-1/6 flex justify-end flex-col">
        <div class="text-center xl:text-xl">
            Done for the day?
        </div>
        <div class="bg-gradient-to-r from-[#adca73] to-emerald-500 rounded-md m-5 py-3 px-6 flex gap-3 text-white  text-base xl:text-xl  items-center justify-center">
            <span><i class="fa-solid fa-paper-plane fa-rotate-by" style="--fa-rotate-angle: 50deg;"></i></span>
            <span>Send daily report</span>

        </div>
        <hr>
        <div class="flex p-4 gap-3 justify-between  text-xl lg:text-xl items-center">
            <div class=" relative">
                <div class="bg-green-400 absolute -top-1 -right-1 h-4 w-4 rounded-full">

                </div>
                <img src="/profile.jpg" class="h-12 w-12 rounded-full bg-red-500" alt="">
            </div>
            <div>Annalise Wallis</div>
            <div><i class="fa-solid fa-ellipsis-vertical"></i></div>
        </div>
        </div>
  </div>
</template>
<style>
.active{
    background-color: red;
}
.active .show{
    display: block;
}
</style>