<template>
  <div class="mt-8 border-t border-[#f0f1f4] pt-5">
    <div v-for="accordion in accordions" :key="accordion.title" class="border-b border-[#f0f1f4]">
      <button class="w-full flex justify-between items-center text-left py-2.5" @click="accordion.open = !accordion.open">
        <span class="text-sm font-bold">{{ accordion.title }}</span>
        <span class="material-symbols-outlined transition-transform text-sm" :class="accordion.open ? 'rotate-45' : ''">add</span>
      </button>
      <div v-if="accordion.open" class="text-[#646887] text-xs pb-3 leading-loose">
        <p class="mb-2">{{ accordion.content }}</p>
        <ul v-if="accordion.items?.length" class="list-disc pl-5 flex flex-col gap-0.5">
          <li v-for="item in accordion.items" :key="item">{{ item }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const accordions = reactive([
  {
    title: 'Description & Détails', open: true,
    content: "Cette pièce d'exception a été conçue dans nos ateliers parisiens. La soie utilisée provient de fournisseurs certifiés garantissant une éthique de production et une qualité supérieure.",
    items: ['100% Soie de mûrier haut de gamme', 'Doublure intégrale en satin de soie', 'Fermeture éclair invisible au dos', 'Poignets boutonnés avec boutons en nacre véritable', 'Nettoyage à sec uniquement']
  },
  { title: 'Livraison & Retours',  open: false, content: 'Livraison express gratuite sous 48-72h. Retours gratuits sous 30 jours.', items: [] },
  { title: 'Avis Clients (124)',   open: false, content: 'Note moyenne : 4.8/5 basée sur 124 avis vérifiés.',                       items: [] },
])
</script>