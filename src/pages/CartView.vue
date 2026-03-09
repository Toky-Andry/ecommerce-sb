<template>
  <div class="relative flex min-h-screen flex-col bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 antialiased">
    <Navbar />
    <main class="mx-auto w-full max-w-6xl flex-1 px-6 py-6">
      <CartBreadcrumb />
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-8">
          <CartItems :items="cartItems" @remove="removeItem" />
        </div>
        <CartSummary :subtotal="subtotal" :tva="tva" :total="total" :is-empty="cartItems.length === 0" />
      </div>
    </main>
    <footer class="border-t border-slate-200 dark:border-slate-800 py-6">
      <div class="mx-auto max-w-6xl px-6 text-center">
        <div class="flex items-center justify-center gap-1.5 mb-3 opacity-30">
          <span class="material-symbols-outlined text-base">diamond</span>
          <span class="text-[11px] font-black uppercase tracking-widest">LuxeMarket</span>
        </div>
        <p class="text-[10px] font-medium text-slate-400 tracking-wider">© 2024 LUXEMARKET INTERNATIONAL. TOUS DROITS RÉSERVÉS.</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Navbar from '../components/layout/Navbar.vue'
import CartBreadcrumb from '../components/cart/CartBreadcrumb.vue'
import CartItems      from '../components/cart/CartItems.vue'
import CartSummary    from '../components/cart/CartSummary.vue'
import type { CartItem } from '../types/cart'

const cartItems = ref<CartItem[]>([
  { id: 1, name: 'Sac à Main Signature', description: 'Cuir de Veau | Noir Classique',           price: 1250, qty: 1, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80' },
  { id: 2, name: 'Escarpins Midnight',    description: 'Satin & Cristaux | Beige Champagne | T38', price: 890,  qty: 1, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80' },
  { id: 3, name: 'Lunettes Aviateur Or',  description: 'Or 24k | Verres Dégradés Noir',            price: 450,  qty: 1, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80' },
])

const removeItem = (id: number) => {
  const index = cartItems.value.findIndex(i => i.id === id)
  if (index !== -1) cartItems.value.splice(index, 1)
}

const subtotal = computed(() => cartItems.value.reduce((sum, i) => sum + i.price * i.qty, 0))
const tva      = computed(() => Math.round(subtotal.value * 0.2))
const total    = computed(() => subtotal.value + tva.value)
</script>
