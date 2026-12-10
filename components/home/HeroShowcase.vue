<template>
  <div ref="root" class="relative [perspective:1400px]" @pointermove="onPointer" @pointerleave="onLeave">
    <div ref="plane" class="grid grid-cols-2 gap-5 [transform-style:preserve-3d]" style="transform: rotateX(10deg) rotateY(-14deg) rotateZ(2deg)">
      <component
        :is="item.external ? 'a' : NuxtLink"
        v-for="(item, i) in showcase"
        :key="item.name"
        v-bind="item.external ? { href: item.url, target: '_blank', rel: 'noopener' } : { to: item.url }"
        data-card
        class="group flex items-center gap-4 rounded-3xl border bg-white/90 p-5 shadow-xl shadow-slate-900/5 backdrop-blur transition-[border-color,box-shadow] duration-500"
        :class="[
          i % 2 === 1 && 'translate-y-12',
          active === i ? 'border-indigo-300 shadow-indigo-500/20' : 'border-slate-200/80',
        ]"
        @pointerenter="active = i"
      >
        <img :src="item.logo" alt="" width="56" height="56" class="h-14 w-14 shrink-0 rounded-2xl" />
        <span class="min-w-0">
          <span class="block truncate text-lg font-bold text-slate-900">{{ item.name }}</span>
          <span class="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-emerald-600">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" /> No ar
          </span>
        </span>
      </component>
    </div>
    <!-- Legenda do produto em destaque -->
    <p class="mt-16 min-h-12 text-center text-sm text-slate-500" aria-live="polite">
      <Transition mode="out-in" enter-active-class="transition duration-300" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0">
        <span :key="active" class="inline-block max-w-sm">{{ showcase[active]?.tagline }}</span>
      </Transition>
    </p>
  </div>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { products } from '~/config/site'

// Vitrine do hero: produtos no ar, num plano 3D que acompanha o cursor e destaca um por vez.
const NuxtLink = resolveComponent('NuxtLink')
const showcase = products
  .filter((p) => p.logo && p.status !== 'soon')
  .map((p) => ({ ...p, tagline: p.description.split(/(?<=\.)\s/)[0] }))

const root = ref<HTMLElement | null>(null)
const plane = ref<HTMLElement | null>(null)
const active = ref(0)
let timer: ReturnType<typeof setInterval> | undefined
let hovering = false
let ctx: gsap.Context | undefined

const BASE = { rotateX: 10, rotateY: -14 }

function onPointer(e: PointerEvent) {
  hovering = true
  if (prefersReducedMotion() || !root.value) return
  const r = root.value.getBoundingClientRect()
  const nx = (e.clientX - r.left) / r.width - 0.5
  const ny = (e.clientY - r.top) / r.height - 0.5
  gsap.to(plane.value, { rotateY: BASE.rotateY + nx * 4, rotateX: BASE.rotateX - ny * 3, duration: 1.4, ease: 'power2.out' })
}
function onLeave() {
  hovering = false
  if (prefersReducedMotion()) return
  gsap.to(plane.value, { ...BASE, duration: 1.2, ease: 'power3.out' })
}

watch(active, (i) => {
  if (prefersReducedMotion() || !root.value) return
  const cards = root.value.querySelectorAll('[data-card]')
  cards.forEach((card, j) => gsap.to(card, { z: j === i ? 40 : 0, scale: j === i ? 1.04 : 1, duration: 0.6, ease: 'power3.out' }))
})

onMounted(() => {
  if (!root.value || prefersReducedMotion()) return
  ctx = gsap.context(() => {
    // Mesma inclinação do style inline (SSR), registrada no GSAP para as transições partirem dela.
    gsap.set(plane.value, { ...BASE, rotateZ: 2 })
    gsap.from('[data-card]', { opacity: 0, y: 40, z: -120, stagger: 0.08, duration: 1.1, delay: 0.5, ease: 'expo.out' })
    gsap.to(plane.value, { y: -10, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 })
  }, root.value)
  // Destaque automático a cada 2,8 s, pausado enquanto o cursor está sobre a vitrine.
  timer = setInterval(() => { if (!hovering) active.value = (active.value + 1) % showcase.length }, 2800)
})

onBeforeUnmount(() => {
  clearInterval(timer)
  ctx?.revert()
})
</script>
