import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], [data-cursor="grow"]'
const RING_SPRING = { stiffness: 420, damping: 32, mass: 0.4 }

/**
 * Dot + trailing ring cursor. Mounts only on fine pointers and never replaces
 * keyboard focus styles or text-input carets.
 */
export default function CustomCursor() {
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, RING_SPRING)
  const ringY = useSpring(y, RING_SPRING)
  const visibleRef = useRef(false)

  useEffect(() => {
    if (reduceMotion || !window.matchMedia('(pointer: fine)').matches) return undefined

    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    let frame = 0
    let latest = { x: -100, y: -100 }

    const onPointerMove = (event) => {
      latest = { x: event.clientX, y: event.clientY }
      const element = event.target instanceof Element ? event.target : null
      root.classList.toggle('cursor-active', Boolean(element?.closest(INTERACTIVE_SELECTOR)))

      if (!visibleRef.current) {
        visibleRef.current = true
        setVisible(true)
      }

      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        x.set(latest.x)
        y.set(latest.y)
      })
    }

    const onPointerLeave = () => {
      visibleRef.current = false
      setVisible(false)
      root.classList.remove('cursor-active')
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('blur', onPointerLeave)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('blur', onPointerLeave)
      root.classList.remove('has-custom-cursor', 'cursor-active')
    }
  }, [reduceMotion, x, y])

  if (reduceMotion) return null

  return (
    <>
      <motion.div
        className={`custom-cursor custom-cursor--dot${visible ? ' is-visible' : ''}`}
        style={{ x, y }}
        aria-hidden="true"
      />
      <motion.div
        className={`custom-cursor custom-cursor--ring${visible ? ' is-visible' : ''}`}
        style={{ x: ringX, y: ringY }}
        aria-hidden="true"
      />
    </>
  )
}
