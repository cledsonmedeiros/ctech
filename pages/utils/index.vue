<template>
  <div ref="root">
    <header data-reveal>
      <p class="text-sm font-semibold uppercase tracking-widest text-indigo-600">Ferramentas gratuitas</p>
      <h1 class="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">Utilitários para desenvolvedores</h1>
      <p class="mt-4 max-w-2xl text-lg text-slate-600">
        Rodam no seu navegador, sem cadastro. Escolha uma ferramenta ou busque pelo que precisa fazer.
      </p>
    </header>

    <div data-reveal class="mt-8">
      <SiteToolSearch v-model="query" :results="visible" size="lg" placeholder="Ex.: json, senha, base64…" />
      <div class="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          :aria-pressed="category === cat"
          class="rounded-full border px-4 py-1.5 text-sm font-medium transition-colors"
          :class="category === cat ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400'"
          @click="category = cat"
        >{{ cat }}</button>
      </div>
    </div>

    <p class="sr-only" aria-live="polite">{{ visible.length }} ferramentas encontradas</p>

    <TransitionGroup
      tag="ul"
      class="relative mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      move-class="transition duration-500 ease-out-expo"
      enter-active-class="transition duration-500 ease-out-expo"
      enter-from-class="opacity-0 scale-95"
      leave-active-class="absolute transition duration-200"
      leave-to-class="opacity-0 scale-95"
    >
      <li v-for="item in visible" :key="item.path">
        <NuxtLink
          :to="item.path"
          class="spotlight group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 transition-colors hover:border-indigo-200"
        >
          <span class="text-xs font-semibold uppercase tracking-widest text-slate-400">{{ item.section }}</span>
          <h2 class="mt-3 text-lg font-bold text-slate-900">{{ item.name }}</h2>
          <p class="mt-1 flex-1 text-sm text-slate-600">{{ item.description }}</p>
          <span class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600">
            Abrir
            <svg class="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6" /></svg>
          </span>
        </NuxtLink>
      </li>
    </TransitionGroup>

    <div v-if="!visible.length" class="mt-8 rounded-3xl border border-dashed border-slate-300 p-10 text-center">
      <p class="font-semibold text-slate-900">Nada por aqui.</p>
      <p class="mt-1 text-sm text-slate-500">Tente outro termo ou <button type="button" class="font-semibold text-indigo-600 underline underline-offset-2" @click="reset">limpe os filtros</button>.</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { navigationItems } from '~/config/navigation'

const ALL = 'Todas'
const categories = [ALL, ...navigationItems.map((s) => s.title)]
const category = ref(ALL)
const query = ref('')
const { filtered } = useToolFilter(query)

const visible = computed(() =>
  filtered.value
    .filter((s) => category.value === ALL || s.title === category.value)
    .flatMap((s) => s.items.map((item) => ({ ...item, section: s.title }))),
)
const reset = () => { query.value = ''; category.value = ALL }

const root = ref<HTMLElement | null>(null)
useMotion(root)
</script>
