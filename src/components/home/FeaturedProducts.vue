<template>
  <section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="text-center mb-10">
      <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-3">Produits à l'Affiche</h2>
      <div class="w-16 h-1 bg-primary mx-auto"></div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <ProductCard v-for="product in featuredProducts" :key="product.id" :product="product" />
    </div>
  </section>
</template>

<script setup lang="ts">
import ProductCard from '../ui/ProductCard.vue'

const featuredProducts = [
  {
    id: 1,
    name: 'Escarpins Midnight Blue',
    category: 'Soulier de Luxe',
    price: '285,00 €',
    rating: 5,
    reviews: 48,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEASj3iMJKogeErYTtAfjgeFXQtqVDszllXED-s2XW1jbnZC9I-6eIUGl46a8MlHSYF0RHwFG9HCbXy4JWqIm9ho3W1b3BIUoRJwEJDqgHvnTOFNxOTmUFM0x7PGVutkyElNRvwOG8abykyaTaqfb5-pc1Fio31Q5Lftj-7usfu1eK1oqo3PFsK19ia15q17INxEMF0UmBLVeBZKiP24jow7FR76bLGEsx00c2y-ycrP9rN8r0JDZhXAZYcE9I0_cNlTYJQdRktYE'
  },
  {
    id: 2,
    name: 'Montre Horizon Edition',
    category: 'Accessoire Tech',
    price: '199,00 €',
    rating: 4,
    reviews: 124,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAF2trfrEhZlR5_yRJposznnaCIbwmznVbo_Ko6vqxCFEV_BTfbqbycVkoS0dGEQKR2tv2Zm6kEU_9uaNysWzRqhJ2r3vC5-k2vgLQ1x31fLmuJQiW1VP8SFMNsCjHZGTOe2jUJiPC-yH1cCwVmdQyzYRUe8epG1lFgupZ0ubaMs8fPYEY_OFzfq_kGJ5smpTYTQPBUetbU5J4FncrjJisR2k7DNtMIIkKVMOFLvP8nQlgPvadF_3vd2a_bjG0VbGmyrYjEjUXade0'
  },
  {
    id: 3,
    name: 'Veste en Cuir Heritage',
    category: 'Habillement',
    price: '545,00 €',
    rating: 5,
    reviews: 82,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzIlSCayfPoyjXNEnB26r5-S5UC4uv2F5hwGWTiTnIQzmXftu-SIcWKXvRDl3WXXt8E4jojnrqzX60kLzKN6xW2SNsbfQegvMjZN7qma3UNC3lYlKoGc6KZPlYUBNXXc56KhaYe5OB2UTpaxEgCu0jAh-BvHgW9GG_9etl5H0cyUZ5sL72GD5BAKu72wieH7FJzLaVOdEtQ2vk31ehsip3SUePePx0zZ1KPyxIwrN6WzjIIYRpswHznZUTBenYyL98OvQMNEOIIag'
  },
  {
    id: 4,
    name: 'Casque Studio Over-Ear',
    category: 'Son Premium',
    price: '320,00 €',
    rating: 4,
    reviews: 210,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwBg_UAA11HRnE2yd39lv2EPSArGW3eu8n03SyJCihHruKkCNE9ooZjA0bC-7dUy00TPHT8K4KOurWFIzO5Mrx4fMHR_5u2yYIZNjiVAyrhtgwOeT3E42yUdKh8X-IGGSYQvejWxuI7PxAkl1HXCOuRI36NUiH3pTm7ihLzinnrc-290vX58xPk_aUmw_CqhEgCEoLJm4dbD6vOH51WciVeSYX4gpolnMCp9NIQ1qaN3Ng0lHw1m_cNdoCDPLpVc2bkxzHpRHVoBg'
  }
]
</script>