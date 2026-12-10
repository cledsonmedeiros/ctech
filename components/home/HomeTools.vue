<template>
  <section aria-labelledby="ferramentas-titulo" class="bg-white py-28 sm:py-36">
    <div class="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
      <div data-reveal>
        <p class="text-sm font-semibold uppercase tracking-widest text-indigo-600">Ferramentas gratuitas</p>
        <h2 id="ferramentas-titulo" class="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">Utilitários para o seu dia de dev</h2>
        <p class="mt-6 text-lg leading-relaxed text-slate-600">
          Rodam no seu navegador, sem cadastro. Formatar JSON, gerar senha, converter Base64 e mais.
        </p>
        <ul class="mt-8 flex flex-wrap gap-2">
          <li v-for="tool in tools" :key="tool.path">
            <NuxtLink :to="tool.path" class="inline-block rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-700 hover:shadow-sm">
              {{ tool.name }}
            </NuxtLink>
          </li>
        </ul>
        <NuxtLink to="/utils" class="group mt-10 inline-flex items-center gap-2 font-semibold text-indigo-600 hover:text-indigo-800">
          Ver todas as ferramentas
          <svg class="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6" /></svg>
        </NuxtLink>
      </div>

      <!-- Demonstração ao vivo: um gerador de UUID funcionando aqui mesmo -->
      <div data-reveal class="spotlight spotlight-dark rounded-3xl bg-slate-950 p-2 shadow-2xl shadow-indigo-900/20">
        <div class="flex items-center gap-2 px-4 py-3" aria-hidden="true">
          <span class="h-3 w-3 rounded-full bg-red-400/80" /><span class="h-3 w-3 rounded-full bg-amber-400/80" /><span class="h-3 w-3 rounded-full bg-emerald-400/80" />
          <span class="ml-3 font-mono text-xs text-slate-500">ctech.foo/utils/uuid-generator</span>
        </div>
        <div class="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <p class="text-sm font-medium text-slate-400">UUID v4</p>
          <output class="mt-3 block break-all font-mono text-lg text-white sm:text-xl" aria-live="polite">
            <Transition mode="out-in" enter-active-class="transition duration-300" enter-from-class="opacity-0 blur-sm" leave-active-class="transition duration-150" leave-to-class="opacity-0">
              <span :key="uuid">{{ uuid }}</span>
            </Transition>
          </output>
          <div class="mt-6 flex flex-wrap gap-3">
            <button type="button" class="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-transform hover:scale-105 active:scale-95" @click="generate">
              Gerar outro
            </button>
            <button type="button" class="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10" @click="copy(uuid)">
              {{ copied ? 'Copiado ✓' : 'Copiar' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { navigationItems } from '~/config/navigation'

const tools = navigationItems.flatMap((s) => s.items)
const { copied, copy } = useCopy()

// UUID fixo no SSR (evita divergência na hidratação); gera um de verdade ao montar.
const uuid = ref('00000000-0000-4000-8000-000000000000')
const generate = () => { uuid.value = crypto.randomUUID() }
onMounted(generate)
</script>
