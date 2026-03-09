<template>
  <header class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#f0f1f4] px-4 md:px-10 py-3">
    <div class="max-w-[1440px] mx-auto flex items-center justify-between gap-4">

      <!-- Logo + Nav -->
      <div class="flex items-center gap-8">
        <RouterLink to="/" class="flex items-center gap-2">
          <span class="material-symbols-outlined text-primary text-3xl">diamond</span>
          <h1 class="text-[#111217] text-xl font-bold tracking-tight">LuxeMarket</h1>
        </RouterLink>

        <nav class="hidden lg:flex items-center gap-6">
          <RouterLink to="/products" class="text-sm font-medium hover:text-primary transition-colors">Nouveautés</RouterLink>
          <RouterLink to="/products" class="text-sm font-medium hover:text-primary transition-colors">Femmes</RouterLink>
          <RouterLink to="/products" class="text-sm font-medium hover:text-primary transition-colors">Hommes</RouterLink>
          <RouterLink to="/products" class="text-sm font-medium hover:text-primary transition-colors">Accessoires</RouterLink>
          <RouterLink to="/products" class="text-sm font-medium text-primary underline underline-offset-4">Collections</RouterLink>
        </nav>
      </div>

      <!-- Search + Actions -->
      <div class="flex items-center gap-4 flex-1 max-w-md justify-end">
        <div class="relative w-full max-w-[240px] hidden md:block">
          <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#646887] text-sm">search</span>
          <input
            v-model="searchQuery"
            class="w-full bg-[#f0f1f4] border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
            placeholder="Rechercher..."
            type="text"
          />
        </div>

        <div class="flex items-center gap-2">
          <RouterLink to="/login" class="p-2 hover:bg-[#f0f1f4] rounded-lg transition-colors">
            <span class="material-symbols-outlined">person</span>
          </RouterLink>
          <RouterLink to="/cart" class="p-2 hover:bg-[#f0f1f4] rounded-lg transition-colors relative">
            <span class="material-symbols-outlined">shopping_bag</span>
            <span class="absolute top-1 right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">2</span>
          </RouterLink>
          <!-- Mobile menu -->
          <button class="lg:hidden p-2 hover:bg-[#f0f1f4] rounded-lg">
            <span class="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>

    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const searchQuery = ref('')
</script>