<template>
  <div class="relative flex min-h-screen flex-col bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 antialiased">
    <Navbar />
    <main class="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
      <OrderSuccess />
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="lg:col-span-2 space-y-4">
          <OrderItems :items="orderItems" />
          <OrderDelivery />
        </div>
        <OrderSummary :subtotal="subtotal" :tva="tva" :total="total" />
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Navbar from '../components/layout/Navbar.vue'
import Footer from '../components/layout/Footer.vue'
import OrderSuccess  from '../components/order/OrderSuccess.vue'
import OrderItems    from '../components/order/OrderItems.vue'
import OrderDelivery from '../components/order/OrderDelivery.vue'
import OrderSummary  from '../components/order/OrderSummary.vue'
import type { OrderItem } from '../types/order'

const orderItems: OrderItem[] = [
  { id: 1, name: 'Sac à Main Signature', description: 'Cuir de Veau | Noir Classique',           price: 1250, qty: 1, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80' },
  { id: 2, name: 'Escarpins Midnight',    description: 'Satin & Cristaux | Beige Champagne | T38', price: 890,  qty: 1, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80' },
  { id: 3, name: 'Lunettes Aviateur Or',  description: 'Or 24k | Verres Dégradés Noir',            price: 450,  qty: 1, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80' },
]

const subtotal = computed(() => orderItems.reduce((sum, i) => sum + i.price * i.qty, 0))
const tva      = computed(() => Math.round(subtotal.value * 0.2))
const total    = computed(() => subtotal.value + tva.value)
</script>