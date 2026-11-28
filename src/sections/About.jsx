import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Compass, Crosshair, MapPin } from 'lucide-react'
import { profile, sectionCopy } from '../data/profile'

const EASE = [0.16, 1, 0.3, 1]

const panels = [
  { label: 'Location', value: profile.location, Icon: MapPin, index: '01' },
  { label: 'Career focus', value: 'DevOps and cloud engineering', Icon: Crosshair, index: '02' },
  {
    label: 'Current professional goal',
    value: 'DevOps/cloud engineering internship or placement opportunity',
    Icon: Compass,
    index: '03',
  },
]

const highlights = ['DevOps', 'Cloud', 'Automation', 'Linux', 'CI/CD']

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.62, ease: EASE } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

function HighlightedText({ text }) {
  const pattern = new RegExp(`(${highlights.join('|')})`, 'gi')

  return text.split(pattern).map((part, index) => {
    const isHighlight = highlights.some((term) => term.toLowerCase() === part.toLowerCase())
    if (!isHighlight) return <span key={`${index}-${part.slice(0, 8)}`}>{part}</span>
    return (
      <mark className="about-v2__mark" key={`${index}-${part}`}>
        {part}
      </mark>
    )
  })
}

export default function About() {
  const reduceMotion = Boolean(useReducedMotion())
  const shellRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: shellRef,
    offset: ['start end', 'end start'],
  })
  const ghostY = useTransform(scrollYProgress, [0, 1], [16, -16])
  const child = reduceMotion ? {} : { variants: rise }

  const ruleMotion = reduceMotion
    ? {}
    : {
        initial: { scaleX: 0 },
        whileInView: { scaleX: 1 },
        viewport: { once: true, amount: 0.6 },
        transition: { duration: 0.8, ease: EASE },
      }

  const sentences = profile.summary.match(/[^.!?]+[.!?]+/g) ?? [profile.summary]

  return (
    <section id="about" className="section section--raised about-v2" aria-labelledby="about-title">
      <div className="about-v2__atmosphere" aria-hidden="true">
        <span className="about-v2__grid" />
        <span className="about-v2__orb about-v2__orb--a" />
        <span className="about-v2__orb about-v2__orb--b" />
        <motion.span className="about-v2__ghost" style={{ y: reduceMotion ? 0 : ghostY }}>
          01
        </motion.span>
      </div>

      <motion.div
        className="container-shell about-v2__shell"
        ref={shellRef}
        {...(reduceMotion
          ? {}
          : {
              initial: 'hidden',
              whileInView: 'show',
              variants: stagger,
              viewport: { once: true, amount: 0.15 },
            })}
      >
        <motion.div className="about-v2__identity" {...child}>
          <div className="about-v2__eyebrow">
            <span className="about-v2__eyebrow-line" />
            <span>01 / PROFILE</span>
          </div>

          <h2 id="about-title" className="about-v2__title">
            <span>About</span>
            <span className="about-v2__title-accent">Me</span>
          </h2>

          <motion.span className="about-v2__rule" {...ruleMotion} />

          <p className="about-v2__tagline">{sectionCopy.about}</p>

          <div className="about-v2__stamp" aria-hidden="true">
            <span className="about-v2__stamp-mark">{profile.initials}</span>
            <span className="about-v2__stamp-label">PROFILE / VERIFIED</span>
          </div>
        </motion.div>

        <motion.div className="about-v2__content" {...child}>
          <motion.div className="about-v2__role" {...child}>
            <span className="about-v2__role-dot" aria-hidden="true" />
            <span>{profile.headline}</span>
          </motion.div>

          <motion.p
            className="about-v2__summary"
            {...(reduceMotion ? {} : { variants: stagger })}
          >
            {sentences.map((sentence, index) => (
              <motion.span className="about-v2__sentence" {...child} key={`${index}-${sentence.slice(0, 12)}`}>
                <HighlightedText text={sentence} />
              </motion.span>
            ))}
          </motion.p>

          <motion.div className="about-v2__panels" {...(reduceMotion ? {} : { variants: stagger })}>
            {panels.map(({ label, value, Icon, index }) => (
              <motion.article className="about-v2__panel" {...child} key={label}>
                <div className="about-v2__panel-top">
                  <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                  <span>{index}</span>
                </div>
                <p className="about-v2__panel-label">{label}</p>
                <p className="about-v2__panel-value">{value}</p>
                <span className="about-v2__panel-glow" aria-hidden="true" />
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
