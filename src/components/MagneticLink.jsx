import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { MOTION_SPRING } from '../lib/motion'

/**
 * Pointer-following CTA wrapper. Maximum travel is ~6px so the movement
 * feels premium without making targets harder to click.
 */
export default function MagneticLink({
  children,
  className = '',
  strength = 6,
  style,
  ...props
}) {
  const linkRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, MOTION_SPRING)
  const y = useSpring(rawY, MOTION_SPRING)

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const rect = linkRef.current?.getBoundingClientRect()
    if (!rect) return

    rawX.set(((event.clientX - rect.left) / rect.width - 0.5) * strength * 2)
    rawY.set(((event.clientY - rect.top) / rect.height - 0.5) * strength * 2)
  }

  const handlePointerLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <motion.a
      ref={linkRef}
      className={`magnetic-link ${className}`.trim()}
      style={reduceMotion ? style : { ...style, x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      {children}
    </motion.a>
  )
}
