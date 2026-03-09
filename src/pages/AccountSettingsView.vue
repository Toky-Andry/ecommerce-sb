<template>
  <div class="min-h-screen flex flex-col bg-background-light font-display text-[#111217]">
    <Navbar />
    <main class="flex-1 flex flex-col md:flex-row max-w-6xl mx-auto w-full px-4 py-5 gap-5">
      <AccountSidebar activeSection="adresses" @update:activeSection="navigate" />
      <AccountAddresses />
    </main>
    <AccountFooter />
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import Navbar from '../components/layout/Navbar.vue'
import AccountSidebar from '../components/account/AccountSidebar.vue'
import AccountAddresses from '../components/account/AccountAddresses.vue'
import AccountFooter from '../components/account/AccountFooter.vue'

const router = useRouter()
const navigate = (key: string) => {
  const routes: Record<string, string> = {
    profil: '/account', commandes: '/account/orders',
    envies: '/account/wishlist', adresses: '/account/addresses', parametres: '/account/settings'
  }
  if (routes[key]) router.push(routes[key])
}
</script>