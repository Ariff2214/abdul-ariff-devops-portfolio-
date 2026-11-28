import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { profile } from '../data/profile'
import { MOTION_EASE } from '../lib/motion'

const INTRO_KEY = 'aa-intro-seen'

// Tweak point: INTRO_MS is the dark logo/progress phase; CURTAIN_MS is the
// split reveal. Total intro is ~2.6s before the hero sequence begins.
const INTRO_MS = 2000
const CURTAIN_MS = 620

const TERMINAL_LINES = [
  { at: 220, text: '$ initializing portfolio...' },
  { at: 1180, text: '$ deploying... ✔ ready' },
]
const TYPE_STEP_MS = 24

function shouldPlay() {
  if (typeof window === 'undefined') return false
  try {
    if (window.sessionStorage.getItem(INTRO_KEY) === '1') return false
  } catch {
    return false
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    try {
      window.sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      // Storage can be blocked; the intro still stays skipped this session.
    }
    return false
  }
  return true
}

export default function Loader({ onComplete }) {
  const [visible, setVisible] = useState(shouldPlay)
  const [exiting, setExiting] = useState(false)
  const [typedLines, setTypedLines] = useState(['', ''])
  const progress = useMotionValue(0)
  const fillScale = useTransform(progress, [0, 100], [0, 1])
  const counterRef = useRef(null)
  const completedRef = useRef(false)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  const complete = useCallback(() => {
    if (completedRef.current) return
    completedRef.current = true
    try {
      window.sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      // Storage can be blocked; the intro still will not replay this mount.
    }
    onCompleteRef.current?.()
  }, [])

  useEffect(() => {
    if (!visible) {
      complete()
      return undefined
    }

    document.body.classList.add('is-locked')
    document.body.dataset.loaderLock = 'true'

    let frame = 0
    let holdTimer
    let doneTimer
    const typeTimers = []
    const start = performance.now()

    TERMINAL_LINES.forEach((line, lineIndex) => {
      line.text.split('').forEach((_, characterIndex) => {
        const timer = window.setTimeout(() => {
          setTypedLines((current) =>
            current.map((value, index) =>
              index === lineIndex ? line.text.slice(0, characterIndex + 1) : value,
            ),
          )
        }, line.at + characterIndex * TYPE_STEP_MS)
        typeTimers.push(timer)
      })
    })

    const tick = (now) => {
      // The first rAF timestamp can predate the effect's performance.now().
      const elapsed = Math.min(Math.max((now - start) / INTRO_MS, 0), 1)
      const eased = 1 - Math.pow(1 - elapsed, 3)
      progress.set(eased * 100)

      if (counterRef.current) {
        counterRef.current.textContent = String(Math.round(eased * 100)).padStart(2, '0')
      }

      if (elapsed < 1) {
        frame = window.requestAnimationFrame(tick)
        return
      }

      holdTimer = window.setTimeout(() => setExiting(true), 80)
      doneTimer = window.setTimeout(() => {
        setVisible(false)
        complete()
      }, 80 + CURTAIN_MS)
    }

    frame = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(holdTimer)
      window.clearTimeout(doneTimer)
      typeTimers.forEach((timer) => window.clearTimeout(timer))
      if (document.body.dataset.loaderLock === 'true') {
        document.body.classList.remove('is-locked')
        delete document.body.dataset.loaderLock
      }
    }
  }, [visible, progress, complete])

  if (!visible) return null

  const strokeTransition = (delay) => ({
    duration: 0.85,
    delay,
    ease: MOTION_EASE,
  })

  return (
    <motion.div className="loader" aria-hidden="true">
      <motion.div
        className="loader__curtain loader__curtain--top"
        initial={{ y: 0 }}
        animate={{ y: exiting ? '-100%' : '0%' }}
        transition={{ duration: CURTAIN_MS / 1000, ease: MOTION_EASE }}
      />
      <motion.div
        className="loader__curtain loader__curtain--bottom"
        initial={{ y: 0 }}
        animate={{ y: exiting ? '100%' : '0%' }}
        transition={{ duration: CURTAIN_MS / 1000, ease: MOTION_EASE }}
      />

      <motion.div
        className="loader__inner"
        initial={{ opacity: 0, y: 10 }}
        animate={{
          opacity: exiting ? 0 : 1,
          y: exiting ? -10 : 0,
          scale: exiting ? 0.98 : 1,
        }}
        transition={{ duration: exiting ? 0.28 : 0.45, ease: MOTION_EASE }}
      >
        <svg className="loader__logo" viewBox="0 0 120 64" role="presentation">
          <defs>
            <linearGradient id="loader-stroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4da3ff" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          {[
            { d: 'M8 56 L30 8 L52 56', delay: 0.08 },
            { d: 'M17 38 H43', delay: 0.42 },
            { d: 'M66 56 L88 8 L110 56', delay: 0.22 },
            { d: 'M75 38 H101', delay: 0.56 },
          ].map((path) => (
            <motion.path
              key={path.d}
              d={path.d}
              pathLength={1}
              initial={{ pathLength: 0, opacity: 0.2 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={strokeTransition(path.delay)}
              fill="none"
              stroke="url(#loader-stroke)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </svg>

        <p className="loader__name">{profile.name}</p>

        <div className="loader__rail">
          <motion.div className="loader__fill" style={{ scaleX: fillScale }} />
        </div>

        <div className="loader__terminal">
          {typedLines.map((line, index) => (
            <p key={TERMINAL_LINES[index].text}>
              <span>{line}</span>
              {index === 1 && line && <span className="loader__caret" />}
            </p>
          ))}
        </div>

        <span className="loader__counter" ref={counterRef}>00</span>
      </motion.div>
    </motion.div>
  )
}
