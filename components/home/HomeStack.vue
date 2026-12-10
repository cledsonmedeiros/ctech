<template>
  <section aria-labelledby="stack-titulo" class="overflow-hidden border-y border-slate-200 bg-white py-14">
    <h2 id="stack-titulo" class="text-center text-sm font-semibold uppercase tracking-widest text-slate-500">Tecnologias que usamos no dia a dia</h2>
    <!-- Lista duplicada para o loop contínuo; a cópia fica escondida de leitores de tela. Pausa no hover. -->
    <div class="group mt-8 flex [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <ul
        v-for="copy in 2"
        :key="copy"
        :aria-hidden="copy === 2 || undefined"
        class="animate-marquee flex shrink-0 gap-3 pr-3 group-hover:[animation-play-state:paused]"
      >
        <li
          v-for="tech in stack"
          :key="tech"
          class="whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700"
        >{{ tech }}</li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { stack } from '~/config/home'
</script>
