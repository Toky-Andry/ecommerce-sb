<template>
  <aside class="lg:col-span-4 sticky top-20">
    <div class="bg-white dark:bg-background-dark border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
      <h3 class="text-base font-black uppercase tracking-tight mb-4">Récapitulatif</h3>

      <div class="space-y-2 mb-4">
        <div class="flex justify-between text-slate-500 font-medium text-xs">
          <span>Sous-total</span>
          <span class="text-slate-900 dark:text-white">{{ formatPrice(subtotal) }}</span>
        </div>
        <div class="flex justify-between text-slate-500 font-medium text-xs">
          <span>Livraison</span>
          <span class="text-green-600 font-bold uppercase text-[10px] tracking-widest">Offert</span>
        </div>
        <div class="flex justify-between text-slate-500 font-medium text-xs">
          <span>TVA (20%)</span>
          <span class="text-slate-900 dark:text-white">{{ formatPrice(tva) }}</span>
        </div>
      </div>

      <!-- Code promo -->
      <div class="mb-4">
        <label class="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">Code de réduction</label>
        <div class="flex gap-1.5">
          <input v-model="promoCode"
            class="flex-1 rounded-lg border border-slate-200 bg-slate-50 text-xs px-2.5 py-1.5 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none dark:bg-slate-800 dark:border-slate-700"
            placeholder="Entrez votre code" type="text" />
          <button class="px-2.5 py-1.5 border border-slate-200 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-slate-50 transition-colors dark:border-slate-700 dark:hover:bg-slate-800">
            Appliquer
          </button>
        </div>
      </div>

      <!-- Mode de paiement -->
      <div class="mb-4">
        <label class="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Mode de paiement</label>
        <div class="space-y-2">
          <label class="flex items-center gap-3 border rounded-lg px-3 py-2.5 cursor-pointer transition-all"
            :class="paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'">
            <input type="radio" v-model="paymentMethod" value="card" class="accent-primary" />
            <span class="text-xs font-bold uppercase tracking-widest flex-1">Carte bancaire</span>
            <div class="flex gap-1 opacity-50">
              <span class="material-symbols-outlined text-base">credit_card</span>
              <span class="material-symbols-outlined text-base">payments</span>
            </div>
          </label>
          <label class="flex items-center gap-3 border rounded-lg px-3 py-2.5 cursor-pointer transition-all"
            :class="paymentMethod === 'paypal' ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'">
            <input type="radio" v-model="paymentMethod" value="paypal" class="accent-primary" />
            <span class="text-xs font-bold uppercase tracking-widest flex-1">PayPal</span>
            <span class="material-symbols-outlined text-base opacity-50">account_balance_wallet</span>
          </label>
        </div>
      </div>

      <!-- Total + bouton -->
      <div class="pt-4 border-t border-slate-200 dark:border-slate-800 mb-4">
        <div class="flex justify-between items-end">
          <span class="text-sm font-bold uppercase tracking-tighter">Total</span>
          <div class="text-right">
            <span class="block text-xl font-black text-primary">{{ formatPrice(total) }}</span>
            <span class="text-[9px] text-slate-400 font-medium italic">Taxes incluses</span>
          </div>
        </div>
      </div>

      <RouterLink to="/order-confirmation">
        <button :disabled="isEmpty"
          class="w-full bg-primary text-white py-3 rounded-lg font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group text-xs disabled:opacity-50 disabled:cursor-not-allowed">
          Procéder au paiement
          <span class="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </RouterLink>

      <div class="mt-4 flex flex-col items-center gap-2">
        <p class="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">Paiement 100% Sécurisé</p>
        <div class="flex gap-3 opacity-40 hover:opacity-70 transition-all">
          <span class="material-symbols-outlined text-base">payments</span>
          <span class="material-symbols-outlined text-base">credit_card</span>
          <span class="material-symbols-outlined text-base">account_balance_wallet</span>
        </div>
      </div>
    </div>

    <div class="mt-3 p-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900/50">
      <h4 class="text-[10px] font-black uppercase tracking-widest mb-2">Besoin d'aide ?</h4>
      <ul class="space-y-2">
        <li>
          <a href="#" class="flex items-center gap-2 text-[11px] font-bold text-slate-500 hover:text-primary transition-colors">
            <span class="material-symbols-outlined text-xs">support_agent</span>
            Contacter un conseiller
          </a>
        </li>
        <li>
          <a href="#" class="flex items-center gap-2 text-[11px] font-bold text-slate-500 hover:text-primary transition-colors">
            <span class="material-symbols-outlined text-xs">assignment_return</span>
            Retours gratuits sous 30 jours
          </a>
        </li>
      </ul>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
const props = defineProps<{ subtotal: number; tva: number; total: number; isEmpty: boolean }>()
const promoCode = ref('')
const paymentMethod = ref<'card' | 'paypal'>('card')
const formatPrice = (p: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(p)
</script>