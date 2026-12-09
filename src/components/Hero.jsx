import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Mail, Sparkles } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { gsap } from '../lib/gsap'
import { hasWebGL, useIsMobile } from '../hooks/usePointer'
import { links, profile } from '../data/content'
import { scrollToId } from '../lib/smooth'
import CharacterFallback from './CharacterFallback'

const Character3D = lazy(() => import('./Character3D'))

const Letters = ({ text }) =>
  text.split('').map((c, i) => (
    <span key={i} className="char inline-block" style={{ whiteSpace: 'pre' }}>
      {c}
    </span>
  ))

export default function Hero({ ready }) {
  const root = useRef(null)
  const isMobile = useIsMobile()
  const [webgl] = useState(hasWebGL)
  const use3D = webgl && !isMobile

  useEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from('.hello', { y: 20, opacity: 0, duration: 0.7 })
        .from('.char', { yPercent: 110, opacity: 0, rotateX: -60, duration: 0.9, stagger: 0.035 }, '-=0.3')
        .from('.dot', { scale: 0, duration: 0.5, ease: 'back.out(3)' }, '-=0.4')
        .from('.role', { y: 16, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.4')
        .from('.hero-fade', { y: 20, opacity: 0, duration: 0.7, stagger: 0.1 }, '-=0.3')
        .from('.stage', { opacity: 0, scale: 0.92, duration: 1.2 }, 0.2)
      // subtle scroll parallax on the glow behind the character
      gsap.to('.stage-glow', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [ready])

  const socials = [
    { href: links.github, label: 'GitHub', Icon: Github },
    { href: links.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: `mailto:${links.email}`, label: 'Email', Icon: Mail },
  ]

  return (
    <section id="top" ref={root} className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 px-6 md:grid-cols-[1.15fr_1fr]">
        <div className="relative z-10 order-2 md:order-1">
          <p className="hello font-display text-sm tracking-widest text-slate-300 sm:text-base">
            HELLO <span aria-hidden>👋</span>, I&apos;M
          </p>

          <h1 className="mt-3 font-display text-[clamp(2.6rem,7.2vw,5.6rem)] font-extrabold leading-[0.98] tracking-tight text-white" aria-label={profile.name}>
            <span aria-hidden className="block overflow-hidden pb-1" style={{ perspective: 600 }}>
              <Letters text="ALMAS" />
            </span>
            <span aria-hidden className="block overflow-hidden pb-2" style={{ perspective: 600 }}>
              <Letters text="BAGWAN" />
              <span className="dot ml-1 inline-block h-[0.16em] w-[0.16em] rounded-full align-baseline" style={{ background: 'linear-gradient(135deg,#8b5cf6,#38bdf8)', boxShadow: '0 0 24px #8b5cf6' }} />
            </span>
          </h1>

          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-sm text-slate-300 sm:text-base">
            {profile.roles.map((r, i) => (
              <span key={r} className="role flex items-center gap-3">
                {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-violet-400" />}
                <span className={i === 0 ? 'text-white' : ''}>{r}</span>
              </span>
            ))}
          </p>

          <p className="hero-fade mt-4 max-w-md text-lg text-slate-400">{profile.tagline}</p>

          <div className="hero-fade mt-8 flex flex-wrap gap-3">
            <button className="btn-primary" onClick={() => scrollToId('projects')}>
              <Sparkles size={16} /> Explore My Work
            </button>
            <a className="btn-ghost" href={profile.resume} download>
              <Download size={16} /> Download Resume
            </a>
            <button className="btn-ghost" onClick={() => scrollToId('contact')}>
              <Mail size={16} /> Contact Me
            </button>
          </div>

          <div className="hero-fade mt-8 flex flex-wrap items-center gap-4">
            <div className="flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={label === 'Email' ? undefined : '_blank'}
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="glass flex h-11 w-11 items-center justify-center rounded-lg text-slate-200 transition hover:-translate-y-1 hover:border-violet-400 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-slate-200">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inset-0 animate-pulseDot rounded-full bg-emerald-400" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              Open to Opportunities
            </span>
          </div>
        </div>

        <div className="stage relative order-1 h-[340px] sm:h-[460px] md:order-2 md:h-[min(78vh,680px)]">
          <div className="stage-glow absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-[90px]" style={{ background: 'radial-gradient(circle,#8b5cf6 0%,#0ea5e9 55%,transparent 75%)' }} />
          <div className="absolute inset-0">
            {use3D ? (
              <Suspense fallback={null}>
                <Character3D modelUrl={profile.characterModel} />
              </Suspense>
            ) : (
              <CharacterFallback />
            )}
          </div>
          <motion.p initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 2.4 }} className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-slate-500">
            {use3D ? 'Move your cursor. She is watching.' : 'Tap or move around. She follows.'}
          </motion.p>
        </div>
      </div>
    </section>
  )
}
