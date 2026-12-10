<template>
  <div ref="root" class="min-h-screen bg-white text-slate-900">
    <SiteHeader progress />
    <main>
      <HomeHero />
      <HomeProducts />
      <HomeServices />
      <HomeProcess />
      <HomeStack />
      <HomeTools />
      <HomeContact />
    </main>
    <SiteFooter />
  </div>
</template>

<script lang="ts" setup>
import { site } from '~/config/site'

definePageMeta({ layout: false })
usePageSeo({ description: site.description })
useHomeStructuredData()

// Microinterações (reveal, contadores, magnetismo, holofote) valem para todas as seções.
const root = ref<HTMLElement | null>(null)
useMotion(root)
</script>
