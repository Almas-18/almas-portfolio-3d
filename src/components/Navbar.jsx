import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav, profile } from '../data/content'
import { scrollToId } from '../lib/smooth'

export default function Navbar({ ready }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    nav.forEach((n) => {
      const el = document.getElementById(n.id)
      el && io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  const go = (id) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled ? 'glass border-x-0 border-t-0' : ''}`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4" aria-label="Main">
        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="font-display text-sm font-semibold uppercase tracking-wide text-white">
          {profile.name}
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((n) => {
            const isContact = n.id === 'contact'
            return (
              <li key={n.id}>
                <button
                  onClick={() => go(n.id)}
                  className={`relative rounded-lg px-4 py-2 text-sm transition ${
                    isContact ? 'glass ml-2 text-white hover:border-violet-400' : active === n.id ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {n.label}
                  {!isContact && active === n.id && (
                    <motion.span layoutId="nav-dot" className="absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full" style={{ background: 'linear-gradient(90deg,#8b5cf6,#38bdf8)' }} />
                  )}
                </button>
              </li>
            )
          })}
        </ul>

        <button className="glass rounded-lg p-2 md:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass mx-4 mb-3 overflow-hidden rounded-2xl md:hidden"
          >
            {nav.map((n) => (
              <li key={n.id}>
                <button onClick={() => go(n.id)} className="w-full px-5 py-3.5 text-left text-slate-200 hover:bg-white/5">
                  {n.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
