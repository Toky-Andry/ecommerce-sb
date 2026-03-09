<template>
  <div class="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden hover:shadow-2xl transition-all">
    <div class="relative aspect-square overflow-hidden bg-slate-100">
      <img
        :alt="product.name"
        :src="product.image"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />

      <!-- Badge IA si recommandé -->
      <div v-if="product.aiRecommended" class="absolute top-3 left-3">
        <span class="bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-primary flex items-center gap-1 shadow-sm">
          <span class="material-symbols-outlined text-[12px]">auto_awesome</span> IA RECOMMANDÉ
        </span>
      </div>

      <!-- Bouton favori -->
      <button
        v-if="!product.aiRecommended"
        class="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur hover:bg-white rounded-full transition-colors text-slate-900"
        @click.prevent="toggleFavorite"
      >
        <span class="material-symbols-outlined text-[20px]">{{ isFavorite ? 'favorite' : 'favorite' }}</span>
      </button>

      <!-- Bouton ajouter au panier (hover) -->
      <div
        v-if="!product.aiRecommended"
        class="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-300"
      >
        <button class="w-full py-3 bg-primary text-white rounded-lg font-bold flex items-center justify-center gap-2 text-sm shadow-xl">
          <span class="material-symbols-outlined text-[18px]">add_shopping_cart</span>
          Ajouter au panier
        </button>
      </div>
    </div>

    <div class="p-5">
      <p v-if="product.category" class="text-xs text-slate-500 uppercase tracking-wider mb-1 font-medium">{{ product.category }}</p>
      <h3 class="font-bold text-slate-900 dark:text-white mb-2 line-clamp-1">{{ product.name }}</h3>

      <!-- Étoiles -->
      <div v-if="product.rating" class="flex items-center gap-1 mb-3">
        <div class="flex text-yellow-400">
          <span
            v-for="i in 5"
            :key="i"
            class="material-symbols-outlined text-[16px]"
          >{{ i <= product.rating ? 'star' : 'star_border' }}</span>
        </div>
        <span class="text-xs text-slate-400">({{ product.reviews }})</span>
      </div>

      <p class="text-xl font-bold text-primary">{{ product.price }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Product {
  id: number
  name: string
  category?: string
  price: string
  image: string
  rating?: number
  reviews?: number
  aiRecommended?: boolean
}

const props = defineProps<{ product: Product }>()
const isFavorite = ref(false)

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
}
</script>