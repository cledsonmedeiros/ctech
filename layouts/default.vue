<template>
  <div class="flex min-h-screen flex-col bg-slate-50 text-slate-900">
    <SiteHeader />

    <div class="mx-auto w-full max-w-7xl flex-1 px-4 pb-20 pt-24 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-8 lg:flex-row">
        <aside class="lg:w-72 lg:shrink-0">
          <div class="lg:sticky lg:top-24">
            <!-- Celular: botão que abre a lista -->
            <button
              type="button"
              class="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 text-left font-semibold lg:hidden"
              :aria-expanded="menuOpen"
              aria-controls="lista-ferramentas"
              @click="menuOpen = !menuOpen"
            >
              <span>{{ tool ? tool.name : 'Todas as ferramentas' }}</span>
              <svg class="h-5 w-5 transition-transform duration-300" :class="menuOpen && 'rotate-180'" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6" /></svg>
            </button>

            <nav
              id="lista-ferramentas"
              aria-label="Ferramentas"
              class="mt-3 rounded-3xl border border-slate-200 bg-white p-4 lg:mt-0 lg:block"
              :class="menuOpen ? 'block' : 'hidden'"
            >
              <!-- Na /utils a página já tem a busca grande; aqui só nas ferramentas. -->
              <SiteToolSearch v-if="!isIndex" v-model="query" :results="flatResults" />

              <div v-for="section in filtered" :key="section.title" class="mt-5 first-of-type:mt-4">
                <h2 class="px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">{{ section.title }}</h2>
                <ul class="mt-2 space-y-0.5">
                  <li v-for="item in section.items" :key="item.path">
                    <NuxtLink
                      :to="item.path"
                      class="group relative flex items-center rounded-xl px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                      active-class="bg-indigo-50! font-semibold text-indigo-700!"
                      @click="menuOpen = false"
                    >
                      <span class="absolute left-0 top-1/2 h-0 w-1 -translate-y-1/2 rounded-full bg-indigo-500 transition-all duration-300 group-[.router-link-active]:h-5" aria-hidden="true" />
                      {{ item.name }}
                    </NuxtLink>
                  </li>
                </ul>
              </div>
              <p v-if="!flatResults.length" class="px-3 py-6 text-center text-sm text-slate-500">Nenhuma ferramenta encontrada.</p>
            </nav>
          </div>
        </aside>

        <main class="min-w-0 flex-1">
          <slot />
        </main>
      </div>
    </div>

    <SiteFooter />
  </div>
</template>

<script lang="ts" setup>
import { navigationItems } from '~/config/navigation'

const menuOpen = ref(false)
const query = ref('')
const { filtered, flatResults } = useToolFilter(query)

// SEO das ferramentas a partir de config/navigation.js (nome e descrição de cada uma).
const route = useRoute()
const isIndex = computed(() => route.path.replace(/\/+$/, '') === '/utils')
// Ao abrir uma ferramenta, a lista volta completa.
watch(() => route.path, () => { query.value = '' })
const tool = computed(() =>
  navigationItems.flatMap((section) => section.items).find((item) => item.path === route.path.replace(/\/+$/, '')),
)
usePageSeo({
  title: () => (tool.value ? tool.value.name : 'Ferramentas para desenvolvedores'),
  description: () =>
    tool.value
      ? `${tool.value.description}. Ferramenta online e gratuita da CTECH.`
      : 'Ferramentas online e gratuitas para desenvolvedores: Base64, JSON, UUID, URL encoder, gerador de senhas e mais.',
})
</script>
