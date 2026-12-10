<template>
  <section id="servicos" aria-labelledby="servicos-titulo" class="bg-white py-28 sm:py-36">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div data-reveal class="max-w-2xl">
        <p class="text-sm font-semibold uppercase tracking-widest text-indigo-600">Serviços</p>
        <h2 id="servicos-titulo" class="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
          Do front ao deploy, <span class="text-gradient">um time só</span>.
        </h2>
        <p class="mt-6 text-lg leading-relaxed text-slate-600">
          Você fala com quem desenha, programa e coloca no ar, sem repasse entre fornecedores.
        </p>
      </div>

      <ul data-reveal-stagger class="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="service in services"
          :key="service.title"
          class="spotlight group rounded-3xl border border-slate-200 bg-slate-50/60 p-7 transition-colors hover:border-indigo-200 hover:bg-white"
        >
          <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200 transition-transform duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-110" aria-hidden="true">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" :d="service.icon" /></svg>
          </span>
          <h3 class="mt-6 text-lg font-bold text-slate-900">{{ service.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ service.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { services } from '~/config/home'
</script>
