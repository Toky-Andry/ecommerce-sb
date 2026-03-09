<template>
  <div class="flex-1 flex flex-col gap-4">
    <div>
      <h1 class="text-2xl font-black tracking-tight">Mes Commandes</h1>
      <p class="text-xs text-[#646887] mt-0.5">Gérez, suivez et consultez l'historique de vos achats.</p>
    </div>

    <!-- Filters -->
    <div class="flex flex-col sm:flex-row gap-2">
      <div class="relative flex-1">
        <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-base">search</span>
        <input v-model="search" class="w-full pl-9 pr-4 py-2 bg-white border border-[#dcdde5] rounded-lg text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" placeholder="Rechercher par numéro..." />
      </div>
      <div class="flex gap-2">
        <button class="flex items-center gap-1 px-3 py-2 bg-white border border-[#dcdde5] rounded-lg text-xs font-medium hover:border-primary transition-colors">
          Toutes <span class="material-symbols-outlined text-sm">expand_more</span>
        </button>
        <button class="flex items-center gap-1 px-3 py-2 bg-white border border-[#dcdde5] rounded-lg text-xs font-medium hover:border-primary transition-colors">
          6 derniers mois <span class="material-symbols-outlined text-sm">expand_more</span>
        </button>
      </div>
    </div>

    <!-- Orders List -->
    <div class="flex flex-col gap-3">
      <div v-for="order in filteredOrders" :key="order.id"
        class="bg-white p-4 rounded-xl border border-[#dcdde5] shadow-sm hover:shadow-md transition-shadow group">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              :class="order.statusKey === 'delivered' ? 'bg-green-50 text-green-600' : order.statusKey === 'progress' ? 'bg-blue-50 text-primary' : 'bg-slate-100 text-slate-400'">
              <span class="material-symbols-outlined text-base">{{ order.icon }}</span>
            </div>
            <div>
              <p class="text-[10px] text-[#646887] font-bold uppercase tracking-wider">{{ order.id }}</p>
              <p class="text-sm font-semibold">{{ order.date }}</p>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-5 md:gap-8">
            <div>
              <p class="text-[10px] text-[#646887] font-bold uppercase tracking-wider mb-0.5">Statut</p>
              <div class="flex items-center gap-1.5 text-xs font-semibold" :class="order.statusColor">
                <span class="w-1.5 h-1.5 rounded-full" :class="[order.dotColor, order.statusKey === 'progress' ? 'animate-pulse' : '']"></span>
                {{ order.status }}
              </div>
            </div>
            <div>
              <p class="text-[10px] text-[#646887] font-bold uppercase tracking-wider mb-0.5">Total</p>
              <p class="text-sm font-bold">{{ order.total }}</p>
            </div>
            <button class="px-4 py-1.5 rounded-lg border border-primary/20 text-primary text-xs font-bold hover:bg-primary hover:text-white transition-all">
              Voir Détails
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div class="flex items-center justify-between pt-3 border-t border-[#dcdde5]">
      <button class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#646887] hover:bg-slate-100 disabled:opacity-40" disabled>
        <span class="material-symbols-outlined text-sm">arrow_back</span> Précédent
      </button>
      <div class="flex items-center gap-1">
        <button v-for="p in 3" :key="p" class="w-8 h-8 rounded-lg text-xs font-bold transition-all"
          :class="p === 1 ? 'bg-primary text-white' : 'hover:bg-slate-100 text-[#646887]'">{{ p }}</button>
      </div>
      <button class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#646887] hover:bg-slate-100">
        Suivant <span class="material-symbols-outlined text-sm">arrow_forward</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const search = ref('')
const orders = [
  { id: '#LM-98234', date: '12 Oct 2023', status: 'Livré',    statusKey: 'delivered', total: '1 240,00 €', icon: 'shopping_bag',   statusColor: 'text-green-600', dotColor: 'bg-green-500' },
  { id: '#LM-98551', date: '02 Nov 2023', status: 'En cours', statusKey: 'progress',  total: '450,00 €',   icon: 'local_shipping', statusColor: 'text-primary',   dotColor: 'bg-primary' },
  { id: '#LM-97102', date: '15 Août 2023',status: 'Annulé',   statusKey: 'cancelled', total: '89,00 €',    icon: 'cancel',         statusColor: 'text-slate-400', dotColor: 'bg-slate-400' },
]
const filteredOrders = computed(() => orders.filter(o => o.id.toLowerCase().includes(search.value.toLowerCase())))
</script>