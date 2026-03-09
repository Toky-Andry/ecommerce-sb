<template>
  <aside class="space-y-3">

    <section class="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
      <h2 class="text-sm font-bold mb-3">Détails du paiement</h2>
      <div class="space-y-2.5">

        <div class="flex justify-between items-center text-xs">
          <span class="text-slate-500 whitespace-nowrap">Sous-total</span>
          <span class="font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap ml-4">{{ formatPrice(subtotal) }}</span>
        </div>

        <div class="flex justify-between items-center text-xs">
          <span class="text-slate-500 whitespace-nowrap">Livraison</span>
          <span class="text-green-600 font-bold text-[10px] uppercase tracking-widest whitespace-nowrap ml-4">Gratuit</span>
        </div>

        <div class="flex justify-between items-center text-xs">
          <span class="text-slate-500 whitespace-nowrap">TVA (20%)</span>
          <span class="font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap ml-4">{{ formatPrice(tva) }}</span>
        </div>

        <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <span class="text-sm font-bold whitespace-nowrap">Total</span>
          <span class="text-xl font-black text-primary whitespace-nowrap ml-4">{{ formatPrice(total) }}</span>
        </div>

      </div>
    </section>

    <RouterLink to="/products" class="block">
      <button class="w-full bg-primary hover:bg-primary/90 text-white font-black py-3 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 group text-xs uppercase tracking-widest">
        Continuer mes achats
        <span class="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
      </button>
    </RouterLink>

    <RouterLink to="/account/orders" class="block">
      <button class="w-full bg-white dark:bg-slate-800 text-primary border border-primary/20 font-bold py-2.5 rounded-xl hover:bg-primary/5 transition-all text-xs uppercase tracking-widest">
        Suivre ma commande
      </button>
    </RouterLink>

    <div class="p-3 rounded-xl bg-primary/5 border border-primary/10 text-center">
      <p class="text-[11px] text-slate-500">
        Besoin d'aide ? <a href="#" class="text-primary font-bold hover:underline ml-1">Support 24/7</a>
      </p>
    </div>

    <div class="grid grid-cols-3 gap-2 pt-1">
      <div v-for="r in reassurance" :key="r.label" class="flex flex-col items-center text-center gap-1">
        <span class="material-symbols-outlined text-primary text-base" :style="r.filled ? 'font-variation-settings:\'FILL\' 1' : ''">{{ r.icon }}</span>
        <p class="text-[10px] font-bold text-slate-500">{{ r.label }}</p>
      </div>
    </div>

  </aside>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
defineProps<{ subtotal: number; tva: number; total: number }>()
const formatPrice = (p: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(p)
const reassurance = [
  { icon: 'verified',  label: 'Qualité garantie',  filled: true  },
  { icon: 'lock',      label: 'Paiement sécurisé', filled: true  },
  { icon: 'autorenew', label: 'Retours 30j',        filled: false },
]
</script>