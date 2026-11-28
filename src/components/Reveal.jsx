import { useLayoutEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const reduceMotion = useReducedMotion()
  const nodeRef = useRef(null)

  useLayoutEffect(() => {
    if (reduceMotion) return undefined

    const node = nodeRef.current
    if (!node) return undefined

    // Content already in view stays readable from the first paint. Only
    // below-the-fold elements get a pending reveal (DESIGN.md:100).
    if (node.getBoundingClientRect().top < window.innerHeight) return undefined

    node.classList.add('is-reveal-pending')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.remove('is-reveal-pending')
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(node)

    return () => {
      observer.disconnect()
      node.classList.remove('is-reveal-pending')
    }
  }, [reduceMotion])

  const Tag = as
  return (
    <Tag
      ref={nodeRef}
      className={`reveal${className ? ` ${className}` : ''}`}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </Tag>
  )
}
