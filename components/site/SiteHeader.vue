<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300"
    :class="scrolled || open ? 'bg-white/80 shadow-[0_1px_0_rgb(15_23_42/0.06)] backdrop-blur-xl' : 'bg-transparent'"
  >
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <BrandLogo />

      <nav ref="nav" aria-label="Principal" class="relative hidden items-center gap-1 md:flex" @pointerleave="moveIndicator(activeEl)">
        <span
          aria-hidden="true"
          class="absolute top-1/2 h-9 -translate-y-1/2 rounded-full bg-slate-900/5 transition-all duration-300 ease-out-expo"
          :style="indicator"
        />
        <NuxtLink
          v-for="link in mainLinks"
          :key="link.to"
          :to="link.to"
          :data-active="isActive(link) || undefined"
          :aria-current="isActive(link) ? 'page' : undefined"
          class="relative rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 data-active:text-slate-900"
          @pointerenter="moveIndicator($event.currentTarget as HTMLElement)"
        >{{ link.label }}</NuxtLink>
      </nav>

      <div class="flex items-center gap-2">
        <NuxtLink
          :to="contactLink.to"
          data-magnetic
          class="hidden rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600 sm:inline-block"
        >{{ contactLink.label }}</NuxtLink>
        <button
          type="button"
          class="rounded-full p-2.5 text-slate-700 transition-colors hover:bg-slate-900/5 md:hidden"
          :aria-expanded="open"
          aria-controls="menu-mobile"
          :aria-label="open ? 'Fechar menu' : 'Abrir menu'"
          @click="open = !open"
        >
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path class="origin-center transition-transform duration-300" :class="open && 'translate-y-[5px] rotate-45'" stroke-linecap="round" d="M4 7h16" />
            <path class="origin-center transition-transform duration-300" :class="open && '-translate-y-[5px] -rotate-45'" stroke-linecap="round" d="M4 17h16" />
          </svg>
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-300 ease-out-expo"
      enter-from-class="-translate-y-2 opacity-0"
      leave-active-class="transition duration-200"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <nav v-if="open" id="menu-mobile" aria-label="Principal (celular)" class="border-t border-slate-900/5 px-4 pb-6 pt-2 md:hidden">
        <NuxtLink
          v-for="link in [...mainLinks, contactLink]"
          :key="link.to"
          :to="link.to"
          class="block rounded-xl px-4 py-3 text-lg font-medium text-slate-800 hover:bg-slate-900/5"
          @click="open = false"
        >{{ link.label }}</NuxtLink>
      </nav>
    </Transition>

    <div v-if="progress" aria-hidden="true" class="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-linear-to-r from-blue-600 via-indigo-500 to-purple-500" :style="{ transform: `scaleX(${readProgress})` }" />
  </header>
</template>

<script setup lang="ts">
import { mainLinks, contactLink } from '~/config/links'

const props = withDefaults(defineProps<{ progress?: boolean }>(), { progress: false })

const route = useRoute()
const nav = ref<HTMLElement | null>(null)
const open = ref(false)
const scrolled = ref(false)
const readProgress = ref(0)
const activeSection = ref('')
const indicator = ref<Record<string, string>>({ opacity: '0' })

const isActive = (link: { to: string }) => {
  if (link.to.startsWith('/#')) return route.path === '/' && activeSection.value === link.to.slice(2)
  return route.path.startsWith(link.to)
}
const activeEl = computed(() => (nav.value?.querySelector('[data-active]') as HTMLElement | null) ?? null)

function moveIndicator(el: HTMLElement | null) {
  indicator.value = el
    ? { left: `${el.offsetLeft}px`, width: `${el.offsetWidth}px`, opacity: '1' }
    : { ...indicator.value, opacity: '0' }
}

watch(() => route.fullPath, () => { open.value = false })
watch(activeEl, (el) => moveIndicator(el), { flush: 'post' })

const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') open.value = false }
let raf = 0
const onScroll = () => {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    scrolled.value = window.scrollY > 8
    if (props.progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight
      readProgress.value = max > 0 ? window.scrollY / max : 0
    }
  })
}

let observer: IntersectionObserver | undefined
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)

  // Seção visível no meio da tela = link ativo no menu (só na home).
  if (route.path !== '/') return
  observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) activeSection.value = e.target.id }),
    { rootMargin: '-45% 0px -50% 0px' },
  )
  // Observa todas as seções: numa seção sem link no menu (hero, contato), nenhum link fica ativo.
  document.querySelectorAll('main > section').forEach((s) => observer!.observe(s))
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  observer?.disconnect()
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})
</script>
