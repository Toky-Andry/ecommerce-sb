<template>
  <section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="flex items-end justify-between mb-8">
      <div>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-1">Catégories Vedettes</h2>
        <p class="text-sm text-slate-500 dark:text-slate-400">Explorez nos univers soigneusement sélectionnés.</p>
      </div>
      <RouterLink to="/products" class="text-primary font-semibold hover:underline flex items-center gap-1 text-sm">
        Tout voir <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
      </RouterLink>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
      <div
        v-for="category in categories"
        :key="category.name"
        class="group relative aspect-[4/5] rounded-xl overflow-hidden cursor-pointer shadow-lg"
      >
        <img
          :alt="category.name"
          :src="category.image"
          class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        <div class="absolute bottom-5 left-5 text-white">
          <h3 class="text-xl font-bold mb-1">{{ category.name }}</h3>
          <p class="text-slate-300 text-xs opacity-0 group-hover:opacity-100 transition-opacity">{{ category.count }} Articles</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'

interface Category {
  name: string
  count: number
  image: string
}

const categories: Category[] = [
  {
    name: 'Mode',
    count: 1240,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSom_GQpG9V7E3myjZh7yet8ch1dOGIKUbre4zT-RgpiwllEe_UV7kV1erGMt3E74i1x7V5AY95QlYatGSGFhefvTsJaOWKHp_AaBxODxchjHzIRQ2eKoAmmKUNA9w1ln0_DRHvPCeSsdq4EsFJjKVyyvzEm6tj7hXIs9zM1Nr8xwUdDInbY1tWyWa7B2NANR31bNVouadqZbtXCV9QNBbfjUiz5F31hQsrQ6AxoGeG7LrvkEOP7JdJNWpTTt4mZqsObIUKm1arXI'
  },
  {
    name: 'Électronique',
    count: 450,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdoqEyv5s3TfxBERDMi795A6pCL1PdSI6aHS3--csF8-f5JcY_FXdmwD20hKsSSEXsDtDUs4i0ShByln-I9OO2NNufa4ClXRpoeQbPi4ACG-qU0vk7G4LIx8B_pn7tQ8kD17AYbxsPHMxPZBnyKlJCIVVy1aPEAMP6XuobeXmEV0kxMWJ_RdC0nGO9MDD0mDxKpsIDj0yA0JQaX4HUm3TH-3oE5znzkhBFOw9xxTjsyUBTExrUkcCYYVvngZiuRU_4sChxiokwPzw'
  },
  {
    name: 'Maison',
    count: 890,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADPwBX2qbyGMi3I_27uUMp42HfTisY3NkG-mihmuG8X2b3fVET3btFtNN2XLrtCqh2wQEpaAWGPgHShTiHZMlpp2V2OZvOrwJTXZmuiXQFOm4cPstLZgXTRH38RRNiAKxDEftT5KNZyu85PKpWYvSe73slDPdihJylU4P89HXno_1VVhhpv58hKUO3yznyZTVkCNVd6QJjplLC1T-w31WEmaSkc46LglL_I1EYBpafat-gWoqEcCQxhFwyikhrbx2Oyo-81PWjYEA'
  }
]
</script>