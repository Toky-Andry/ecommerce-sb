<template>
  <div class="text-center mb-8">
    <div class="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4 animate-bounce-once">
      <span class="material-symbols-outlined text-primary" style="font-size:32px;font-variation-settings:'FILL' 1">check_circle</span>
    </div>
    <h1 class="text-2xl font-extrabold mb-2">Merci pour votre commande !</h1>
    <p class="text-slate-500 dark:text-slate-400 text-sm">Votre paiement a été traité avec succès.</p>
    <div class="mt-3 inline-flex items-center px-3 py-1.5 bg-primary/5 border border-primary/20 rounded-full">
      <span class="text-xs font-semibold text-primary">N° de commande : #LM-98765</span>
    </div>
  </div>
</template>

<style scoped>
@keyframes bounce-once {
  0%, 100% { transform: translateY(0); }
  40% { transform: translateY(-12px); }
  70% { transform: translateY(-5px); }
}
.animate-bounce-once { animation: bounce-once 0.8s ease-out; }
</style>