<template>
  <div class="flex-1 flex flex-col gap-4">
    <div>
      <h1 class="text-2xl font-black tracking-tight">Paramètres</h1>
      <p class="text-xs text-[#646887] mt-0.5">Gérez votre sécurité, notifications et préférences.</p>
    </div>

    <!-- Profile -->
    <section class="bg-white rounded-xl border border-[#dcdde5] p-4 shadow-sm flex flex-col sm:flex-row items-center gap-4">
      <div class="relative flex-shrink-0">
        <div class="w-14 h-14 rounded-full bg-cover bg-center border-4 border-white shadow"
          style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCJNNVkiDCxxOUQDgwqVE-6aMBLYLbQv6i5N5y7bC5SajqSjHPzt8UJUqbZ8a_qk0pSP5tUIdLx_81_XKpaC73Hr_zNmKwEg5zKk7Ny4RjlU134GiYBE5dwdSyYLWDquCuhi83zT8kigDC8dkW1Isx33WsOMD8klnMVAikaxn2YF7zGbgSw5SO44n2qOwxKgDMQejtMth3lsOqg83IZ4ISWebh-6YPXVM5SojWRxxP5CAtFdXD_3R-JBvllLuScm5AWUfYEX6xKHIc')">
        </div>
        <button class="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-primary text-white rounded-full flex items-center justify-center border-2 border-white">
          <span class="material-symbols-outlined text-xs">edit</span>
        </button>
      </div>
      <div>
        <h3 class="text-sm font-bold">Jean-Pierre Dupont</h3>
        <p class="text-xs text-[#646887]">Membre depuis Janvier 2023</p>
        <span class="inline-block mt-1 px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-wider rounded">Compte Vérifié</span>
      </div>
    </section>

    <!-- Password -->
    <section class="bg-white rounded-xl border border-[#dcdde5] shadow-sm overflow-hidden">
      <div class="px-4 py-3 border-b border-[#dcdde5] bg-gray-50/50">
        <h3 class="text-sm font-bold flex items-center gap-2">
          <span class="material-symbols-outlined text-primary text-base">security</span>
          Mot de passe & Sécurité
        </h3>
      </div>
      <div class="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label class="text-xs font-semibold text-[#646887] block mb-1">Adresse E-mail</label>
          <input class="w-full bg-slate-50 border border-[#dcdde5] rounded-lg px-3 py-2 text-xs text-slate-400 cursor-not-allowed" disabled value="jp.dupont@luxe-mail.fr" />
        </div>
        <div>
          <label class="text-xs font-semibold text-[#646887] block mb-1">Mot de passe actuel</label>
          <div class="relative">
            <input :type="showPwd ? 'text' : 'password'" class="w-full bg-white border border-[#dcdde5] rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-primary/20 outline-none" placeholder="••••••••" />
            <button class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" @click="showPwd = !showPwd">
              <span class="material-symbols-outlined text-sm">{{ showPwd ? 'visibility_off' : 'visibility' }}</span>
            </button>
          </div>
        </div>
        <div>
          <label class="text-xs font-semibold text-[#646887] block mb-1">Nouveau mot de passe</label>
          <input type="password" class="w-full bg-white border border-[#dcdde5] rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-primary/20 outline-none" />
        </div>
        <div>
          <label class="text-xs font-semibold text-[#646887] block mb-1">Confirmer</label>
          <input type="password" class="w-full bg-white border border-[#dcdde5] rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-primary/20 outline-none" />
        </div>
      </div>
      <div class="px-4 py-3 border-t border-[#dcdde5] bg-gray-50/50 flex items-center justify-between">
        <div class="flex items-center gap-1.5">
          <div class="h-1 w-8 bg-primary rounded-full"></div>
          <div class="h-1 w-8 bg-primary rounded-full"></div>
          <div class="h-1 w-8 bg-slate-200 rounded-full"></div>
          <span class="text-[10px] font-bold text-slate-400 uppercase ml-1">Force moyenne</span>
        </div>
        <button class="px-4 py-1.5 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary/90 transition-all">Mettre à jour</button>
      </div>
    </section>

    <!-- Notifications -->
    <section class="bg-white rounded-xl border border-[#dcdde5] shadow-sm overflow-hidden">
      <div class="px-4 py-3 border-b border-[#dcdde5] bg-gray-50/50 flex items-center justify-between">
        <h3 class="text-sm font-bold flex items-center gap-2">
          <span class="material-symbols-outlined text-primary text-base">notifications_active</span>
          Notifications
        </h3>
        <label class="relative inline-flex items-center cursor-pointer">
          <input v-model="emailEnabled" type="checkbox" class="sr-only peer" />
          <div class="w-9 h-5 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
        </label>
      </div>
      <div class="p-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
        <div v-for="notif in notifications" :key="notif.label" class="flex items-center justify-between">
          <span class="text-xs font-medium">{{ notif.label }}</span>
          <input v-model="notif.enabled" type="checkbox" class="rounded border-[#dcdde5] text-primary focus:ring-primary w-3.5 h-3.5" />
        </div>
      </div>
      <div class="px-4 py-3 border-t border-[#dcdde5] bg-gray-50/50 flex justify-end">
        <button class="text-primary text-xs font-bold hover:underline">Enregistrer</button>
      </div>
    </section>

    <!-- Danger Zone -->
    <section class="bg-red-50/50 border border-red-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <div>
        <h4 class="text-sm font-bold text-red-700 flex items-center gap-1.5">
          <span class="material-symbols-outlined text-sm">warning</span> Zone Danger
        </h4>
        <p class="text-xs text-red-600/80 mt-0.5">La suppression de votre compte est définitive et irréversible.</p>
      </div>
      <button class="px-4 py-2 bg-red-600 text-white rounded-lg text-xs font-bold hover:bg-red-700 transition-all whitespace-nowrap">
        Supprimer mon compte
      </button>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

const showPwd = ref(false)
const emailEnabled = ref(true)
const notifications = reactive([
  { label: 'Mises à jour de commandes', enabled: true },
  { label: 'Nouvelles promotions',      enabled: false },
  { label: 'Alertes Flash Deals (SMS)', enabled: true },
  { label: 'Newsletter & Sélections',   enabled: true },
])
</script>