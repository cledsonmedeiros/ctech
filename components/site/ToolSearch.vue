<template>
  <div class="relative">
    <label :for="id" class="sr-only">Buscar ferramenta</label>
    <svg class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path stroke-linecap="round" d="m20 20-3.5-3.5" /></svg>
    <input
      :id="id"
      ref="input"
      :value="modelValue"
      type="search"
      autocomplete="off"
      :placeholder="placeholder"
      class="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-10 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
      :class="size === 'lg' && 'rounded-2xl py-4 pl-11 text-base'"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @keydown.enter.prevent="openFirst"
      @keydown.esc="emit('update:modelValue', '')"
    />
    <kbd class="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-slate-200 bg-white px-1.5 font-mono text-xs text-slate-400 sm:block" aria-hidden="true">/</kbd>
  </div>
</template>

<script setup lang="ts">
// Campo de busca das ferramentas: "/" foca, Enter abre o primeiro resultado, Esc limpa.
const props = withDefaults(
  defineProps<{ modelValue: string; results: Array<{ path: string }>; size?: 'md' | 'lg'; placeholder?: string }>(),
  { size: 'md', placeholder: 'Buscar ferramenta' },
)
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const id = useId()
const input = ref<HTMLInputElement | null>(null)

function openFirst() {
  const first = props.results[0]
  if (first) navigateTo(first.path)
}

const onKey = (e: KeyboardEvent) => {
  const target = e.target as HTMLElement
  const typing = target.closest('input, textarea, select, [contenteditable="true"]')
  // Só o campo visível responde ao atalho (o da barra lateral fica oculto no celular).
  // A primeira busca que tratar o atalho marca o evento; as outras ignoram.
  if (e.key === '/' && !typing && !e.defaultPrevented && input.value?.offsetParent) {
    e.preventDefault()
    input.value.focus()
  }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>
