import { useRef } from 'react'
import { GraduationCap } from 'lucide-react'
import { about } from '../data/content'
import { useReveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import TiltCard from './TiltCard'

export default function About() {
  const ref = useRef(null)
  useReveal(ref)
  return (
    <section id="about" ref={ref} className="section">
      <SectionHeading title="About me" />
      <div className="grid gap-8 md:grid-cols-[1.3fr_1fr]">
        <p className="reveal text-xl leading-relaxed text-slate-300 md:text-2xl md:leading-relaxed">{about.text}</p>
        <div className="reveal">
          <TiltCard className="p-7">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: 'linear-gradient(135deg,#8b5cf6,#0ea5e9)' }}>
                <GraduationCap size={22} />
              </span>
              <h3 className="font-display text-lg font-semibold text-white">Education</h3>
            </div>
            <ul className="space-y-1.5 text-slate-300">
              {about.education.map((e, i) => (
                <li key={e} className={i === 0 ? 'font-semibold text-white' : ''}>{e}</li>
              ))}
            </ul>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
              <div>
                <dt className="text-sm text-slate-500">Graduation</dt>
                <dd className="font-display text-2xl font-bold text-grad">{about.graduation}</dd>
              </div>
              <div>
                <dt className="text-sm text-slate-500">CGPA</dt>
                <dd className="font-display text-2xl font-bold text-grad">{about.cgpa}</dd>
              </div>
            </dl>
          </TiltCard>
        </div>
      </div>
    </section>
  )
}
