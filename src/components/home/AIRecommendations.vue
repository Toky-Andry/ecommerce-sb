<template>
  <section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="flex items-center gap-3 mb-8">
      <span class="material-symbols-outlined text-primary">auto_awesome</span>
      <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Sélectionné pour vous par notre IA</h2>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <ProductCard
        v-for="product in aiProducts"
        :key="product.id"
        :product="product"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import ProductCard from '../ui/ProductCard.vue'

const aiProducts = [
  {
    id: 10,
    name: 'Vase Sculptural Minimaliste',
    price: '125,00 €',
    aiRecommended: true,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEASj3iMJKogeErYTtAfjgeFXQtqVDszllXED-s2XW1jbnZC9I-6eIUGl46a8MlHSYF0RHwFG9HCbXy4JWqIm9ho3W1b3BIUoRJwEJDqgHvnTOFNxOTmUFM0x7PGVutkyElNRvwOG8abykyaTaqfb5-pc1Fio31Q5Lftj-7usfu1eK1oqo3PFsK19ia15q17INxEMF0UmBLVeBZKiP24jow7FR76bLGEsx00c2y-ycrP9rN8r0JDZhXAZYcE9I0_cNlTYJQdRktYE'
  },
  {
    id: 11,
    name: 'Chemise en Soie Organique',
    price: '180,00 €',
    aiRecommended: true,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSom_GQpG9V7E3myjZh7yet8ch1dOGIKUbre4zT-RgpiwllEe_UV7kV1erGMt3E74i1x7V5AY95QlYatGSGFhefvTsJaOWKHp_AaBxODxchjHzIRQ2eKoAmmKUNA9w1ln0_DRHvPCeSsdq4EsFJjKVyyvzEm6tj7hXIs9zM1Nr8xwUdDInbY1tWyWa7B2NANR31bNVouadqZbtXCV9QNBbfjUiz5F31hQsrQ6AxoGeG7LrvkEOP7JdJNWpTTt4mZqsObIUKm1arXI'
  },
  {
    id: 12,
    name: 'Écouteurs Hi-Fi Sans Fil',
    price: '245,00 €',
    aiRecommended: true,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAF2trfrEhZlR5_yRJposznnaCIbwmznVbo_Ko6vqxCFEV_BTfbqbycVkoS0dGEQKR2tv2Zm6kEU_9uaNysWzRqhJ2r3vC5-k2vgLQ1x31fLmuJQiW1VP8SFMNsCjHZGTOe2jUJiPC-yH1cCwVmdQyzYRUe8epG1lFgupZ0ubaMs8fPYEY_OFzfq_kGJ5smpTYTQPBUetbU5J4FncrjJisR2k7DNtMIIkKVMOFLvP8nQlgPvadF_3vd2a_bjG0VbGmyrYjEjUXade0'
  },
  {
    id: 13,
    name: 'Portefeuille en Cuir Minimaliste',
    price: '95,00 €',
    aiRecommended: true,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwBg_UAA11HRnE2yd39lv2EPSArGW3eu8n03SyJCihHruKkCNE9ooZjA0bC-7dUy00TPHT8K4KOurWFIzO5Mrx4fMHR_5u2yYIZNjiVAyrhtgwOeT3E42yUdKh8X-IGGSYQvejWxuI7PxAkl1HXCOuRI36NUiH3pTm7ihLzinnrc-290vX58xPk_aUmw_CqhEgCEoLJm4dbD6vOH51WciVeSYX4gpolnMCp9NIQ1qaN3Ng0lHw1m_cNdoCDPLpVc2bkxzHpRHVoBg'
  }
]
</script>