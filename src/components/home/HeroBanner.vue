<template>
  <section class="relative h-[480px] w-full overflow-hidden">
    <div
      class="absolute inset-0 bg-cover bg-center"
      style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDmEz_rdyBoVxRI2XJUB-m-JT2HCp6Acf7-ItBLfk9uLmhdqimUiJnH-fkSgnowMYnJGJo6o1OXsA07irBgJT4YagfwFUQDr53APeXSXfcgsIfM6EKs8oJ9uzWHzbILK7ukkkQmo3gwvtCnG_8u43uDkCKqw7P4O76EWv5Nc12ppjhLfUkDqKWK8Il964sbVf2EEcFPQGMGnGVVEcaKkh3GPj-m10nLOgkhT45G8yTd886kDUZLxeSOLlzbA5LxWkxxgEnj-DhH3-0');"
    >
      <div class="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
    </div>
    <div class="relative max-w-5xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center text-white">
      <span class="text-primary font-semibold tracking-widest uppercase text-xs mb-3">Nouveauté</span>
      <h1 class="text-4xl md:text-5xl font-extrabold leading-tight mb-4 max-w-xl">
        Collection <br />Automne 2024
      </h1>
      <p class="text-base text-slate-200 max-w-md mb-7 leading-relaxed">
        Découvrez une sélection exclusive de pièces intemporelles, redéfinissant l'élégance pour la nouvelle saison.
      </p>
      <div class="flex gap-3">
        <RouterLink to="/products">
          <button class="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-bold transition-all transform hover:scale-[1.02] active:scale-95 text-sm">
            Découvrir maintenant
          </button>
        </RouterLink>
        <button class="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg font-bold transition-all text-sm">
          Voir le Lookbook
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>