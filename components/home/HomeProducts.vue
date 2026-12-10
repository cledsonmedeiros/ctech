<template>
  <section id="produtos" aria-labelledby="produtos-titulo" class="relative overflow-hidden bg-slate-950 py-28 text-white sm:py-36">
    <div class="pointer-events-none absolute left-1/2 top-0 h-[36rem] w-[72rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/25 blur-3xl" aria-hidden="true" />
    <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div data-reveal class="max-w-2xl">
          <p class="text-sm font-semibold uppercase tracking-widest text-indigo-300">Produtos</p>
          <h2 id="produtos-titulo" class="mt-3 text-4xl font-extrabold tracking-tight sm:text-6xl">Feitos e mantidos pela CTECH</h2>
        </div>
        <p data-reveal class="max-w-sm text-slate-400">
          Os mesmos processos que usamos nos projetos de clientes, aplicados aos nossos próprios apps.
        </p>
      </div>

      <ul data-reveal-stagger class="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="product in products" :key="product.name" class="[perspective:900px]">
          <component
            :is="linkTag(product)"
            v-bind="linkAttrs(product)"
            data-tilt
            class="spotlight spotlight-dark group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors"
            :class="product.status === 'soon' ? 'cursor-default' : 'hover:border-white/25'"
          >
            <div class="flex items-start justify-between gap-3">
              <img v-if="product.logo" :src="product.logo" alt="" width="48" height="48" loading="lazy" class="h-12 w-12 rounded-2xl bg-white p-1.5" />
              <span v-else class="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-blue-500 to-purple-600 text-xl font-bold" aria-hidden="true">{{ product.name.charAt(0) }}</span>
              <span
                class="rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide"
                :class="product.status === 'soon' ? 'bg-amber-400/15 text-amber-300' : 'bg-emerald-400/15 text-emerald-300'"
              >{{ product.status === 'soon' ? 'Em breve' : 'No ar' }}</span>
            </div>
            <h3 class="mt-6 text-xl font-bold">{{ product.name }}</h3>
            <p class="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{{ product.description }}</p>
            <span v-if="product.status !== 'soon'" class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 transition-colors group-hover:text-white">
              {{ product.cta }}
              <svg class="h-4 w-4 transition-transform group-hover:translate-x-1" :class="product.external && 'group-hover:-translate-y-1'" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
                <path v-if="product.external" stroke-linecap="round" stroke-linejoin="round" d="M7 17 17 7M9 7h8v8" />
                <path v-else stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </span>
          </component>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { products } from '~/config/site'

type Product = (typeof products)[number]

const NuxtLink = resolveComponent('NuxtLink')
const linkTag = (p: Product) => (p.status === 'soon' ? 'div' : p.external ? 'a' : NuxtLink)
const linkAttrs = (p: Product) => {
  if (p.status === 'soon') return {}
  return p.external ? { href: p.url, target: '_blank', rel: 'noopener' } : { to: p.url }
}
</script>
