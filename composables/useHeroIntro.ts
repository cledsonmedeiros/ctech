import { gsap } from 'gsap'
import type { Ref } from 'vue'

// Entrada do hero (selo, título em linhas, subtítulo, botões, números).
// Com prefers-reduced-motion não anima: tudo já aparece no lugar.
export function useHeroIntro(root: Ref<HTMLElement | null>) {
  let ctx: gsap.Context | undefined

  onMounted(() => {
    if (!root.value || prefersReducedMotion()) return
    ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from('[data-anim="eyebrow"]', { y: 20, opacity: 0, duration: 0.8 })
        .from('[data-anim="line"]', { yPercent: 110, opacity: 0, rotateX: -60, transformOrigin: '50% 100%', stagger: 0.12, duration: 1.2 }, '-=0.5')
        .from('[data-anim="sub"]', { y: 24, opacity: 0, duration: 1 }, '-=0.8')
        .from('[data-anim="cta"] > *', { y: 20, opacity: 0, stagger: 0.08, duration: 0.8 }, '-=0.7')
        .from('[data-anim="stats"] > *', { y: 16, opacity: 0, stagger: 0.08, duration: 0.8 }, '-=0.6')
    }, root.value)
  })

  onBeforeUnmount(() => ctx?.revert())
}
