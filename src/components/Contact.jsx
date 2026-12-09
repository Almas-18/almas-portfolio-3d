import { useRef, useState } from 'react'
import { Mail, Send } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { links } from '../data/content'
import { useReveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import TiltCard from './TiltCard'

export default function Contact() {
  const ref = useRef(null)
  useReveal(ref)
  const [f, setF] = useState({ name: '', message: '' })

  const cards = [
    { label: 'Email', value: links.email, href: `mailto:${links.email}`, Icon: Mail },
    { label: 'LinkedIn', value: links.linkedin.replace('https://www.', ''), href: links.linkedin, Icon: Linkedin },
    { label: 'GitHub', value: links.github.replace('https://', ''), href: links.github, Icon: Github },
  ]

  const send = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${f.name || 'a visitor'}`)
    const body = encodeURIComponent(f.message)
    window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" ref={ref} className="section">
      <SectionHeading title="Let's work together" sub="Open to frontend, full-stack, Python and data roles. Say hello." />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          {cards.map(({ label, value, href, Icon }) => (
            <a key={label} href={href} target={label === 'Email' ? undefined : '_blank'} rel="noreferrer noopener" className="reveal block">
              <TiltCard className="flex items-center gap-4 p-5" max={5}>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: 'linear-gradient(135deg,#8b5cf6,#0ea5e9)' }}>
                  <Icon size={22} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-slate-500">{label}</span>
                  <span className="block truncate font-display font-semibold text-white">{value}</span>
                </span>
              </TiltCard>
            </a>
          ))}
        </div>

        <form onSubmit={send} className="reveal glass space-y-4 rounded-2xl p-6 md:p-8">
          <label className="block">
            <span className="mb-1.5 block text-sm text-slate-400">Your name</span>
            <input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-600 outline-none transition focus:border-violet-400" placeholder="Jane Doe" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm text-slate-400">Message</span>
            <textarea required rows={5} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-600 outline-none transition focus:border-violet-400" placeholder="Tell me about the role or project" />
          </label>
          <button type="submit" className="btn-primary w-full justify-center">
            <Send size={16} /> Send message
          </button>
          <p className="text-center text-xs text-slate-500">Opens your email app with the message ready to send.</p>
        </form>
      </div>
    </section>
  )
}
