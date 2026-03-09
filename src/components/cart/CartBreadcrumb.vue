<template>
  <div class="mb-5">
    <nav class="flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-slate-500 mb-3">
      <RouterLink to="/" class="hover:text-primary">Accueil</RouterLink>
      <span class="material-symbols-outlined text-xs">chevron_right</span>
      <span class="text-slate-900 dark:text-white font-bold">Panier</span>
    </nav>
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
      <div>
        <h2 class="text-2xl font-black tracking-tight text-slate-900 dark:text-white mb-1">Votre Panier</h2>
        <p class="text-primary font-medium flex items-center gap-1 text-xs">
          <span class="material-symbols-outlined text-xs">local_shipping</span>
          Livraison offerte pour les commandes de plus de 500€
        </p>
      </div>
      <div class="flex flex-col gap-1 min-w-[220px]">
        <div class="flex justify-between text-[11px] font-bold uppercase tracking-wider">
          <span>Progression</span><span>33%</span>
        </div>
        <div class="h-1 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div class="h-full bg-primary rounded-full w-1/3 transition-all duration-500"></div>
        </div>
        <div class="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
          <span class="text-primary">Panier</span>
          <span>Livraison</span>
          <span>Paiement</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>