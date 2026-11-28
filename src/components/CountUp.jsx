import { useEffect, useRef } from 'react'
import { animate, useReducedMotion } from 'framer-motion'
import { MOTION_EASE } from '../lib/motion'

/**
 * Counts numeric stats (03, 01) from zero when the hero becomes active.
 * Non-numeric values such as B.Tech are rendered verbatim.
 */
export default function CountUp({ value, active = true, duration = 1.1 }) {
  const nodeRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const numeric = value !== '' && Number.isFinite(Number(value))

  useEffect(() => {
    const node = nodeRef.current
    if (!node) return undefined

    if (!numeric || !active || reduceMotion) {
      node.textContent = value
      return undefined
    }

    const target = Number(value)
    const animation = animate(0, target, {
      duration,
      ease: MOTION_EASE,
      onUpdate: (latest) => {
        if (nodeRef.current) {
          nodeRef.current.textContent = String(Math.round(latest)).padStart(2, '0')
        }
      },
    })

    return () => animation.stop()
  }, [value, active, reduceMotion, duration, numeric])

  return <span ref={nodeRef}>{numeric ? '00' : value}</span>
}
