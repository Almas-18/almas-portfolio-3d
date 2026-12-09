import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ScrollTrigger } from './lib/gsap'
import { initSmoothScroll, stopScroll } from './lib/smooth'
import { usePointerTracking } from './hooks/usePointer'
import Loader from './components/Loader'
import ParticleField from './components/ParticleField'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [ready, setReady] = useState(false)
  usePointerTracking()

  useEffect(() => initSmoothScroll(), [])
  useEffect(() => {
    stopScroll(!ready)
    if (ready) requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [ready])

  return (
    <>
      <AnimatePresence>{!ready && <Loader key="loader" onDone={() => setReady(true)} />}</AnimatePresence>
      <ParticleField />
      <ScrollProgress />
      <Navbar ready={ready} />
      <main>
        <Hero ready={ready} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
