<template>
  <section class="bg-[#111321] rounded-xl p-5 text-white flex flex-col md:flex-row items-center justify-between gap-5">
    <div class="flex flex-col gap-2 max-w-sm">
      <span class="text-primary font-black uppercase text-[10px] tracking-[0.2em]">Offre Exclusive</span>
      <h2 class="text-lg font-bold leading-tight">Inspiré par vos achats</h2>
      <p class="text-gray-400 text-xs leading-relaxed">Découvrez la nouvelle collection "Hiver Impérial" avant tout le monde. Accès anticipé disponible dès maintenant.</p>
      <RouterLink to="/products">
        <button class="bg-primary hover:bg-blue-700 text-white font-bold py-2 px-5 rounded-lg text-xs mt-1 transition-all w-fit">
          Explorer la collection
        </button>
      </RouterLink>
    </div>
    <div class="flex gap-3">
      <div v-for="(img, i) in images" :key="i"
        class="w-20 h-28 rounded-lg bg-cover bg-center shadow-xl cursor-pointer transition-transform"
        :class="i === 1 ? '-translate-y-3 hover:-translate-y-4' : 'hover:-translate-y-1'"
        :style="{ backgroundImage: `url('${img}')` }"
      ></div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'

const images = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCbyu-ij7S614ZgxtENWomPWkcbJHEIu6Wtk8hdZPQv0V4NXT2x3jR8Sl9mTVSWDurMo-tRAQ58AkM2nCwoGMqdCuKz-bK0UeC-LOcrhrDU9-wFSiFA5YnozjpCj4nCbQq0_z228aF7jh4AaFG-GG0F_Ffwyq2ODozKvbWb1SBVxEO5pnbSuLtF_lf5UuGJJFsLlKlvOsnkQ6K_LXgwaG9_Rf9GfypgRDiQ_iH91fs3xRhCT15lWCVY_CTmFjULYVqBIW46KPvL300',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBw99hf3MIoO0z7QyoMUz27fcJrDAssn7x5xy6Oi4-FTyUNUlmZdN2yyFdtbUs3PANTIX8RMyYKUljNlVT6fZpXWS-bSWOdUL9NhnAP_XZHHoxm-pdWTGiEl868ilFqhHHDruzfO0rJ5lVnOPljHuy3nB2TxBIO166EQ6leiaZL6Y6Dtj-NBIqLtkkBQR26_OBVPRt7uQlaZCW8_50F14szNBqnjDpbPmWriMDbNahZKjV1DBMn5bPmgP_FTfs7IdQJl_69Y2lMeKo',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC8qpJRTWtNHAqZDAjfxmqAdLSCEtg0rfFGgT1o8-2DAqfGAk9yXYNyy1v2-QyPPWj4sYXsyXlcIUBOO5T7tl4RVnIRVrbmJGoUlaWhjSxlXTQihdInxTvFuMBBUyiaVKYqlc-_8TopoODOPmWPd-BUXPMcjrIDYQNsTM7IAMu0xOeRK8PVWEkhSpF2S7DwjwUtHX6IgZ9W_a9JQv08pNsjs6hUIGk3NQYIgPt0mhBJ4B8ZeNAhTUo2jfaeoHM7vgMdHvW4gwn8dfM',
]
</script>