import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Loader({ onDone }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    const start = performance.now()
    const dur = 1700
    let raf
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1)
      setN(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 350)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
    >
      <div className="relative flex h-32 w-32 items-center justify-center">
        <div className="absolute inset-0 animate-orbit rounded-full border border-transparent" style={{ borderTopColor: '#8b5cf6', borderRightColor: '#38bdf8' }} />
        <div className="absolute inset-3 animate-orbit-rev rounded-full border border-transparent" style={{ borderBottomColor: '#a78bfa', borderLeftColor: '#0ea5e9' }} />
        <span className="font-display text-3xl font-extrabold text-grad">AB</span>
      </div>
      <p className="mt-8 font-display text-sm text-slate-400">Loading portfolio</p>
      <div className="mt-3 h-[3px] w-48 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full" style={{ width: `${n}%`, background: 'linear-gradient(90deg,#8b5cf6,#38bdf8)' }} />
      </div>
      <p className="mt-3 font-display text-xs tabular-nums text-slate-500">{n}%</p>
    </motion.div>
  )
}
