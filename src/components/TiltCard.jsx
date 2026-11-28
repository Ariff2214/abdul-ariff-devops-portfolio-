import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'

const MAX_TILT_DEGREES = 8
const GLARE_SPRING = { stiffness: 180, damping: 24, mass: 0.5 }

/**
 * Reusable 3D tilt surface. The glare position follows the pointer and is
 * exposed as --glare-position for CSS to paint. Fine-pointer only.
 */
export default function TiltCard({
  children,
  className = '',
  glareClassName = '',
  ...props
}) {
  const cardRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rawGlareX = useMotionValue(50)
  const rawGlareY = useMotionValue(50)

  const rotateX = useSpring(rawRotateX, GLARE_SPRING)
  const rotateY = useSpring(rawRotateY, GLARE_SPRING)
  const glareX = useSpring(rawGlareX, GLARE_SPRING)
  const glareY = useSpring(rawGlareY, GLARE_SPRING)
  const glarePosition = useMotionTemplate`${glareX}% ${glareY}%`

  const reset = () => {
    rawRotateX.set(0)
    rawRotateY.set(0)
    rawGlareX.set(50)
    rawGlareY.set(50)
  }

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return

    const nx = (event.clientX - rect.left) / rect.width
    const ny = (event.clientY - rect.top) / rect.height

    rawRotateX.set((0.5 - ny) * MAX_TILT_DEGREES * 2)
    rawRotateY.set((nx - 0.5) * MAX_TILT_DEGREES * 2)
    rawGlareX.set(nx * 100)
    rawGlareY.set(ny * 100)
  }

  return (
    <motion.div
      ref={cardRef}
      className={className}
      style={
        reduceMotion
          ? undefined
          : { rotateX, rotateY, transformPerspective: 900, '--glare-position': glarePosition }
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      {...props}
    >
      {children}
      <span
        className={`tilt-card__glare ${glareClassName}`.trim()}
        aria-hidden="true"
      />
    </motion.div>
  )
}
