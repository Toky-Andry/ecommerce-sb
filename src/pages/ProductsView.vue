<template>
  <div class="bg-background-light dark:bg-background-dark text-[#111217] font-display min-h-screen">
    <Navbar />

    <main class="max-w-5xl mx-auto px-4 md:px-6 py-6">


      <!-- Breadcrumbs & Header -->
      <div class="mb-8">
        <nav class="flex items-center gap-2 text-sm text-[#646887] mb-4">
          <RouterLink to="/" class="hover:text-primary">Accueil</RouterLink>
          <span class="material-symbols-outlined text-xs">chevron_right</span>
          <a href="#" class="hover:text-primary">Collections</a>
          <span class="material-symbols-outlined text-xs">chevron_right</span>
          <span class="text-[#111217] font-medium">Tous les produits</span>
        </nav>
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 class="text-2xl font-black tracking-tight mb-2">Collections de Luxe</h2>
            <p class="text-[#646887]">Découvrez notre sélection exclusive de pièces haut de gamme pour cette saison.</p>
          </div>
          <div class="text-sm font-medium text-[#646887]">
            Affichage de <span class="text-[#111217]">24 sur 156</span> produits
          </div>
        </div>
      </div>

      <!-- Layout Grid -->
      <div class="flex flex-col lg:flex-row gap-10">
        <ProductsFilter />
        <ProductsGrid />
      </div>

    </main>

    <!-- Footer simplifié -->
    <footer class="bg-white border-t border-[#f0f1f4] mt-20 py-12 px-4 md:px-10">
      <div class="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div class="flex items-center gap-2">
          <span class="material-symbols-outlined text-primary text-2xl">diamond</span>
          <span class="font-bold text-lg">LuxeMarket</span>
        </div>
        <div class="flex gap-8 text-sm text-[#646887]">
          <a href="#" class="hover:text-primary">Conditions Générales</a>
          <a href="#" class="hover:text-primary">Politique de Confidentialité</a>
          <a href="#" class="hover:text-primary">Livraison & Retours</a>
          <a href="#" class="hover:text-primary">Contact</a>
        </div>
        <div class="flex gap-4">
          <a href="#" class="w-8 h-8 flex items-center justify-center rounded-full bg-[#f0f1f4] hover:bg-primary hover:text-white transition-all">
            <span class="material-symbols-outlined text-lg">share</span>
          </a>
          <a href="#" class="w-8 h-8 flex items-center justify-center rounded-full bg-[#f0f1f4] hover:bg-primary hover:text-white transition-all">
            <span class="material-symbols-outlined text-lg">mail</span>
          </a>
        </div>
      </div>
      <div class="max-w-[1440px] mx-auto text-center mt-8 text-xs text-[#646887]">
        © 2024 LuxeMarket. Tous droits réservés. L'élégance redéfinie.
      </div>
    </footer>

  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import Navbar from '../components/layout/Navbar.vue'
import ProductsFilter from '../components/products/ProductsFilter.vue'
import ProductsGrid from '../components/products/ProductsGrid.vue'
</script>