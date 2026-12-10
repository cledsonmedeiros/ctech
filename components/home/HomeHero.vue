<template>
  <section ref="root" aria-labelledby="hero-titulo" class="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-slate-50 pt-16">
    <!-- Grade sutil + brilho de fundo -->
    <div
      class="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_30%_40%,black,transparent)]"
      aria-hidden="true"
      style="background-image: linear-gradient(to right, rgb(15 23 42 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(15 23 42 / 0.05) 1px, transparent 1px); background-size: 64px 64px"
    />
    <div class="pointer-events-none absolute -right-40 top-1/4 -z-10 h-[32rem] w-[32rem] rounded-full bg-indigo-300/30 blur-3xl" aria-hidden="true" />

    <div class="mx-auto grid w-full max-w-7xl items-center gap-16 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
      <div class="max-w-2xl">
        <p data-anim="eyebrow" class="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/70 px-4 py-1.5 text-sm font-medium text-slate-700 backdrop-blur">
          <span class="relative flex h-2 w-2" aria-hidden="true">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {{ hero.eyebrow }}
        </p>
        <h1 id="hero-titulo" class="mt-8 text-5xl font-extrabold leading-[1.02] tracking-tight text-slate-900 [perspective:800px] sm:text-6xl lg:text-7xl xl:text-8xl">
          <span data-anim="line" class="block">{{ hero.lines[0] }}</span>
          <span data-anim="line" class="text-gradient block pb-2">{{ hero.lines[1] }}</span>
        </h1>
        <p data-anim="sub" class="mt-8 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl">{{ hero.sub }}</p>

        <div data-anim="cta" class="mt-10 flex flex-col gap-3 sm:flex-row">
          <NuxtLink to="/#contato" data-magnetic class="group inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-7 py-4 font-semibold text-white shadow-xl shadow-slate-900/15 transition-colors hover:bg-indigo-600">
            Começar um projeto
            <svg class="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6" /></svg>
          </NuxtLink>
          <NuxtLink to="/#produtos" data-magnetic class="inline-flex items-center justify-center rounded-full border border-slate-900/15 bg-white/70 px-7 py-4 font-semibold text-slate-900 backdrop-blur transition-colors hover:border-slate-900/30 hover:bg-white">
            Ver produtos
          </NuxtLink>
        </div>

        <dl data-anim="stats" class="mt-14 grid grid-cols-2 gap-x-10 gap-y-4 rounded-2xl md:flex md:flex-wrap bg-white/70 p-5 ring-1 ring-slate-900/5 backdrop-blur-md md:bg-transparent md:p-0 md:ring-0 md:backdrop-blur-none">
          <div v-for="stat in stats" :key="stat.label" class="last:col-span-2">
            <dt class="text-sm text-slate-500">{{ stat.label }}</dt>
            <dd class="text-3xl font-bold tracking-tight text-slate-900">{{ stat.value }}</dd>
          </div>
        </dl>
      </div>
      <HomeHeroShowcase class="hidden lg:block" />
    </div>

    <a href="#produtos" class="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium uppercase tracking-widest text-slate-500 transition-colors hover:text-slate-900 md:flex">
      Role
      <span class="flex h-9 w-5 justify-center rounded-full border border-current pt-1.5" aria-hidden="true">
        <span class="h-2 w-1 animate-bounce rounded-full bg-current" />
      </span>
    </a>
  </section>
</template>

<script setup lang="ts">
import { hero } from '~/config/home'
import { products } from '~/config/site'
import { navigationItems } from '~/config/navigation'

const root = ref<HTMLElement | null>(null)
useHeroIntro(root)

const stats = [
  { label: 'Produtos próprios', value: products.length },
  { label: 'Ferramentas gratuitas', value: navigationItems.flatMap((s) => s.items).length },
  { label: 'Plataformas', value: 'Web + Mobile' },
]
</script>
