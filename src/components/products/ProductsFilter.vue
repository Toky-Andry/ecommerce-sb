<template>
  <aside class="w-full lg:w-64 flex-shrink-0 space-y-8">

    <!-- Catégories -->
    <div>
      <h3 class="text-sm font-bold uppercase tracking-wider mb-4">Catégories</h3>
      <div class="space-y-3">
        <label
          v-for="cat in categories"
          :key="cat.value"
          class="flex items-center gap-3 cursor-pointer group"
        >
          <input
            type="checkbox"
            :checked="cat.checked"
            class="rounded border-[#dcdde5] text-primary focus:ring-primary"
            @change="toggleCategory(cat.value)"
          />
          <span class="text-sm transition-colors" :class="cat.checked ? 'text-[#111217]' : 'text-[#646887] group-hover:text-primary'">
            {{ cat.label }}
          </span>
        </label>
      </div>
    </div>

    <!-- Prix -->
    <div>
      <h3 class="text-sm font-bold uppercase tracking-wider mb-4">Prix</h3>
      <div class="px-2">
        <input
          v-model="maxPrice"
          type="range"
          min="0"
          max="5000"
          class="w-full h-1 bg-[#dcdde5] rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <div class="flex justify-between mt-4">
          <div class="text-xs text-[#646887]">Min: 0 €</div>
          <div class="text-xs text-[#646887]">Max: {{ maxPrice }} €</div>
        </div>
      </div>
    </div>

    <!-- Taille -->
    <div>
      <h3 class="text-sm font-bold uppercase tracking-wider mb-4">Taille</h3>
      <div class="grid grid-cols-4 gap-2">
        <button
          v-for="size in sizes"
          :key="size"
          class="h-10 border rounded text-xs transition-all"
          :class="selectedSize === size
            ? 'border-primary bg-primary/5 text-primary font-bold'
            : 'border-[#dcdde5] hover:border-primary hover:text-primary'"
          @click="selectedSize = size"
        >
          {{ size }}
        </button>
      </div>
    </div>

    <!-- Couleur -->
    <div>
      <h3 class="text-sm font-bold uppercase tracking-wider mb-4">Couleur</h3>
      <div class="flex flex-wrap gap-3">
        <button
          v-for="color in colors"
          :key="color.value"
          class="w-8 h-8 rounded-full border border-black/10 transition-all"
          :class="selectedColor === color.value ? 'ring-2 ring-offset-2 ring-primary' : ''"
          :style="{ backgroundColor: color.value }"
          @click="selectedColor = color.value"
        ></button>
      </div>
    </div>

  </aside>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const categories = ref([
  { label: 'Tous les produits', value: 'all', checked: true },
  { label: 'Vêtements', value: 'vetements', checked: false },
  { label: 'Chaussures', value: 'chaussures', checked: false },
  { label: 'Sacs à main', value: 'sacs', checked: false },
])

const sizes = ['XS', 'S', 'M', 'L', 'XL']
const selectedSize = ref('S')
const maxPrice = ref(2500)
const selectedColor = ref('#000000')

const colors = [
  { value: '#000000' },
  { value: '#ffffff' },
  { value: '#c4a484' },
  { value: '#1f37d6' },
  { value: '#5d675b' },
]

const toggleCategory = (value: string) => {
  categories.value.forEach(cat => {
    cat.checked = cat.value === value
  })
}
</script>