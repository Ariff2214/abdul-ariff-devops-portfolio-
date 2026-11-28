import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import CustomCursor from './components/CustomCursor'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Education from './sections/Education'
import Certifications from './sections/Certifications'
import Journey from './sections/Journey'
import Contact from './sections/Contact'
import { scrollToHash, setLenis } from './lib/scroll'

function targetFor(hash) {
  if (!hash || hash === '#') return null
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)))
  } catch {
    return null
  }
}

export default function App() {
  const [entered, setEntered] = useState(false)
  const lenisRef = useRef(null)
  const enteredRef = useRef(false)

  const handleIntroComplete = useCallback(() => setEntered(true), [])

  useEffect(() => {
    enteredRef.current = entered
  }, [entered])

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  // Lenis is disabled under reduced motion. Body lock changes (loader + mobile
  // menu) stop/start it so background scroll never escapes an overlay.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.1,
    })
    lenisRef.current = lenis
    setLenis(lenis)

    let frame = 0
    const raf = (time) => {
      lenis.raf(time)
      frame = window.requestAnimationFrame(raf)
    }
    frame = window.requestAnimationFrame(raf)

    const syncLock = () => {
      if (document.body.classList.contains('is-locked') || !enteredRef.current) {
        lenis.stop()
      } else {
        lenis.start()
      }
    }
    syncLock()

    const observer = new MutationObserver(syncLock)
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] })

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      lenis.destroy()
      lenisRef.current = null
      setLenis(null)
    }
  }, [])

  useEffect(() => {
    if (entered && lenisRef.current && !document.body.classList.contains('is-locked')) {
      lenisRef.current.start()
    }
  }, [entered])

  useEffect(() => {
    let cancelled = false

    // React mounts after the browser's initial fragment scroll, so deep links
    // must be scrolled once content exists, fonts have settled, and the loader
    // has released the lock.
    const scrollToInitialHash = async () => {
      let attempts = 0
      while (
        (!enteredRef.current || document.body.classList.contains('is-locked')) &&
        attempts++ < 60
      ) {
        await new Promise((resolve) => window.setTimeout(resolve, 100))
      }
      if (cancelled || !location.hash) return

      try {
        await Promise.race([
          document.fonts?.ready ?? Promise.resolve(),
          new Promise((resolve) => window.setTimeout(resolve, 1500)),
        ])
      } catch {
        // Font loading is best-effort; the anchor still works without it.
      }

      if (cancelled) return
      scrollToHash(location.hash, { immediate: true })
      window.requestAnimationFrame(() => {
        if (!cancelled) scrollToHash(location.hash, { immediate: true })
      })
    }
    void scrollToInitialHash()

    // Native clicks do not fire hashchange when the target hash is already set.
    // Routing every in-page anchor through Lenis keeps both cases consistent.
    const onAnchorClick = (event) => {
      const element = event.target instanceof Element ? event.target : null
      const link = element?.closest('a[href^="#"]')
      const href = link?.getAttribute('href')
      if (!link || !href || !targetFor(href)) return

      event.preventDefault()
      scrollToHash(href, { updateHash: true })
    }
    document.addEventListener('click', onAnchorClick)

    return () => {
      cancelled = true
      document.removeEventListener('click', onAnchorClick)
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Loader onComplete={handleIntroComplete} />
      <CustomCursor />
      <ScrollProgress />
      <Navbar entered={entered} />
      <main id="main">
        <Hero entered={entered} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
