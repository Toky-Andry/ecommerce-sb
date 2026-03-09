<template>
  <section class="mt-10">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-base font-black tracking-tight">Vous aimerez aussi</h3>
      <div class="flex gap-2">
        <button class="w-7 h-7 rounded-full border border-[#f0f1f4] flex items-center justify-center hover:shadow-md transition-all">
          <span class="material-symbols-outlined text-sm">arrow_back</span>
        </button>
        <button class="w-7 h-7 rounded-full border border-[#f0f1f4] flex items-center justify-center hover:shadow-md transition-all">
          <span class="material-symbols-outlined text-sm">arrow_forward</span>
        </button>
      </div>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
      <div v-for="product in products" :key="product.name" class="flex flex-col gap-1.5 group">
        <div class="relative aspect-[3/4] bg-[#f0f1f4] rounded-lg overflow-hidden">
          <img :src="product.image" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" :alt="product.name" />
          <button class="absolute bottom-2 left-2 right-2 bg-white/90 backdrop-blur text-black py-1.5 rounded-lg text-[11px] font-bold translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            Achat Rapide
          </button>
        </div>
        <div>
          <p class="text-xs font-bold">{{ product.name }}</p>
          <p class="text-[10px] text-[#646887]">{{ product.color }}</p>
          <p class="text-xs font-bold text-primary">{{ product.price }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const products = [
  { name: 'Robe Midi Elegance',    color: 'Beige Sablé',   price: '890 €',   image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOJj-LrK0XnL-ZUHOJF2aQuObnJ8usVFMqI5oGtD__owoD2ecAcp41Rjz8k219fieUhSkZytWgB6QKCVFDbov842l6d_K6zi9MXphk-lDD30je743ITOUTS8kueKXTrsIBO3T4ZyVvdCjLIeAtvqJiNqHklMet1HGvxKaYmdqS00TTzn11lygxmurMm7uc3tILcvfvcWlKBEs38S0pEudcwKHU8npBxmd60TVzQEFKgzxy7mMALRjvX9V3bk0mwwwgMh19QS5BhUA' },
  { name: 'Tailleur Pantalon Soie', color: 'Blanc Ivoire',  price: '1.450 €', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXh2YIh_jEDuK49iTBIm3fIUlxhsHgo4XA4bvwDeLpSpTNAr3MF_daNLicADIVqFAeABBymkAuaQ4j9TGVjs_9Dgznd1U-Njsbq5Vxb4ICFvdlSgxMMUPeTbhBQJWLNQnm6dcVbkOXjCAVcM8zgukMI5FrSAXxvGeEzifyw8Kdqu2A9P6Egx5_eFIzdpdHrIf6sBh_OKnM3frNM6pIde85w8BJ39rDRTjzQrqm6d0kp6Kbw2odniIBzPXLMesaigYJ5_enSyKV4tE' },
  { name: 'Sac en Cuir Signature', color: 'Noir Profond',   price: '2.100 €', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBG93JqJsVIIntjtbbzerK3vAwaCYnP7S-NT3-of30H78wYyy_FNW51n9znyDMeSINoFlG9uuNoJecDpNY2Nd2uHDYgX1uTfCleA0IqKTThBiLFocnuKziRvrS6ZcZEu3HzRkDtMrx7ao5tYDvgXHpbpVH7fsPBfhfy9e0Z8GDF9yHTLL6JdurZo7dsKZtI7W6DJGnhmpyjw23uedOtfC8jexHcUMqyDERsKQtS8olStfd0mpeS7paXLVshIB3ul4Ivfzhw7mJREVA' },
  { name: 'Escarpins Cuir Lisse',  color: 'Noir',           price: '650 €',   image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEASj3iMJKogeErYTtAfjgeFXQtqVDszllXED-s2XW1jbnZC9I-6eIUGl46a8MlHSYF0RHwFG9HCbXy4JWqIm9ho3W1b3BIUoRJwEJDqgHvnTOFNxOTmUFM0x7PGVutkyElNRvwOG8abykyaTaqfb5-pc1Fio31Q5Lftj-7usfu1eK1oqo3PFsK19ia15q17INxEMF0UmBLVeBZKiP24jow7FR76bLGEsx00c2y-ycrP9rN8r0JDZhXAZYcE9I0_cNlTYJQdRktYE' },
]
</script>