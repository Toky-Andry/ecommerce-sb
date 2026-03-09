<template>
  <section class="bg-slate-100 dark:bg-slate-900/50 py-12 border-y border-slate-200 dark:border-slate-800">
    <div class="max-w-3xl mx-auto px-4 text-center">
      <span class="material-symbols-outlined text-primary text-4xl mb-4 block">mail_lock</span>
      <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-3">Rejoignez l'univers LuxeMarket</h2>
      <p class="text-sm text-slate-600 dark:text-slate-400 mb-7 max-w-md mx-auto">
        Inscrivez-vous pour recevoir les dernières collections, des invitations exclusives et -20% sur votre premier achat.
      </p>
      <div class="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
        <input
          v-model="email"
          class="flex-1 px-5 py-3 rounded-lg bg-white dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary shadow-sm text-slate-900 dark:text-white outline-none text-sm"
          placeholder="Votre adresse e-mail"
          type="email"
        />
        <button
          class="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-bold transition-all whitespace-nowrap shadow-lg shadow-primary/20 text-sm"
          @click="subscribe"
        >
          S'inscrire
        </button>
      </div>
      <p class="mt-3 text-xs text-slate-500">En vous inscrivant, vous acceptez notre politique de confidentialité.</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const email = ref('')

const subscribe = () => {
  if (email.value) {
    alert(`Merci ! Vous êtes inscrit avec ${email.value}`)
    email.value = ''
  }
}
</script>