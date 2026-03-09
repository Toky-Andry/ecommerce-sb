<template>
  <div class="min-h-screen flex flex-col bg-background-light font-display text-[#111217]">
    <Navbar />

    <main class="flex-1 flex flex-col md:flex-row max-w-6xl mx-auto w-full px-4 py-5 gap-5">
      <AccountSidebar :activeSection="activeSection" @update:activeSection="activeSection = $event" />

      <div class="flex-1 flex flex-col gap-4">
        <div>
          <h1 class="text-2xl font-black text-[#111217] tracking-tight">Tableau de Bord</h1>
          <p class="text-xs text-[#646887] mt-0.5">Bienvenue, Jean-Pierre. Gérez vos informations et suivez vos dernières acquisitions.</p>
        </div>

        <AccountInfo />
        <AccountOrders />
        <AccountAddresses />
        <AccountUpsell />
      </div>
    </main>

    <!-- Footer -->
    <footer class="mt-4 bg-white border-t border-[#dcdde5] py-7">
      <div class="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-5">
        <div class="flex flex-col gap-2">
          <span class="text-base font-black text-primary uppercase">LuxeMarket</span>
          <p class="text-xs text-[#646887] leading-relaxed">L'excellence et le raffinement au service de votre style depuis 1994.</p>
        </div>
        <div>
          <h4 class="font-bold text-xs mb-2">Service Client</h4>
          <ul class="text-xs text-[#646887] flex flex-col gap-1.5">
            <li><a href="#" class="hover:text-primary">Livraison & Retours</a></li>
            <li><a href="#" class="hover:text-primary">Suivi de Commande</a></li>
            <li><a href="#" class="hover:text-primary">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold text-xs mb-2">La Maison</h4>
          <ul class="text-xs text-[#646887] flex flex-col gap-1.5">
            <li><a href="#" class="hover:text-primary">À propos</a></li>
            <li><a href="#" class="hover:text-primary">Carrières</a></li>
            <li><a href="#" class="hover:text-primary">Engagement Éthique</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold text-xs mb-2">Newsletter</h4>
          <div class="flex gap-1.5">
            <input class="flex-1 rounded-lg border border-[#dcdde5] text-xs px-2.5 py-1.5 outline-none focus:ring-1 focus:ring-primary" placeholder="Votre email" type="email" />
            <button class="bg-primary text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors">
              <span class="material-symbols-outlined text-sm">send</span>
            </button>
          </div>
        </div>
      </div>
      <div class="max-w-6xl mx-auto px-4 mt-5 pt-4 border-t border-[#dcdde5] flex flex-col md:flex-row justify-between items-center gap-2">
        <p class="text-[10px] text-[#646887]">© 2024 LuxeMarket International. Tous droits réservés.</p>
        <div class="flex gap-4 text-[10px] text-[#646887]">
          <a href="#" class="hover:text-primary">CGV</a>
          <a href="#" class="hover:text-primary">Confidentialité</a>
          <a href="#" class="hover:text-primary">Mentions légales</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Navbar from '../components/layout/Navbar.vue'
import AccountSidebar from '../components/account/AccountSidebar.vue'
import AccountInfo from '../components/account/AccountInfo.vue'
import AccountOrders from '../components/account/AccountOrders.vue'
import AccountAddresses from '../components/account/AccountAddresses.vue'
import AccountUpsell from '../components/account/AccountUpsell.vue'

const activeSection = ref('profil')
</script>