import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Ref } from 'vue'

// Microinterações do site, ligadas por atributos no HTML:
//   data-reveal            → entra de baixo quando aparece na tela
//   data-reveal-stagger    → os filhos entram em cascata
//   data-count="8"         → número conta de 0 até o valor
//   data-magnetic          → botão puxado pelo cursor
//   .spotlight / data-tilt → holofote que segue o cursor / inclinação leve
// Com prefers-reduced-motion nada anima: o conteúdo já aparece no estado final.

export const prefersReducedMotion = () =>
  import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const finePointer = () => window.matchMedia('(pointer: fine)').matches

export function useMotion(root: Ref<HTMLElement | null>) {
  let ctx: gsap.Context | undefined
  const cleanups: Array<() => void> = []

  const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
    el.addEventListener(type, fn as EventListener, { passive: true })
    cleanups.push(() => el.removeEventListener(type, fn as EventListener))
  }

  onMounted(() => {
    const el = root.value
    if (!el) return
    const reduce = prefersReducedMotion()

    ctx = gsap.context(() => {
      if (reduce) return
      gsap.registerPlugin(ScrollTrigger)

      ScrollTrigger.batch(el.querySelectorAll('[data-reveal]'), {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => gsap.from(batch, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }),
      })

      el.querySelectorAll<HTMLElement>('[data-reveal-stagger]').forEach((group) => {
        gsap.from(group.children, {
          scrollTrigger: { trigger: group, start: 'top 85%', once: true },
          y: 48, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.07,
        })
      })

      el.querySelectorAll<HTMLElement>('[data-count]').forEach((node) => {
        const target = Number(node.dataset.count)
        const state = { v: 0 }
        gsap.to(state, {
          v: target, duration: 1.6, ease: 'power3.out',
          scrollTrigger: { trigger: node, start: 'top 90%', once: true },
          onUpdate: () => { node.textContent = String(Math.round(state.v)) },
        })
      })
    }, el)

    if (reduce || !finePointer()) return

    el.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((btn) => {
      on(btn, 'pointermove', (e) => {
        const r = btn.getBoundingClientRect()
        gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: 'power3.out' })
      })
      on(btn, 'pointerleave', () => gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' }))
    })

    // Delegação: vale também para cards que entram depois (ex.: filtro das ferramentas).
    let current: HTMLElement | null = null
    const release = (card: HTMLElement | null) => {
      if (card?.hasAttribute('data-tilt')) gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'power3.out' })
    }
    on(el, 'pointermove', (e) => {
      const card = (e.target as Element).closest<HTMLElement>('.spotlight')
      if (card !== current) { release(current); current = card }
      if (!card) return
      const r = card.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      card.style.setProperty('--x', `${x}px`)
      card.style.setProperty('--y', `${y}px`)
      if (card.hasAttribute('data-tilt')) {
        gsap.to(card, { rotateY: (x / r.width - 0.5) * 6, rotateX: -(y / r.height - 0.5) * 6, transformPerspective: 900, duration: 0.5, ease: 'power2.out' })
      }
    })
    on(el, 'pointerleave', () => { release(current); current = null })
  })

  onBeforeUnmount(() => {
    ctx?.revert()
    cleanups.forEach((fn) => fn())
  })
}
