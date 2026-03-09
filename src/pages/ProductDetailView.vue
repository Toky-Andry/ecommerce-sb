<template>
  <div class="relative flex min-h-screen w-full flex-col bg-white">
    <Navbar />

    <!-- Breadcrumb -->
    <div class="max-w-4xl mx-auto w-full px-4 py-2">
      <div class="flex items-center gap-1.5 text-xs">
        <RouterLink to="/" class="text-[#646887] hover:text-primary">Accueil</RouterLink>
        <span class="material-symbols-outlined text-xs text-[#646887]">chevron_right</span>
        <RouterLink to="/products" class="text-[#646887] hover:text-primary">Collections</RouterLink>
        <span class="material-symbols-outlined text-xs text-[#646887]">chevron_right</span>
        <span class="text-[#111217] font-medium">Robe en Soie de Luxe</span>
      </div>
    </div>

    <main class="max-w-4xl mx-auto w-full px-4 pb-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <ProductGallery :images="images" :selected="selectedImage" @select="selectedImage = $event" />
        <ProductInfo />
      </div>
      <ProductAccordions />
      <ProductRelated />
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import Navbar           from '../components/layout/Navbar.vue'
import Footer           from '../components/layout/Footer.vue'
import ProductGallery   from '../components/productdetail/ProductGallery.vue'
import ProductInfo      from '../components/productdetail/ProductInfo.vue'
import ProductAccordions from '../components/productdetail/ProductAccordions.vue'
import ProductRelated   from '../components/productdetail/ProductRelated.vue'

const selectedImage = ref(0)

const images = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAx2t5ZZx7-sWwqetgPCGcJV5M6OW4wTGImwgDplGIj7ir7GIiDvamBztLgZ-N-kB8kYwirCW_Krdyebh52lv4pvs2JS1b5ngnJsa87TVobZYEnP6fTkeK8t34H8pALbMKKAVVCcPFjFcW3KjbuXk01oqaqqgMUkWD-oyyUct-Co-1fQ5aZFMcTGHfTnmqLizSNSFDpVqT91QJC26o7GHUr4RctQemh1i0V-cs_fTF5GZG9jOL66xwa1AUK2gXigbDnXOooloBGeeI',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBzIlSCayfPoyjXNEnB26r5-S5UC4uv2F5hwGWTiTnIQzmXftu-SIcWKXvRDl3WXXt8E4jojnrqzX60kLzKN6xW2SNsbfQegvMjZN7qma3UNC3lYlKoGc6KZPlYUBNXXc56KhaYe5OB2UTpaxEgCu0jAh-BvHgW9GG_9etl5H0cyUZ5sL72GD5BAKu72wieH7FJzLaVOdEtQ2vk31ehsip3SUePePx0zZ1KPyxIwrN6WzjIIYRpswHznZUTBenYyL98OvQMNEOIIag',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuADPwBX2qbyGMi3I_27uUMp42HfTisY3NkG-mihmuG8X2b3fVET3btFtNN2XLrtCqh2wQEpaAWGPgHShTiHZMlpp2V2OZvOrwJTXZmuiXQFOm4cPstLZgXTRH38RRNiAKxDEftT5KNZyu85PKpWYvSe73slDPdihJylU4P89HXno_1VVhhpv58hKUO3yznyZTVkCNVd6QJjplLC1T-w31WEmaSkc46LglL_I1EYBpafat-gWoqEcCQxhFwyikhrbx2Oyo-81PWjYEA',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBEASj3iMJKogeErYTtAfjgeFXQtqVDszllXED-s2XW1jbnZC9I-6eIUGl46a8MlHSYF0RHwFG9HCbXy4JWqIm9ho3W1b3BIUoRJwEJDqgHvnTOFNxOTmUFM0x7PGVutkyElNRvwOG8abykyaTaqfb5-pc1Fio31Q5Lftj-7usfu1eK1oqo3PFsK19ia15q17INxEMF0UmBLVeBZKiP24jow7FR76bLGEsx00c2y-ycrP9rN8r0JDZhXAZYcE9I0_cNlTYJQdRktYE',
]
</script>
