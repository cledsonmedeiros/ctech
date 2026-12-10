<template>
  <footer class="relative overflow-hidden bg-slate-950 text-slate-400">
    <div class="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" aria-hidden="true" />
    <div class="relative mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 lg:px-8">
      <div class="grid gap-12 md:grid-cols-12">
        <div class="md:col-span-5">
          <BrandLogo dark />
          <p class="mt-5 max-w-sm leading-relaxed">
            Software house que cria aplicações web e mobile, produtos próprios e ferramentas gratuitas para desenvolvedores.
          </p>
          <button
            type="button"
            class="group mt-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 py-2 pl-5 pr-2 text-sm text-white transition-colors hover:border-white/25"
            @click="copy(site.email)"
          >
            {{ site.email }}
            <span class="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold transition-colors group-hover:bg-white/20" aria-live="polite">
              {{ copied ? 'Copiado ✓' : 'Copiar' }}
            </span>
          </button>
          <ul class="mt-6 flex gap-2" aria-label="Redes sociais">
            <li v-for="social in socialLinks" :key="social.href">
              <a
                :href="social.href"
                target="_blank"
                rel="noopener noreferrer me"
                :aria-label="`${social.label} (abre em nova aba)`"
                class="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
              >
                <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path :d="social.icon" /></svg>
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Rodapé" class="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
          <div>
            <h2 class="text-sm font-semibold text-white">Navegação</h2>
            <ul class="mt-4 space-y-3 text-sm">
              <li v-for="link in [...mainLinks, contactLink]" :key="link.to">
                <NuxtLink :to="link.to" class="transition-colors hover:text-white">{{ link.label }}</NuxtLink>
              </li>
            </ul>
          </div>
          <div>
            <h2 class="text-sm font-semibold text-white">Produtos</h2>
            <ul class="mt-4 space-y-3 text-sm">
              <li v-for="product in products" :key="product.name">
                <span v-if="product.status === 'soon'" class="text-slate-500">{{ product.name }} <small class="text-amber-300/80">em breve</small></span>
                <a v-else-if="product.external" :href="product.url" target="_blank" rel="noopener" class="transition-colors hover:text-white">{{ product.name }}</a>
                <NuxtLink v-else :to="product.url" class="transition-colors hover:text-white">{{ product.name }}</NuxtLink>
              </li>
            </ul>
          </div>
          <div>
            <h2 class="text-sm font-semibold text-white">Ferramentas</h2>
            <ul class="mt-4 space-y-3 text-sm">
              <li v-for="tool in tools" :key="tool.path">
                <NuxtLink :to="tool.path" class="transition-colors hover:text-white">{{ tool.name }}</NuxtLink>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div class="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} {{ site.name }}. Todos os direitos reservados.</p>
        <a href="#top" class="inline-flex items-center gap-2 transition-colors hover:text-white">
          Voltar ao topo
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7" /></svg>
        </a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { site, products } from '~/config/site'
import { navigationItems } from '~/config/navigation'
import { mainLinks, contactLink, socialLinks } from '~/config/links'

const tools = navigationItems.flatMap((s) => s.items)
const year = new Date().getFullYear()
const { copied, copy } = useCopy()
</script>
