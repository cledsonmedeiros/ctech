<template>
  <section id="processo" ref="root" aria-labelledby="processo-titulo" class="bg-slate-50 py-28 sm:py-36">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div data-reveal class="mx-auto max-w-2xl text-center">
        <p class="text-sm font-semibold uppercase tracking-widest text-indigo-600">Como trabalhamos</p>
        <h2 id="processo-titulo" class="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">Simples, em quatro passos</h2>
      </div>

      <ol class="relative mt-20 grid gap-10 md:grid-cols-4 md:gap-6">
        <!-- Linha que se preenche conforme a rolagem -->
        <div class="absolute left-6 top-6 h-[calc(100%-3rem)] w-px bg-slate-200 md:left-0 md:right-0 md:h-px md:w-full" aria-hidden="true">
          <div data-progress class="h-full w-full origin-top bg-linear-to-b from-blue-600 via-indigo-500 to-purple-500 md:origin-left md:bg-linear-to-r" />
        </div>
        <li v-for="(step, i) in process" :key="step.title" data-reveal class="relative flex gap-6 md:flex-col">
          <span class="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white font-mono text-sm font-bold text-indigo-600 shadow-sm">
            {{ String(i + 1).padStart(2, '0') }}
          </span>
          <div>
            <h3 class="text-xl font-bold text-slate-900">{{ step.title }}</h3>
            <p class="mt-2 leading-relaxed text-slate-600">{{ step.text }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { process } from '~/config/home'

const root = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined

onMounted(() => {
  if (!root.value || prefersReducedMotion()) return
  gsap.registerPlugin(ScrollTrigger)
  ctx = gsap.context(() => {
    const wide = window.matchMedia('(min-width: 768px)').matches
    gsap.fromTo('[data-progress]', { [wide ? 'scaleX' : 'scaleY']: 0 }, {
      [wide ? 'scaleX' : 'scaleY']: 1,
      ease: 'none',
      scrollTrigger: { trigger: 'ol', start: 'top 75%', end: 'bottom 60%', scrub: 0.6 },
    })
  }, root.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>
