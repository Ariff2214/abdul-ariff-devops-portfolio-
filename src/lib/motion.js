/**
 * Shared motion tokens for the portfolio.
 *
 * Tweak point: change MOTION_STEP to control the hero stagger globally
 * (0.1–0.15s is the intended range). Durations/eases live here so individual
 * components stay declarative.
 */

export const MOTION_EASE = [0.16, 1, 0.3, 1]

export const MOTION_STEP = 0.12

export const MOTION_DURATION = {
  fast: 0.28,
  base: 0.52,
  slow: 0.95,
}

export const MOTION_SPRING = {
  type: 'spring',
  stiffness: 260,
  damping: 22,
  mass: 0.7,
}
