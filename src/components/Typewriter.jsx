import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const HOLD_MS = 1500
const TYPE_MS = 46
const DELETE_MS = 26

/**
 * Cycles visual roles without repeatedly announcing changing text to screen
 * readers. The full role list is exposed once in a visually-hidden span.
 */
export default function Typewriter({ items, active = true, className = '' }) {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!active || reduceMotion || items.length === 0) return undefined

    const current = items[index]
    let timer

    if (!deleting && text === current) {
      timer = window.setTimeout(() => setDeleting(true), HOLD_MS)
    } else if (deleting && text === '') {
      timer = window.setTimeout(() => {
        setIndex((value) => (value + 1) % items.length)
        setDeleting(false)
      }, DELETE_MS)
    } else {
      const next = deleting
        ? current.slice(0, text.length - 1)
        : current.slice(0, text.length + 1)
      timer = window.setTimeout(() => setText(next), deleting ? DELETE_MS : TYPE_MS)
    }

    return () => window.clearTimeout(timer)
  }, [active, reduceMotion, items, index, text, deleting])

  const visibleText = reduceMotion ? items[0] ?? '' : text

  return (
    <span className={`typewriter ${className}`.trim()}>
      <span className="visually-hidden">{items.join(', ')}</span>
      <span className="typewriter__visual" aria-hidden="true">
        {visibleText}
        {!reduceMotion && <span className="typewriter__caret" />}
      </span>
    </span>
  )
}
