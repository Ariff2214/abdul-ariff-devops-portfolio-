import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { navSections, profile } from '../data/profile'
import { MOTION_EASE } from '../lib/motion'
import { scrollToHash } from '../lib/scroll'

export default function Navbar({ entered = true }) {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const toggleRef = useRef(null)
  const panelRef = useRef(null)

  const handleMobileNavigate = (id) => {
    setOpen(false)
    // The body is locked while the panel is open; scroll once React unlocks it.
    window.setTimeout(() => scrollToHash(`#${id}`), 80)
  }

  useEffect(() => {
    const targets = navSections
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (!visible.length) return
        visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        setActive(visible[0].target.id)
      },
      { rootMargin: '-72px 0px -55% 0px', threshold: 0 },
    )

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return undefined

    document.body.classList.add('is-locked')

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }

    const onPointerDown = (event) => {
      if (panelRef.current?.contains(event.target) || toggleRef.current?.contains(event.target)) return
      setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.body.classList.remove('is-locked')
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  const headerMotion = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: -28 },
        animate: { opacity: entered ? 1 : 0, y: entered ? 0 : -28 },
        transition: { duration: 0.58, delay: entered ? 0.02 : 0, ease: MOTION_EASE },
      }

  return (
    <motion.header className="navbar" {...headerMotion}>
      <div className="container-shell navbar__inner">
        <a className="navbar__brand" href="#home">
          <span className="navbar__mark">{profile.initials}</span>
          <span className="navbar__name">{profile.name}</span>
          <span className="visually-hidden"> — back to top</span>
        </a>

        <nav aria-label="Primary">
          <ul className="navbar__links">
            {navSections.map(({ id, label }) => {
              const current = active === id
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="navbar__link"
                    aria-current={current ? 'location' : undefined}
                  >
                    {label}
                    {current && (
                      <motion.span
                        layoutId="navbar-underline"
                        className="navbar__link-underline"
                        aria-hidden="true"
                        transition={{ duration: 0.3, ease: MOTION_EASE }}
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <a
          className="navbar__resume"
          href={profile.resumePath}
          download={profile.resumeFileName}
        >
          <Download size={15} aria-hidden="true" />
          Download Resume
        </a>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          ref={toggleRef}
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="navbar__mobile"
            id="mobile-navigation"
            ref={panelRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
          >
            <nav aria-label="Mobile">
              <ul className="navbar__mobile-list">
                {navSections.map(({ id, label }) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="navbar__mobile-link"
                      aria-current={active === id ? 'location' : undefined}
                      onClick={() => handleMobileNavigate(id)}
                    >
                      {label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    className="navbar__mobile-link navbar__mobile-resume"
                    href={profile.resumePath}
                    download={profile.resumeFileName}
                  >
                    <Download size={16} aria-hidden="true" />
                    Download Resume
                  </a>
                </li>
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
