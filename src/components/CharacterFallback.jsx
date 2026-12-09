import { useEffect, useRef } from 'react'
import { pointer } from '../hooks/usePointer'

/** Lightweight 2D (SVG) version for phones / no-WebGL. Eyes and head tilt follow the cursor or touch. */
export default function CharacterFallback() {
  const wrap = useRef(null)
  const headRef = useRef(null)
  const eyes = useRef([])
  const lids = useRef([])

  useEffect(() => {
    let raf
    let x = 0
    let y = 0
    let next = 2
    let blinkT = -1
    const start = performance.now()
    const loop = (now) => {
      const t = (now - start) / 1000
      const r = wrap.current?.getBoundingClientRect()
      let tx = Math.sin(t * 0.5) * 0.4
      let ty = Math.sin(t * 0.3) * 0.1
      if (r && now - pointer.last < 3500) {
        tx = Math.max(-1, Math.min(1, (pointer.x - (r.left + r.width / 2)) / (window.innerWidth * 0.5)))
        ty = Math.max(-1, Math.min(1, (pointer.y - (r.top + r.height * 0.3)) / (window.innerHeight * 0.5)))
      }
      x += (tx - x) * 0.08
      y += (ty - y) * 0.08
      if (headRef.current) {
        headRef.current.style.transform = `translate(${x * 10}px, ${y * 5 + Math.sin(t * 1.7) * 2}px) rotate(${x * 4}deg)`
      }
      eyes.current.forEach((e) => e && (e.style.transform = `translate(${x * 5}px, ${y * 4}px)`))
      if (blinkT < 0 && t > next) blinkT = t
      let s = 1
      if (blinkT >= 0) {
        const p = (t - blinkT) / 0.16
        s = p < 1 ? 1 - Math.sin(p * Math.PI) * 0.95 : 1
        if (p >= 1) {
          blinkT = -1
          next = t + 2.4 + Math.random() * 3
        }
      }
      lids.current.forEach((l) => l && (l.style.transform = `scaleY(${s})`))
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const eye = (cx, i) => (
    <g ref={(el) => (lids.current[i] = el)} style={{ transformOrigin: `${cx}px 178px`, transformBox: 'view-box' }}>
      <ellipse cx={cx} cy="178" rx="19" ry="23" fill="#fff" />
      <g ref={(el) => (eyes.current[i] = el)}>
        <ellipse cx={cx} cy="180" rx="13" ry="17" fill="#7a4a2a" />
        <ellipse cx={cx} cy="180" rx="11" ry="15" fill="#5b3a8c" />
        <ellipse cx={cx} cy="181" rx="6" ry="9" fill="#0a0610" />
        <circle cx={cx - 4} cy="173" r="3.2" fill="#fff" />
      </g>
      <path d={`M${cx - 20} 168 Q${cx} 150 ${cx + 20} 168`} stroke="#1a0f0a" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  )

  return (
    <div ref={wrap} className="mx-auto flex h-full w-full max-w-[320px] items-center justify-center" role="img" aria-label="Illustration of Almas">
      <svg viewBox="0 0 300 420" className="h-full max-h-[420px] w-full drop-shadow-[0_0_40px_rgba(139,92,246,0.45)]">
        <defs>
          <radialGradient id="glow" cx="50%" cy="40%" r="60%">
            <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.35" />
            <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="150" cy="210" r="150" fill="url(#glow)" />
        {/* hair back */}
        <path d="M70 160 Q60 330 95 360 L205 360 Q240 330 230 160 Z" fill="#2a1810" />
        {/* body */}
        <path d="M80 420 L80 330 Q80 290 120 282 L180 282 Q220 290 220 330 L220 420 Z" fill="#8b909d" />
        <path d="M128 282 L150 340 L172 282 Z" fill="#f6f6fb" />
        <path d="M120 282 L150 345 L136 285 Z M180 282 L150 345 L164 285 Z" fill="#6e7380" />
        <g ref={headRef} style={{ transformOrigin: '150px 270px' }}>
          <rect x="136" y="240" width="28" height="50" rx="10" fill="#f3c7aa" />
          <ellipse cx="150" cy="180" rx="78" ry="82" fill="#f3c7aa" />
          <path d="M70 175 Q68 80 150 78 Q232 80 230 175 Q214 128 150 122 Q86 128 70 175Z" fill="#2a1810" />
          <path d="M72 170 Q60 250 80 310 Q96 300 92 240 Q90 200 84 170Z M228 170 Q240 250 220 310 Q204 300 208 240 Q210 200 216 170Z" fill="#2a1810" />
          {eye(118, 0)}
          {eye(182, 1)}
          <ellipse cx="96" cy="212" rx="14" ry="8" fill="#ff8fa3" opacity="0.35" />
          <ellipse cx="204" cy="212" rx="14" ry="8" fill="#ff8fa3" opacity="0.35" />
          <path d="M135 228 Q150 242 165 228" stroke="#b5505e" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  )
}
