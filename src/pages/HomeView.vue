<template>
  <div class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 antialiased">
    <Navbar />
    <main>
      <HeroBanner />
      <CategoriesSection />
      <PromoBanner />
      <FeaturedProducts />
      <NewsletterSection />
      <AIRecommendations />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Navbar from '../components/layout/Navbar.vue'
import Footer from '../components/layout/Footer.vue'
import HeroBanner from '../components/home/HeroBanner.vue'
import CategoriesSection from '../components/home/CategoriesSection.vue'
import PromoBanner from '../components/ui/PromoBanner.vue'
import FeaturedProducts from '../components/home/FeaturedProducts.vue'
import NewsletterSection from '../components/home/NewsletterSection.vue'
import AIRecommendations from '../components/home/AIRecommendations.vue'
</script>