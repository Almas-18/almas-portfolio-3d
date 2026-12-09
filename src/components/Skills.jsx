import { useRef } from 'react'
import { skills } from '../data/content'
import { useReveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import TiltCard from './TiltCard'

const orbit = ['Python', 'React', 'JavaScript', 'SQL', 'Git', 'Tailwind']

function Orbit() {
  return (
    <div className="reveal relative mx-auto hidden aspect-square w-full max-w-[340px] lg:block" aria-hidden>
      <div className="absolute inset-[18%] rounded-full border border-white/10" />
      <div className="absolute inset-0 rounded-full border border-dashed border-white/10" />
      <div className="absolute inset-[34%] flex items-center justify-center rounded-full glass">
        <span className="font-display text-2xl font-extrabold text-grad">&lt;/&gt;</span>
      </div>
      <div className="absolute inset-0 animate-orbit">
        {orbit.map((o, i) => (
          <div key={o} className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transform: `rotate(${(360 / orbit.length) * i}deg) translateY(-170px)` }}>
            <div style={{ transform: `rotate(${-(360 / orbit.length) * i}deg)` }}>
              <div className="animate-orbit-rev">
                <span className="glass -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold text-white" style={{ display: 'inline-block', boxShadow: '0 0 18px -4px #8b5cf6' }}>
                  {o}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  useReveal(ref)
  const strip = [...skills.flatMap((s) => s.items), ...skills.flatMap((s) => s.items)]
  return (
    <section id="skills" ref={ref} className="section">
      <SectionHeading title="Skills" sub="The languages, frameworks and tools I use to build things." />
      <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.6fr]">
        <Orbit />
        <div className="grid gap-5 sm:grid-cols-2">
          {skills.map(({ title, icon: Icon, items }, i) => (
            <div key={title} className={`reveal ${i === 2 ? 'sm:col-span-2' : ''}`}>
              <TiltCard className="h-full p-6">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-electric-400">
                    <Icon size={20} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((it) => (
                    <span key={it} className="chip cursor-default">{it}</span>
                  ))}
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden className="reveal mt-16 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
        <div className="flex w-max animate-marquee gap-10 font-display text-3xl font-bold text-white/10 md:text-5xl">
          {strip.map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
