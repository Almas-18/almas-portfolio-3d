import { useRef } from 'react'
import { ExternalLink } from 'lucide-react'
import { Github } from './BrandIcons'
import { projects } from '../data/content'
import { useReveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import TiltCard from './TiltCard'

function Preview({ p }) {
  const [a, b] = p.accent
  if (p.image) return <img src={p.image} alt={`${p.title} preview`} loading="lazy" className="h-44 w-full rounded-xl object-cover" />
  return (
    <div className="relative h-44 overflow-hidden rounded-xl border border-white/10" style={{ background: `linear-gradient(135deg, ${a}33, ${b}22 60%, #0b0b14)` }} role="img" aria-label={`${p.title} preview`}>
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-black/30 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-red-400/70" />
        <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
        <span className="h-2 w-2 rounded-full bg-green-400/70" />
        <span className="ml-3 h-3 w-1/2 rounded bg-white/10" />
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        <div className="col-span-3 h-10 rounded-md" style={{ background: `linear-gradient(90deg, ${a}, ${b})`, opacity: 0.85 }} />
        <div className="h-14 rounded-md bg-white/10" />
        <div className="h-14 rounded-md bg-white/10" />
        <div className="h-14 rounded-md bg-white/10" />
      </div>
      <span className="absolute bottom-2 right-3 font-display text-3xl font-extrabold text-white/10">{p.title.split(' ').map((w) => w[0]).join('').slice(0, 3)}</span>
    </div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  useReveal(ref)
  return (
    <section id="projects" ref={ref} className="section">
      <SectionHeading title="Projects" sub="Things I've built, from IoT systems to React web apps." />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <div key={p.title} className={`reveal ${i === 0 ? 'lg:col-span-2' : ''}`}>
            <TiltCard className="flex h-full flex-col p-5">
              <Preview p={p} />
              <h3 className="mt-5 font-display text-xl font-semibold text-white">{p.title}</h3>
              <p className="mt-2 flex-1 text-slate-400">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
              {(p.github || p.live) && (
                <div className="mt-5 flex gap-3">
                  {p.github && (
                    <a className="btn-ghost !px-4 !py-2" href={p.github} target="_blank" rel="noreferrer noopener">
                      <Github size={15} /> GitHub
                    </a>
                  )}
                  {p.live && (
                    <a className="btn-primary !px-4 !py-2" href={p.live} target="_blank" rel="noreferrer noopener">
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  )}
                </div>
              )}
            </TiltCard>
          </div>
        ))}
      </div>
    </section>
  )
}
