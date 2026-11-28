/**
 * Small Lenis bridge so every anchor scroll uses the same behavior.
 * Lenis is optional: native scrolling is used before it mounts and under
 * prefers-reduced-motion.
 */

let activeLenis = null

export function setLenis(instance) {
  activeLenis = instance
}

export function scrollToTarget(target, options = {}) {
  if (!target) return

  // Sections already declare scroll-margin-top in CSS; Lenis honors it, so no
  // extra offset is needed here (native scrollIntoView does too).
  const { immediate = false, offset = 0, updateHash = false, hash } = options

  if (activeLenis) {
    activeLenis.scrollTo(target, {
      offset,
      immediate,
      duration: immediate ? 0 : 1.05,
      lock: false,
    })
  } else {
    target.scrollIntoView({
      behavior: immediate ? 'instant' : 'smooth',
      block: 'start',
    })
  }

  if (updateHash && hash && window.location.hash !== hash) {
    window.history.pushState(null, '', hash)
  }
}

export function scrollToHash(hash, options = {}) {
  if (!hash || hash === '#') return

  let id
  try {
    id = decodeURIComponent(hash.slice(1))
  } catch {
    return
  }

  const target = document.getElementById(id)
  if (!target) return

  scrollToTarget(target, { ...options, hash })
}
