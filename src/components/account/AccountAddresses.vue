<template>
  <div class="flex-1 flex flex-col gap-4">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-black tracking-tight">Mes Adresses</h1>
        <p class="text-xs text-[#646887] mt-0.5">Gérez vos adresses de livraison et de facturation.</p>
      </div>
      <button class="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary/90 transition-all">
        <span class="material-symbols-outlined text-sm">add</span> Ajouter
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div v-for="addr in addresses" :key="addr.id"
        class="bg-white border rounded-xl p-4 flex flex-col gap-3 hover:shadow-md transition-shadow"
        :class="addr.isDefault ? 'border-primary' : 'border-[#dcdde5]'">
        <div class="flex items-start justify-between">
          <span class="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full"
            :class="addr.isDefault ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-500'">
            {{ addr.type }}
          </span>
          <div class="flex gap-1.5">
            <button class="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
              <span class="material-symbols-outlined text-sm">edit</span>
            </button>
            <button class="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-red-100 hover:text-red-500 transition-all">
              <span class="material-symbols-outlined text-sm">delete</span>
            </button>
          </div>
        </div>
        <div>
          <p class="text-sm font-bold">{{ addr.name }}</p>
          <p class="text-xs text-[#646887] mt-1 leading-relaxed" v-html="addr.lines"></p>
        </div>
        <div class="flex flex-col gap-1">
          <p v-if="addr.phone" class="text-xs text-[#646887] flex items-center gap-1.5">
            <span class="material-symbols-outlined text-xs">phone</span>{{ addr.phone }}
          </p>
        </div>
      </div>

      <!-- Add card -->
      <div class="bg-white border-2 border-dashed border-[#dcdde5] rounded-xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-primary hover:bg-primary/5 transition-all min-h-[160px]">
        <div class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-[#646887]">
          <span class="material-symbols-outlined">add</span>
        </div>
        <p class="text-xs font-bold text-[#646887]">Ajouter une adresse</p>
        <p class="text-[10px] text-slate-400">Nouvelle adresse de livraison</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const addresses = ref([
  { id: 1, isDefault: true,  type: 'Livraison par défaut',   name: 'Jean-Pierre Dupont', lines: '45 Avenue des Champs-Élysées<br/>75008 Paris, France',     phone: '+33 6 12 34 56 78' },
  { id: 2, isDefault: false, type: 'Facturation par défaut', name: 'Jean-Pierre Dupont', lines: '456 Commerce St, Floor 12<br/>New York, NY 10001, USA',      phone: '+1 (555) 987-6543' },
  { id: 3, isDefault: false, type: 'Bureau',                 name: 'JP Dupont (Corp)',   lines: '789 Tech Boulevard, Suite 500<br/>Palo Alto, CA 94301, USA', phone: '+1 (555) 444-2222' },
])
</script>