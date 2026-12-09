import { useLayoutEffect, useRef } from 'react'
import { Briefcase } from 'lucide-react'
import { experience } from '../data/content'
import { gsap } from '../lib/gsap'
import { useReveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import TiltCard from './TiltCard'

export default function Experience() {
  const ref = useRef(null)
  useReveal(ref)

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.tl-line', { scaleY: 0 }, { scaleY: 1, ease: 'none', transformOrigin: 'top', scrollTrigger: { trigger: '.tl', start: 'top 70%', end: 'bottom 70%', scrub: true } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={ref} className="section">
      <SectionHeading title="Experience" />
      <div className="tl relative pl-8 md:pl-12">
        <div aria-hidden className="absolute bottom-2 left-[11px] top-2 w-px bg-white/10 md:left-[19px]" />
        <div aria-hidden className="tl-line absolute bottom-2 left-[11px] top-2 w-px md:left-[19px]" style={{ background: 'linear-gradient(#8b5cf6,#38bdf8)' }} />
        <div className="space-y-8">
          {experience.map((e) => (
            <div key={e.company} className="reveal relative">
              <span className="absolute -left-8 top-7 flex h-6 w-6 items-center justify-center rounded-full border border-violet-400 bg-ink md:-left-12 md:h-10 md:w-10">
                <Briefcase size={14} className="text-violet-400" />
              </span>
              <TiltCard className="p-6 md:p-8" max={4}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">{e.role}</h3>
                    <p className="text-grad font-display font-semibold">{e.company}</p>
                  </div>
                  <span className="chip">{e.period}</span>
                </div>
                <ul className="mt-5 space-y-2 text-slate-300">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-400" />
                      {p}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
