<template>
  <div class="lg:col-span-7 flex flex-col gap-2">
    <div class="grid grid-cols-2 gap-2">
      <div v-for="(img, i) in images" :key="i"
        class="aspect-[3/4] rounded-lg overflow-hidden bg-gray-100 group cursor-pointer"
        :class="selected === i ? 'ring-2 ring-primary' : ''"
        @click="$emit('select', i)">
        <img :src="img" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Product" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ images: string[]; selected: number }>()
defineEmits<{ select: [i: number] }>()
</script>