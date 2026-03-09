<template>
  <div class="lg:col-span-5">
    <div class="sticky top-16 flex flex-col gap-3">

      <!-- Titre & prix -->
      <div>
        <span class="text-[10px] font-bold uppercase tracking-widest text-primary mb-0.5 block">Collection Printemps 2024</span>
        <h1 class="text-lg font-black text-[#111217] leading-tight mb-1.5 tracking-tight">Robe en Soie de Luxe</h1>
        <div class="flex items-center gap-1 text-[#111217] mb-2">
          <span v-for="i in 4" :key="i" class="material-symbols-outlined text-sm" style="font-variation-settings:'FILL' 1">star</span>
          <span class="material-symbols-outlined text-sm">star_half</span>
          <span class="ml-1.5 text-xs font-medium text-[#646887]">4.8 (124 avis)</span>
        </div>
        <p class="text-xl font-bold text-primary">1.250 €</p>
      </div>

      <!-- Description -->
      <div class="border-t border-b border-[#f0f1f4] py-3">
        <p class="text-xs text-[#646887] leading-relaxed">
          Confectionnée dans la soie la plus fine, cette robe incarne l'élégance intemporelle. Sa coupe fluide et ses détails méticuleux en font la pièce maîtresse de votre garde-robe saisonnière.
        </p>
      </div>

      <!-- Couleurs -->
      <div class="flex flex-col gap-2">
        <span class="text-xs font-bold text-[#111217]">Couleur : <span class="text-[#646887] font-normal">{{ selectedColorName }}</span></span>
        <div class="flex gap-2">
          <button v-for="color in colors" :key="color.value"
            class="w-6 h-6 rounded-full transition-all"
            :class="selectedColor === color.value ? 'ring-2 ring-offset-2 ring-primary' : 'hover:ring-2 hover:ring-offset-2 hover:ring-primary/40'"
            :style="{ backgroundColor: color.value }"
            @click="selectedColor = color.value; selectedColorName = color.name"
          ></button>
        </div>
      </div>

      <!-- Tailles -->
      <div class="flex flex-col gap-2">
        <div class="flex justify-between items-center">
          <span class="text-xs font-bold text-[#111217]">Choisir la taille</span>
          <button class="text-[10px] font-semibold text-primary underline">Guide des tailles</button>
        </div>
        <div class="grid grid-cols-5 gap-1.5">
          <button v-for="size in sizes" :key="size.value"
            class="h-8 rounded-lg text-xs font-semibold transition-all"
            :class="size.available
              ? selectedSize === size.value ? 'border-2 border-primary text-primary font-bold' : 'border border-[#f0f1f4] hover:border-primary'
              : 'border border-[#f0f1f4] text-gray-300 cursor-not-allowed'"
            :disabled="!size.available"
            @click="size.available && (selectedSize = size.value)"
          >{{ size.value }}</button>
        </div>
      </div>

      <!-- Quantité + boutons -->
      <div class="flex flex-col gap-2">
        <div class="flex gap-2">
          <div class="flex items-center border border-[#f0f1f4] rounded-lg px-1.5 h-9">
            <button class="w-7 h-full flex items-center justify-center text-base" @click="qty > 1 && qty--">-</button>
            <span class="w-7 text-center text-xs font-bold">{{ qty }}</span>
            <button class="w-7 h-full flex items-center justify-center text-base" @click="qty++">+</button>
          </div>
          <RouterLink to="/cart" class="flex-1">
            <button class="w-full bg-primary text-white rounded-lg h-9 font-bold tracking-wide hover:brightness-110 transition-all flex items-center justify-center gap-1.5 text-xs">
              <span class="material-symbols-outlined text-sm">shopping_bag</span>
              Ajouter au panier
            </button>
          </RouterLink>
        </div>
        <button class="w-full border border-[#f0f1f4] rounded-lg h-9 text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#f0f1f4] transition-all">
          <span class="material-symbols-outlined text-sm">favorite</span>
          Ajouter aux favoris
        </button>
      </div>

      <!-- Réassurance -->
      <div class="bg-background-light rounded-xl p-3 flex flex-col gap-2 border border-[#f0f1f4]">
        <div v-for="r in reassurance" :key="r.icon" class="flex items-start gap-2">
          <span class="material-symbols-outlined text-primary text-sm">{{ r.icon }}</span>
          <div>
            <p class="text-[11px] font-bold">{{ r.title }}</p>
            <p class="text-[11px] text-[#646887]">{{ r.desc }}</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const selectedColor     = ref('#111217')
const selectedColorName = ref('Bleu Nuit')
const selectedSize      = ref('36')
const qty               = ref(1)

const colors = [
  { value: '#111217', name: 'Bleu Nuit'    },
  { value: '#dcdde5', name: 'Blanc Ivoire' },
  { value: '#bfa181', name: 'Camel'        },
]

const sizes = [
  { value: '34', available: true  },
  { value: '36', available: true  },
  { value: '38', available: true  },
  { value: '40', available: true  },
  { value: '42', available: false },
]

const reassurance = [
  { icon: 'local_shipping', title: 'Livraison Express Gratuite', desc: 'Livraison estimée : 48h - 72h'                         },
  { icon: 'sync',           title: 'Retours Gratuits',           desc: 'Sous 30 jours pour tout échange ou remboursement'      },
  { icon: 'verified_user',  title: 'Paiement 100% Sécurisé',    desc: 'Visa, Mastercard, American Express, PayPal'            },
]
</script>