/**
 * Small decorative technology marks for the hero orbit.
 * These are simplified line-art glyphs, not official logos; the real skill
 * names live in profile.js and the Skills section.
 */
const common = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
}

function Linux() {
  return (
    <svg {...common}>
      <path d="M12 3.5c-2.2 0-3.8 1.7-3.8 4 0 1.3.5 2.4 1.3 3.1-1.9 1-3 3.1-3 5.5 0 2.7 2.1 4.4 5.5 4.4s5.5-1.7 5.5-4.4c0-2.4-1.1-4.5-3-5.5.8-.7 1.3-1.8 1.3-3.1 0-2.3-1.6-4-3.8-4Z" />
      <path d="M9.4 6.8h.02M14.6 6.8h.02M10.4 9.3c1 .7 2.2.7 3.2 0M7.6 12.4 4.8 10M16.4 12.4l2.8-2.4M9.5 19.4 7.4 21M14.5 19.4l2.1 1.6" />
    </svg>
  )
}

function Aws() {
  return (
    <svg {...common}>
      <text x="2" y="13" fill="currentColor" stroke="none" fontSize="9.5" fontWeight="700" fontFamily="sans-serif">
        aws
      </text>
      <path d="M3.5 16.2c4.8 3.6 12.2 3.2 16.7-1.2" />
      <path d="m17.1 14.2 3.2.8-.6 3.2" />
    </svg>
  )
}

function Docker() {
  return (
    <svg {...common}>
      <path d="M3 12.6h17.4c-.7 3.7-4 6.1-8.5 6.1-4.1 0-7.4-2.3-8.9-6.1Z" />
      <path d="M6.2 12.2V8.7h3v3.5M9.5 12.2V8.7h3v3.5M12.8 12.2V8.7h3v3.5M9.5 6.2h3v2.5" />
      <path d="M4.7 13.5H2.6c-.5 0-.8.4-.7.9.2 1.1 1 1.9 2.2 2" />
    </svg>
  )
}

function Git() {
  return (
    <svg {...common}>
      <circle cx="6" cy="5.5" r="2.3" />
      <circle cx="6" cy="18.5" r="2.3" />
      <circle cx="18" cy="12" r="2.3" />
      <path d="M6 7.8v8.4M8.3 5.5h4.2a5.3 5.3 0 0 1 5.3 5.3v.9" />
    </svg>
  )
}

function Kubernetes() {
  return (
    <svg {...common}>
      <path d="m12 2.2 8.5 6-3.2 10.1H6.7L3.5 8.2l8.5-6Z" />
      <circle cx="12" cy="12" r="3.3" />
      <path d="M12 2.2v6.5M20.5 8.2l-5.3 2.2M17.3 18.3l-3.6-4M6.7 18.3l3.6-4M3.5 8.2l5.3 2.2" />
    </svg>
  )
}

function Terraform() {
  return (
    <svg {...common}>
      <path d="M9.3 2.8 16 6.7v7.8l-6.7-3.9V2.8Z" />
      <path d="M2.4 6.8 9.1 10.7v7.8L2.4 14.6V6.8Z" />
      <path d="M9.1 18.5 16 22.4l5.6-3.9-6.7-3.8-5.8 3.8Z" />
      <path d="M16 14.5v7.9M9.1 10.7l6.9-4" />
    </svg>
  )
}

const marks = {
  Linux,
  AWS: Aws,
  Docker,
  Git,
  Kubernetes,
  Terraform,
}

export default function TechMark({ name }) {
  const Mark = marks[name]
  return Mark ? <Mark /> : null
}
