// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/image', '@nuxt/ui', '@vesp/nuxt-fontawesome'],
  css: ['~/assets/css/main.css','@fortawesome/fontawesome-free/css/all.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  fontawesome: {
    component: 'Fa',
    suffix:true,
    icons: {
      solid: ['coffee', 'eye'],
      brands: ['faTwitter'],
      // regular: ['eye']
    }
  },
})