<template>
  <aside class="w-full md:w-56 flex flex-col gap-4 flex-shrink-0">

    <!-- Profile Card -->
    <div class="bg-white rounded-xl shadow-sm border border-[#dcdde5] overflow-hidden">
      <div class="p-4 border-b border-[#dcdde5] flex flex-col items-center gap-1.5">
        <div
          class="w-16 h-16 rounded-full bg-cover bg-center mb-1 border-2 border-primary/10 shadow"
          style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCJNNVkiDCxxOUQDgwqVE-6aMBLYLbQv6i5N5y7bC5SajqSjHPzt8UJUqbZ8a_qk0pSP5tUIdLx_81_XKpaC73Hr_zNmKwEg5zKk7Ny4RjlU134GiYBE5dwdSyYLWDquCuhi83zT8kigDC8dkW1Isx33WsOMD8klnMVAikaxn2YF7zGbgSw5SO44n2qOwxKgDMQejtMth3lsOqg83IZ4ISWebh-6YPXVM5SojWRxxP5CAtFdXD_3R-JBvllLuScm5AWUfYEX6xKHIc')"
        ></div>
        <h2 class="text-sm font-bold text-[#111217]">Jean-Pierre Dupont</h2>
        <span class="text-[10px] font-black text-primary uppercase tracking-widest bg-primary/5 px-2.5 py-0.5 rounded-full">Membre Élite</span>
      </div>

      <nav class="p-1.5">
        <ul class="flex flex-col gap-0.5">
          <li v-for="item in navItems" :key="item.key">
            <button
              class="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all"
              :class="activeSection === item.key
                ? 'bg-primary/10 border-l-2 border-primary text-primary pl-2.5'
                : 'text-[#646887] hover:bg-gray-50 hover:text-primary'"
              @click="navigate(item.key)"
            >
              <span class="material-symbols-outlined text-base">{{ item.icon }}</span>
              {{ item.label }}
            </button>
          </li>
          <li class="mt-2 pt-2 border-t border-[#dcdde5]">
            <button
              class="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-red-500 hover:bg-red-50 transition-all"
              @click="router.push('/login')"
            >
              <span class="material-symbols-outlined text-base">logout</span>
              Déconnexion
            </button>
          </li>
        </ul>
      </nav>
    </div>

    <!-- Concierge Card -->
    <div class="bg-primary p-4 rounded-xl text-white shadow relative overflow-hidden group">
      <div class="absolute -right-3 -bottom-3 opacity-10 group-hover:scale-110 transition-transform">
        <span class="material-symbols-outlined" style="font-size:80px">workspace_premium</span>
      </div>
      <h3 class="text-sm font-bold mb-1">Service Concierge</h3>
      <p class="text-xs text-white/80 mb-3 leading-relaxed">Besoin d'aide personnalisée ? Nos experts sont à votre disposition 24/7.</p>
      <button class="w-full bg-white text-primary font-bold py-1.5 rounded-lg text-xs hover:bg-white/90 transition-all">
        Contacter un expert
      </button>
    </div>

  </aside>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

defineProps<{ activeSection: string }>()

const router = useRouter()

const navItems = [
  { key: 'profil',     label: 'Profil',        icon: 'person' },
  { key: 'commandes',  label: 'Commandes',      icon: 'shopping_cart' },
  { key: 'envies',     label: "Liste d'envies", icon: 'favorite' },
  { key: 'adresses',   label: 'Adresses',       icon: 'location_on' },
  { key: 'parametres', label: 'Paramètres',     icon: 'settings' },
]

const routes: Record<string, string> = {
  profil:     '/account',
  commandes:  '/account/orders',
  envies:     '/account/wishlist',
  adresses:   '/account/addresses',
  parametres: '/account/settings',
}

const navigate = (key: string) => {
  if (routes[key]) router.push(routes[key])
}
</script>