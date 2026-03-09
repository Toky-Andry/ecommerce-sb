<template>
  <div class="flex-1">

    <!-- Sorting Bar -->
    <div class="flex items-center justify-between border-b border-[#dcdde5] pb-4 mb-6">
      <div class="flex items-center gap-4">
        <button
          class="p-2 rounded transition-colors"
          :class="viewMode === 'grid' ? 'text-primary bg-primary/10' : 'text-[#646887] hover:bg-[#f0f1f4]'"
          @click="viewMode = 'grid'"
        ><span class="material-symbols-outlined">grid_view</span></button>
        <button
          class="p-2 rounded transition-colors"
          :class="viewMode === 'list' ? 'text-primary bg-primary/10' : 'text-[#646887] hover:bg-[#f0f1f4]'"
          @click="viewMode = 'list'"
        ><span class="material-symbols-outlined">view_list</span></button>
      </div>
      <div class="flex items-center gap-3">
        <span class="text-sm text-[#646887] whitespace-nowrap">Trier par :</span>
        <select v-model="sortBy" class="border-none bg-transparent text-sm font-bold focus:ring-0 cursor-pointer pr-8">
          <option>Le plus populaire</option>
          <option>Nouveautés</option>
          <option>Prix croissant</option>
          <option>Prix décroissant</option>
        </select>
      </div>
    </div>

    <!-- Cards Grid -->
    <div class="grid gap-y-10 gap-x-6" :class="viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'">
      <div v-for="product in products" :key="product.id" class="product-card group cursor-pointer">
        <div class="relative aspect-[4/5] overflow-hidden bg-[#f0f1f4] rounded-lg mb-4">
          <img :alt="product.name" :src="product.image" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div class="quick-add absolute bottom-4 left-4 right-4">
            <button class="w-full bg-white text-[#111217] py-3 rounded font-bold text-sm shadow-xl hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2">
              <span class="material-symbols-outlined text-lg">add_shopping_cart</span>
              Ajout Rapide
            </button>
          </div>
          <span v-if="product.badge" class="absolute top-4 left-4 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded"
            :class="product.badge === 'Nouveau' ? 'bg-primary' : 'bg-red-500'">{{ product.badge }}</span>
        </div>
        <div class="space-y-1">
          <p class="text-[10px] text-[#646887] uppercase tracking-[0.2em] font-bold">{{ product.brand }}</p>
          <RouterLink :to="`/products/${product.id}`">
            <h3 class="text-sm font-medium group-hover:text-primary transition-colors">{{ product.name }}</h3>
          </RouterLink>
          <div class="flex items-center gap-2">
            <span class="text-sm font-bold text-primary">{{ product.price }}</span>
            <span v-if="product.oldPrice" class="text-xs line-through text-[#646887]">{{ product.oldPrice }}</span>
            <div class="flex items-center text-[#ffc107]">
              <span class="material-symbols-outlined text-xs">star</span>
              <span class="text-[10px] font-bold text-[#646887] ml-1">{{ product.rating }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div class="mt-16 flex justify-center border-t border-[#dcdde5] pt-10">
      <nav class="flex items-center gap-2">
        <button class="w-10 h-10 flex items-center justify-center rounded border border-[#dcdde5] text-[#646887] hover:border-primary hover:text-primary transition-all">
          <span class="material-symbols-outlined">chevron_left</span>
        </button>
        <button v-for="page in visiblePages" :key="page"
          class="w-10 h-10 flex items-center justify-center rounded transition-all"
          :class="page === currentPage ? 'bg-primary text-white font-bold' : page === '...' ? 'cursor-default text-[#646887]' : 'border border-transparent hover:border-[#dcdde5]'"
          @click="typeof page === 'number' && (currentPage = page)">{{ page }}</button>
        <button class="w-10 h-10 flex items-center justify-center rounded border border-[#dcdde5] text-[#646887] hover:border-primary hover:text-primary transition-all">
          <span class="material-symbols-outlined">chevron_right</span>
        </button>
      </nav>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const viewMode = ref<'grid' | 'list'>('grid')
const sortBy = ref('Le plus populaire')
const currentPage = ref(1)
const visiblePages = [1, 2, 3, '...', 12]

interface Product {
  id: number
  name: string
  brand: string
  price: string
  oldPrice?: string
  rating: number
  badge?: string
  image: string
}

const products = ref<Product[]>([
  {
    id: 1,
    name: 'Veste en cuir "Noir Absolu"',
    brand: 'Luxe Essentials',
    price: '1,250 €',
    rating: 4.9,
    badge: 'Nouveau',
    // ✅ Image remplacée (escarpins velours qui marche)
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzIlSCayfPoyjXNEnB26r5-S5UC4uv2F5hwGWTiTnIQzmXftu-SIcWKXvRDl3WXXt8E4jojnrqzX60kLzKN6xW2SNsbfQegvMjZN7qma3UNC3lYlKoGc6KZPlYUBNXXc56KhaYe5OB2UTpaxEgCu0jAh-BvHgW9GG_9etl5H0cyUZ5sL72GD5BAKu72wieH7FJzLaVOdEtQ2vk31ehsip3SUePePx0zZ1KPyxIwrN6WzjIIYRpswHznZUTBenYyL98OvQMNEOIIag'
  },
  {
    id: 2,
    name: 'Sac "Élégance" Cuir Grainé',
    brand: 'Maison Héritage',
    price: '2,100 €',
    rating: 4.8,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXh2YIh_jEDuK49iTBIm3fIUlxhsHgo4XA4bvwDeLpSpTNAr3MF_daNLicADIVqFAeABBymkAuaQ4j9TGVjs_9Dgznd1U-Njsbq5Vxb4ICFvdlSgxMMUPeTbhBQJWLNQnm6dcVbkOXjCAVcM8zgukMI5FrSAXxvGeEzifyw8Kdqu2A9P6Egx5_eFIzdpdHrIf6sBh_OKnM3frNM6pIde85w8BJ39rDRTjzQrqm6d0kp6Kbw2odniIBzPXLMesaigYJ5_enSyKV4tE'
  },
  {
    id: 3,
    name: 'Escarpins Velours Saphir',
    brand: 'Stride Royal',
    price: '890 €',
    rating: 5.0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEASj3iMJKogeErYTtAfjgeFXQtqVDszllXED-s2XW1jbnZC9I-6eIUGl46a8MlHSYF0RHwFG9HCbXy4JWqIm9ho3W1b3BIUoRJwEJDqgHvnTOFNxOTmUFM0x7PGVutkyElNRvwOG8abykyaTaqfb5-pc1Fio31Q5Lftj-7usfu1eK1oqo3PFsK19ia15q17INxEMF0UmBLVeBZKiP24jow7FR76bLGEsx00c2y-ycrP9rN8r0JDZhXAZYcE9I0_cNlTYJQdRktYE'
  },
  {
    id: 4,
    name: 'Manteau Laine "Brume d\'Hiver"',
    brand: 'Nordic Pure',
    price: '3,450 €',
    rating: 4.7,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADPwBX2qbyGMi3I_27uUMp42HfTisY3NkG-mihmuG8X2b3fVET3btFtNN2XLrtCqh2wQEpaAWGPgHShTiHZMlpp2V2OZvOrwJTXZmuiXQFOm4cPstLZgXTRH38RRNiAKxDEftT5KNZyu85PKpWYvSe73slDPdihJylU4P89HXno_1VVhhpv58hKUO3yznyZTVkCNVd6QJjplLC1T-w31WEmaSkc46LglL_I1EYBpafat-gWoqEcCQxhFwyikhrbx2Oyo-81PWjYEA'
  },
  {
    id: 5,
    name: 'Chronographe "Platine XVI"',
    brand: 'Chronos Elite',
    price: '4,200 €',
    rating: 5.0,
    // ✅ Image remplacée (électronique qui marche)
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdoqEyv5s3TfxBERDMi795A6pCL1PdSI6aHS3--csF8-f5JcY_FXdmwD20hKsSSEXsDtDUs4i0ShByln-I9OO2NNufa4ClXRpoeQbPi4ACG-qU0vk7G4LIx8B_pn7tQ8kD17AYbxsPHMxPZBnyKlJCIVVy1aPEAMP6XuobeXmEV0kxMWJ_RdC0nGO9MDD0mDxKpsIDj0yA0JQaX4HUm3TH-3oE5znzkhBFOw9xxTjsyUBTExrUkcCYYVvngZiuRU_4sChxiokwPzw'
  },
  {
    id: 6,
    name: 'Lunettes de Soleil "Olympe"',
    brand: 'Visionary Co.',
    price: '450 €',
    oldPrice: '560 €',
    rating: 4.6,
    badge: '-20%',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBG93JqJsVIIntjtbbzerK3vAwaCYnP7S-NT3-of30H78wYyy_FNW51n9znyDMeSINoFlG9uuNoJecDpNY2Nd2uHDYgX1uTfCleA0IqKTThBiLFocnuKziRvrS6ZcZEu3HzRkDtMrx7ao5tYDvgXHpbpVH7fsPBfhfy9e0Z8GDF9yHTLL6JdurZo7dsKZtI7W6DJGnhmpyjw23uedOtfC8jexHcUMqyDERsKQtS8olStfd0mpeS7paXLVshIB3ul4Ivfzhw7mJREVA'
  }
])
</script>

<style scoped>
.product-card:hover .quick-add {
  opacity: 1;
  transform: translateY(0);
}
.quick-add {
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.3s ease;
}
</style>