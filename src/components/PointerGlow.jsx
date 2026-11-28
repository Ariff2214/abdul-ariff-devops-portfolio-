import { useEffect, useRef } from 'react'

export default function PointerGlow({ targetRef }) {
  const glowRef = useRef(null)

  useEffect(() => {
    const target = targetRef?.current
    const glow = glowRef.current
    if (!target || !glow) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    if (!window.matchMedia('(pointer: fine)').matches) return undefined

    let frame = 0

    const onMove = (event) => {
      const rect = target.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        glow.style.opacity = '0'
        return
      }
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        glow.style.setProperty('--glow-x', `${x}px`)
        glow.style.setProperty('--glow-y', `${y}px`)
        glow.style.opacity = '1'
      })
    }

    const onLeave = () => {
      window.cancelAnimationFrame(frame)
      glow.style.opacity = '0'
    }

    target.addEventListener('pointermove', onMove)
    target.addEventListener('pointerleave', onLeave)
    return () => {
      target.removeEventListener('pointermove', onMove)
      target.removeEventListener('pointerleave', onLeave)
      window.cancelAnimationFrame(frame)
    }
  }, [targetRef])

  return <div className="hero__pointer-glow" ref={glowRef} aria-hidden="true" />
}
