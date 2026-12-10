import type { Ref } from 'vue'
import { navigationItems } from '~/config/navigation'

// Busca sem acento e sem diferenciar maiúsculas, por nome, descrição ou categoria.
const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function useToolFilter(query: Ref<string>) {
  const filtered = computed(() => {
    const q = normalize(query.value.trim())
    if (!q) return navigationItems
    return navigationItems
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => normalize(`${item.name} ${item.description} ${section.title}`).includes(q)),
      }))
      .filter((section) => section.items.length)
  })
  const flatResults = computed(() => filtered.value.flatMap((s) => s.items))
  return { filtered, flatResults }
}
