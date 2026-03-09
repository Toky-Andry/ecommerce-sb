<template>
  <div class="space-y-4">
    <div v-for="item in items" :key="item.id" class="flex gap-3 pb-4 border-b border-slate-200 dark:border-slate-800 group">
      <div class="relative w-16 flex-shrink-0 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden" style="aspect-ratio:3/4">
        <img :src="item.image" :alt="item.name" class="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
      <div class="flex flex-1 flex-col justify-between py-0.5">
        <div class="flex justify-between items-start gap-2">
          <div>
            <h3 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-tight">{{ item.name }}</h3>
            <p class="text-[11px] text-slate-500 mt-0.5 uppercase tracking-wider">{{ item.description }}</p>
          </div>
          <p class="text-sm font-bold whitespace-nowrap">{{ formatPrice(item.price * item.qty) }}</p>
        </div>
        <div class="flex items-center justify-between mt-2">
          <div class="flex items-center border border-slate-200 dark:border-slate-800 rounded-md bg-white dark:bg-background-dark">
            <button class="flex h-6 w-6 items-center justify-center rounded hover:bg-slate-100 transition-colors" @click="item.qty > 1 && item.qty--">
              <span class="material-symbols-outlined text-xs">remove</span>
            </button>
            <span class="w-7 text-center font-bold text-xs">{{ item.qty }}</span>
            <button class="flex h-6 w-6 items-center justify-center rounded hover:bg-slate-100 transition-colors" @click="item.qty++">
              <span class="material-symbols-outlined text-xs">add</span>
            </button>
          </div>
          <button class="flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-slate-400 hover:text-red-500 transition-colors" @click="$emit('remove', item.id)">
            <span class="material-symbols-outlined text-xs">delete</span>
            Supprimer
          </button>
        </div>
      </div>
    </div>

    <div v-if="items.length === 0" class="text-center py-12">
      <span class="material-symbols-outlined text-4xl text-slate-300 mb-2 block">shopping_bag</span>
      <p class="text-base font-bold text-slate-400 mb-4">Votre panier est vide</p>
      <RouterLink to="/products">
        <button class="bg-primary text-white px-6 py-2.5 rounded-lg font-bold hover:bg-primary/90 transition-all text-sm">
          Découvrir nos collections
        </button>
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { CartItem } from '../../types/cart'
defineProps<{ items: CartItem[] }>()
defineEmits<{ remove: [id: number] }>()
const formatPrice = (p: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(p)
</script>