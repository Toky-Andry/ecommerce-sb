<template>
  <div class="flex-1 flex flex-col gap-4">
    <div>
      <h1 class="text-2xl font-black tracking-tight">Ma Liste d'Envies</h1>
      <p class="text-xs text-[#646887] mt-0.5">{{ wishlist.length }} articles sauvegardés dans votre collection.</p>
    </div>

    <!-- Tabs -->
    <div class="flex gap-2">
      <button v-for="tab in tabs" :key="tab"
        class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
        :class="activeTab === tab ? 'bg-primary text-white' : 'bg-white border border-[#dcdde5] text-[#646887] hover:border-primary'"
        @click="activeTab = tab">{{ tab }}</button>
    </div>

    <!-- Grid — 3 colonnes, photos plus petites -->
    <div class="grid grid-cols-3 gap-3">
      <div v-for="item in wishlist" :key="item.name"
        class="bg-white rounded-xl border border-[#dcdde5] overflow-hidden group hover:shadow-md transition-shadow">
        <div class="relative aspect-square bg-slate-100 overflow-hidden">
          <img :src="item.image" :alt="item.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <button class="absolute top-1.5 right-1.5 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow text-red-400 hover:text-red-600 transition-colors"
            @click="removeItem(item.name)">
            <span class="material-symbols-outlined text-xs">close</span>
          </button>
        </div>
        <div class="p-2.5">
          <p class="text-[9px] font-black text-primary uppercase tracking-widest mb-0.5">{{ item.brand }}</p>
          <p class="text-[11px] font-bold mb-1 leading-tight">{{ item.name }}</p>
          <div class="flex items-center gap-1.5 mb-2">
            <p class="text-xs font-black">{{ item.price }}</p>
            <p v-if="item.oldPrice" class="text-[10px] text-slate-400 line-through">{{ item.oldPrice }}</p>
          </div>
          <RouterLink to="/cart">
            <button class="w-full bg-primary text-white py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 hover:bg-primary/90 transition-all">
              <span class="material-symbols-outlined text-xs">shopping_cart</span>
              Ajouter
            </button>
          </RouterLink>
        </div>
      </div>
    </div>

    <button class="mx-auto flex items-center gap-2 px-6 py-2.5 bg-white border border-[#dcdde5] rounded-xl text-xs font-bold text-[#646887] hover:border-primary hover:text-primary transition-all">
      Charger plus <span class="material-symbols-outlined text-sm">expand_more</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const activeTab = ref('Tous')
const tabs = ['Tous', 'Baisse de prix', 'Disponible']

const wishlist = ref([
  { brand: 'Gucci',          name: 'Signature Leather Tote',  price: '2 450 €', oldPrice: '',        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgTYrF7godB_DUK-N9xU2k1ULW2Kn6_WzSctZzsT5nTOF__f5PEbolTFasy78xrammXJMO7GtmpToP5mpkZaCrW3EqNCLOMrJWn8d7bX4aJF_d9h4FsYi_It89JYbDZk7zvEPEwKUQDgwqVE-6aMBLYLbQv6i5N5y7bC5SajqSjHPzt8UJUqbZ8a_VTka6xOoCcijrCfZBuqDzBWp3qSrBEZCqBUfQVz4CWGHWF91iaEw_bCfbWNMn_Gz25RH7VxfLPLIGkQLht-I' },
  { brand: 'Prada',          name: 'Silk Evening Gown',       price: '3 200 €', oldPrice: '',        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAx2t5ZZx7-sWwqetgPCGcJV5M6OW4wTGImwgDplGIj7ir7GIiDvamBztLgZ-N-kB8kYwirCW_Krdyebh52lv4pvs2JS1b5ngnJsa87TVobZYEnP6fTkeK8t34H8pALbMKKAVVCcPFjFcW3KjbuXk01oqaqqgMUkWD-oyyUct-Co-1fQ5aZFMcTGHfTnmqLizSNSFDpVqT91QJC26o7GHUr4RctQemh1i0V-cs_fTF5GZG9jOL66xwa1AUK2gXigbDnXOooloBGeeI' },
  { brand: 'Bottega Veneta', name: 'Cassette Shoulder Bag',   price: '4 500 €', oldPrice: '5 200 €', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3PDuAzMF8H9ZtbkEaMcVw4LjWqBpJKkw3zBXNFVb9jIm_7CtwcMy4LAt1PEr7pXaadPIhka-c2seVJlKOIzeOk44InieMvFlNJ__X4omx-AI6Qd28yVVMDUV2wOkseTn9L3TQjR3dA75ILhTQJO5fZ1eJD4NVo0sMMs-wNBV2pmbIaads6zQhRrqoYZRyyogiWuOabNa0VowMOW-MCPhxVYMd2yd6uFzrAJD87rVA0i_IzUNMh7SfIBUiTz1kOOa-F2QUmZhBHsQ' },
  { brand: 'Rolex',          name: 'Oyster Perpetual 36',     price: '6 100 €', oldPrice: '',        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbyu-ij7S614ZgxtENWomPWkcbJHEIu6Wtk8hdZPQv0V4NXT2x3jR8Sl9mTVSWDurMo-tRAQ58AkM2nCwoGMqdCuKz-bK0UeC-LOcrhrDU9-wFSiFA5YnozjpCj4nCbQq0_z228aF7jh4AaFG-GG0F_Ffwyq2ODozKvbWb1SBVxEO5pnbSuLtF_lf5UuGJJFsLlKlvOsnkQ6K_LXgwaG9_Rf9GfypgRDiQ_iH91fs3xRhCT15lWCVY_CTmFjULYVqBIW46KPvL300' },
  { brand: 'Cartier',        name: 'Aviator Sunglasses',      price: '1 250 €', oldPrice: '',        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8qpJRTWtNHAqZDAjfxmqAdLSCEtg0rfFGgT1o8-2DAqfGAk9yXYNyy1v2-QyPPWj4sYXsyXlcIUBOO5T7tl4RVnIRVrbmJGoUlaWhjSxlXTQihdInxTvFuMBBUyiaVKYqlc-_8TopoODOPmWPd-BUXPMcjrIDYQNsTM7IAMu0xOeRK8PVWEkhSpF2S7DwjwUtHX6IgZ9W_a9JQv08pNsjs6hUIGk3NQYIgPt0mhBJ4B8ZeNAhTUo2jfaeoHM7vgMdHvW4gwn8dfM' },
  { brand: 'Saint Laurent',  name: 'Diamond Stud Earrings',   price: '1 800 €', oldPrice: '',        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsjdlbY9eCy1Ehx4gKUnkfjkEHaTlRID8dL6nbUL83tTBxFKUEbwh2iy7gcdduqJD4Ch2f-Wopfz05MhZMtbIwVPYOQxrOpz5g4EYzZyeLSsv1UL_uP3TMDWvK15AdwindeGPu6vwFTaMfT80c5E33hmBhLFCCwVxtcdG0TCcepRJ083QkLaZ_prKyZ-IcKDr1KFOb8e-7umSj7ey6AE_F0tMTTSa1nHDLfcW3tTCnfu4CkfZXrBF_L8axKRmQ7iN8TYuH5a82lAs' },
])

const removeItem = (name: string) => {
  const i = wishlist.value.findIndex(w => w.name === name)
  if (i !== -1) wishlist.value.splice(i, 1)
}
</script>