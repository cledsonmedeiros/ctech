<template>
  <section id="contato" aria-labelledby="contato-titulo" class="relative overflow-hidden bg-slate-50 py-28 sm:py-36">
    <div class="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-purple-300/30 blur-3xl" aria-hidden="true" />
    <div class="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-blue-300/30 blur-3xl" aria-hidden="true" />

    <div class="relative mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
      <div data-reveal class="lg:col-span-2">
        <p class="text-sm font-semibold uppercase tracking-widest text-indigo-600">Contato</p>
        <h2 id="contato-titulo" class="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">Vamos tirar a sua ideia do papel?</h2>
        <p class="mt-6 text-lg leading-relaxed text-slate-600">
          Conte o que você precisa. O formulário monta o e-mail no seu aplicativo de e-mail; é só revisar e enviar.
        </p>
        <div class="mt-10 rounded-2xl border border-slate-200 bg-white p-5">
          <p class="text-sm text-slate-500">Prefere escrever direto?</p>
          <div class="mt-2 flex flex-wrap items-center gap-3">
            <a :href="`mailto:${site.email}`" class="text-lg font-semibold text-slate-900 underline decoration-indigo-300 decoration-2 underline-offset-4 hover:decoration-indigo-600">{{ site.email }}</a>
            <button type="button" class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200" aria-live="polite" @click="copy(site.email)">
              {{ copied ? 'Copiado ✓' : 'Copiar' }}
            </button>
          </div>
        </div>
      </div>

      <form data-reveal novalidate class="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-10 lg:col-span-3" @submit.prevent="submit">
        <fieldset>
          <legend class="text-sm font-semibold text-slate-900">O que você quer construir?</legend>
          <div class="mt-3 flex flex-wrap gap-2">
            <label v-for="kind in kinds" :key="kind" class="cursor-pointer">
              <input v-model="form.kind" type="radio" name="kind" :value="kind" class="peer sr-only" />
              <span class="inline-block rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-all peer-checked:border-slate-900 peer-checked:bg-slate-900 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500 hover:border-slate-400">{{ kind }}</span>
            </label>
          </div>
        </fieldset>

        <div class="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <label for="contato-nome" class="text-sm font-semibold text-slate-900">Nome</label>
            <input
              id="contato-nome" v-model.trim="form.name" type="text" name="name" autocomplete="name" maxlength="120"
              :aria-invalid="!!errors.name" :aria-describedby="errors.name ? 'erro-nome' : undefined"
              class="mt-2 w-full rounded-xl border bg-slate-50 px-4 py-3 text-slate-900 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              :class="errors.name ? 'border-red-400' : 'border-slate-200'"
            />
            <p v-if="errors.name" id="erro-nome" class="mt-2 text-sm text-red-600">{{ errors.name }}</p>
          </div>
          <div>
            <label for="contato-empresa" class="text-sm font-semibold text-slate-900">Empresa <span class="font-normal text-slate-400">(opcional)</span></label>
            <input id="contato-empresa" v-model.trim="form.company" type="text" name="company" autocomplete="organization" maxlength="120" class="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </div>

        <div class="mt-6">
          <div class="flex items-baseline justify-between">
            <label for="contato-mensagem" class="text-sm font-semibold text-slate-900">Mensagem</label>
            <span class="text-xs text-slate-400" aria-hidden="true">{{ form.message.length }}/{{ MAX_MESSAGE }}</span>
          </div>
          <textarea
            id="contato-mensagem" v-model="form.message" name="message" rows="5" :maxlength="MAX_MESSAGE"
            placeholder="Ex.: preciso de um app para agendar horários com pagamento por Pix."
            :aria-invalid="!!errors.message" :aria-describedby="errors.message ? 'erro-mensagem' : undefined"
            class="mt-2 w-full resize-y rounded-xl border bg-slate-50 px-4 py-3 text-slate-900 transition-colors placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            :class="errors.message ? 'border-red-400' : 'border-slate-200'"
          />
          <p v-if="errors.message" id="erro-mensagem" class="mt-2 text-sm text-red-600">{{ errors.message }}</p>
        </div>

        <button type="submit" data-magnetic class="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-7 py-4 font-semibold text-white transition-colors hover:bg-indigo-600 sm:w-auto">
          {{ opened ? 'Abrimos seu e-mail ✓' : 'Montar e-mail' }}
          <svg v-if="!opened" class="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6" /></svg>
        </button>
        <p v-if="opened" class="mt-4 text-sm text-slate-500" role="status">
          Se nada abriu, copie o endereço ao lado e escreva para nós.
        </p>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { site } from '~/config/site'

const MAX_MESSAGE = 2000
const kinds = ['Sistema web', 'App Android', 'API / integração', 'Outro']

const form = reactive({ kind: kinds[0], name: '', company: '', message: '' })
const errors = reactive<{ name?: string; message?: string }>({})
const opened = ref(false)
const { copied, copy } = useCopy()

function validate() {
  errors.name = form.name.length < 2 ? 'Diga como podemos te chamar.' : undefined
  errors.message = form.message.trim().length < 10 ? 'Escreva pelo menos uma frase sobre o projeto.' : undefined
  return !errors.name && !errors.message
}

// Monta um mailto: com assunto e corpo; nada é enviado a servidor, o e-mail abre no app da pessoa.
function submit() {
  if (!validate()) {
    document.getElementById(errors.name ? 'contato-nome' : 'contato-mensagem')?.focus()
    return
  }
  const subject = `[${form.kind}] Contato pelo site — ${form.name}`
  const signature = [`Nome: ${form.name}`, ...(form.company ? [`Empresa: ${form.company}`] : [])]
  const body = `${form.message.trim()}\n\n${signature.join('\n')}`
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  opened.value = true
}
</script>
