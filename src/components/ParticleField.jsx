import { useEffect, useRef } from 'react'
import { pointer } from '../hooks/usePointer'

export default function ParticleField() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, dpr, parts, raf

    const init = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(w < 768 ? 35 : 90, Math.floor(w / 14))
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.15,
        vy: -Math.random() * 0.25 - 0.05,
        c: Math.random() > 0.5 ? '167,139,250' : '56,189,248',
        d: Math.random() * 0.8 + 0.2,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const px = (pointer.x / w - 0.5) * 20
      const py = (pointer.y / h - 0.5) * 20
      for (const p of parts) {
        p.x += p.vx
        p.y += p.vy
        if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w }
        if (p.x < -5) p.x = w + 5
        if (p.x > w + 5) p.x = -5
        ctx.beginPath()
        ctx.arc(p.x + px * p.d, p.y + py * p.d, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.c},${0.25 + p.d * 0.5})`
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }

    init()
    if (reduce) draw(), cancelAnimationFrame(raf)
    else draw()
    const onResize = () => init()
    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduce) draw()
    }
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-ink">
        <div className="absolute -left-40 top-[-10%] h-[620px] w-[620px] rounded-full bg-violet-600/20 blur-[140px]" />
        <div className="absolute -right-40 top-[30%] h-[560px] w-[560px] rounded-full bg-electric-500/15 blur-[140px]" />
        <div className="absolute bottom-[-15%] left-[25%] h-[480px] w-[480px] rounded-full bg-violet-500/10 blur-[140px]" />
      </div>
      <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />
    </>
  )
}
