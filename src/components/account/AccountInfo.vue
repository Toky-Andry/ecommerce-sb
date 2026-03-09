<template>
  <section class="bg-white rounded-xl shadow-sm border border-[#dcdde5] overflow-hidden">
    <div class="px-4 py-3 border-b border-[#dcdde5] flex items-center justify-between bg-gray-50/50">
      <h2 class="text-sm font-bold flex items-center gap-2">
        <span class="material-symbols-outlined text-primary text-base">badge</span>
        Informations Personnelles
      </h2>
      <button class="flex items-center gap-1 text-xs font-bold text-primary hover:underline">
        <span class="material-symbols-outlined text-sm">edit</span>
        Modifier
      </button>
    </div>
    <div class="p-4 grid grid-cols-2 gap-x-6 gap-y-3">
      <div v-for="field in fields" :key="field.label">
        <p class="text-[10px] font-bold uppercase tracking-widest text-[#646887] mb-0.5">{{ field.label }}</p>
        <p class="text-sm font-semibold text-[#111217]">{{ field.value }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const fields = [
  { label: 'Prénom et Nom',       value: 'Jean-Pierre Dupont' },
  { label: 'Adresse E-Mail',      value: 'jp.dupont@luxe-mail.fr' },
  { label: 'Numéro de Téléphone', value: '+33 6 12 34 56 78' },
  { label: 'Langue Préférée',     value: 'Français (FR)' },
]
</script>