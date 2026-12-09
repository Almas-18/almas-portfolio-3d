import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'

// Fades/slides `.reveal` children into view as they enter the viewport.
export function useReveal(scope, selector = '.reveal') {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const els = gsap.utils.toArray(selector)
      gsap.set(els, { opacity: 0, y: 44 })
      ScrollTrigger.batch(els, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, overwrite: true }),
      })
    }, scope)
    return () => ctx.revert()
  }, [scope, selector])
}
