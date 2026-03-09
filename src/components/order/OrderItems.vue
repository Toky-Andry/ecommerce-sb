<template>
  <section class="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
    <div class="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
      <h2 class="text-sm font-bold">Articles commandés</h2>
    </div>
    <ul class="divide-y divide-slate-100 dark:divide-slate-800">
      <li v-for="item in items" :key="item.id" class="px-4 py-3 flex items-center gap-3">
        <div class="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-lg overflow-hidden flex-shrink-0">
          <img :src="item.image" :alt="item.name" class="w-full h-full object-cover" />
        </div>
        <div class="flex-1 min-w-0">
          <h3 class="font-bold text-xs truncate">{{ item.name }}</h3>
          <p class="text-[11px] text-slate-400">{{ item.description }}</p>
        </div>
        <p class="font-bold text-xs whitespace-nowrap">{{ formatPrice(item.price) }}</p>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import type { OrderItem } from '../../types/order'
defineProps<{ items: OrderItem[] }>()
const formatPrice = (p: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(p)
</script>