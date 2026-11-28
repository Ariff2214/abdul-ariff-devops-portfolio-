import { Fragment, useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowRight, ArrowUpRight, Download, Mail } from 'lucide-react'
import { Github, Linkedin } from '../components/BrandIcons'
import CountUp from '../components/CountUp'
import MagneticLink from '../components/MagneticLink'
import PointerGlow from '../components/PointerGlow'
import TechMark from '../components/TechMarks'
import TiltCard from '../components/TiltCard'
import Typewriter from '../components/Typewriter'
import { education, experience, profile, projects } from '../data/profile'
import { MOTION_DURATION, MOTION_EASE, MOTION_STEP } from '../lib/motion'

const PARALLAX = { stiffness: 55, damping: 18, mass: 0.6 }
const BUTTON_SPRING = { stiffness: 260, damping: 20, mass: 0.7 }

const techIcons = [
  { name: 'Linux', left: '-10%', top: '10%', size: 48, delay: 0.82, factor: 0.3, bob: 5 },
  { name: 'AWS', left: '88%', top: '2%', size: 52, delay: 0.94, factor: 0.5, bob: 6.5 },
  { name: 'Docker', left: '-16%', top: '46%', size: 46, delay: 1.06, factor: 0.2, bob: 4.5 },
  { name: 'Git', left: '92%', top: '40%', size: 46, delay: 1.18, factor: 0.4, bob: 5.8 },
  { name: 'Kubernetes', left: '0%', top: '86%', size: 44, delay: 1.3, factor: 0.2, bob: 7 },
  { name: 'Terraform', left: '80%', top: '90%', size: 44, delay: 1.42, factor: 0.3, bob: 6.2 },
]

const particles = [
  [8, 18, 2, 0.4], [16, 62, 1, 0.3], [24, 34, 1, 0.45], [31, 78, 2, 0.28],
  [39, 12, 1, 0.5], [46, 52, 1, 0.32], [54, 28, 2, 0.35], [61, 70, 1, 0.42],
  [68, 40, 1, 0.3], [75, 84, 2, 0.25], [83, 20, 1, 0.4], [89, 56, 1, 0.35],
  [94, 34, 2, 0.28], [97, 74, 1, 0.3],
]

const socialLinks = [
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin, external: true },
  { label: 'GitHub', href: profile.github, Icon: Github, external: true },
  { label: 'Email', href: profile.emailHref, Icon: Mail, external: false },
]

function FloatingIcon({ icon, pointerX, pointerY, active, reduceMotion }) {
  const x = useTransform(pointerX, (value) => value * icon.factor)
  const y = useTransform(pointerY, (value) => value * icon.factor)

  return (
    <motion.div
      className={`hero__icon-slot hero__icon-slot--${icon.name.toLowerCase()}`}
      style={{ ...(reduceMotion ? {} : { x, y }), left: icon.left, top: icon.top }}
      {...(reduceMotion
        ? {}
        : {
            initial: { opacity: 0, scale: 0.75 },
            animate: {
              opacity: active ? 1 : 0,
              scale: active ? 1 : 0.75,
            },
            transition: {
              duration: 0.48,
              delay: active ? icon.delay : 0,
              ease: MOTION_EASE,
            },
          })}
    >
      <span
        className="hero__icon"
        style={{
          width: `${icon.size}px`,
          height: `${icon.size}px`,
          '--bob-duration': `${icon.bob}s`,
          '--bob-delay': `${icon.delay}s`,
        }}
        aria-hidden="true"
      >
        <TechMark name={icon.name} />
      </span>
    </motion.div>
  )
}

export default function Hero({ entered = true }) {
  const heroRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, PARALLAX)
  const smoothY = useSpring(pointerY, PARALLAX)
  const portraitX = useTransform(smoothX, (value) => value)
  const portraitY = useTransform(smoothY, (value) => value * 0.8)

  // Tweak point: MOTION_STEP controls the 0.12s stagger; `order` is the
  // item's position in the requested hero sequence.
  const staged = (order, y = 14, duration = MOTION_DURATION.base) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: entered ? 1 : 0, y: entered ? 0 : y },
          transition: {
            duration,
            delay: entered ? 0.05 + order * MOTION_STEP : 0,
            ease: MOTION_EASE,
          },
        }

  const maskedWord = (order) =>
    reduceMotion
      ? {}
      : {
          initial: { y: '110%' },
          animate: { y: entered ? '0%' : '110%' },
          transition: {
            duration: MOTION_DURATION.slow,
            delay: entered ? 0.05 + order * MOTION_STEP : 0,
            ease: MOTION_EASE,
          },
        }

  const growLine = (order) =>
    reduceMotion
      ? {}
      : {
          initial: { scaleX: 0 },
          animate: { scaleX: entered ? 1 : 0 },
          transition: {
            duration: 0.72,
            delay: entered ? 0.05 + order * MOTION_STEP : 0,
            ease: MOTION_EASE,
          },
        }

  const springIn = (order, index = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14, scale: 0.94 },
          animate: {
            opacity: entered ? 1 : 0,
            y: entered ? 0 : 14,
            scale: entered ? 1 : 0.94,
          },
          transition: {
            ...BUTTON_SPRING,
            delay: entered ? 0.05 + order * MOTION_STEP + index * 0.07 : 0,
          },
        }

  const handlePointerMove = (event) => {
    if (!entered || reduceMotion || event.pointerType !== 'mouse') return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return

    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    pointerX.set(nx * 26)
    pointerY.set(ny * 20)
  }

  const resetPointer = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  const nameParts = profile.name.split(' ')
  const lastName = nameParts.pop()
  const solidWords = nameParts
  const [roleLine, interestLine] = profile.headline.split(' | ')
  const roles = profile.heroRoles ?? [roleLine, interestLine]
  const statEntries = [
    { value: String(projects.length).padStart(2, '0'), label: 'Projects' },
    { value: String(experience.length).padStart(2, '0'), label: 'Internship' },
    { value: education[0].degree.split(' ')[0], label: `CSE · ${education[0].period}` },
  ]

  const actions = [
    { label: 'Explore My Work', href: '#projects', Icon: ArrowRight, primary: true },
    {
      label: 'Download Resume',
      href: profile.resumePath,
      download: profile.resumeFileName,
      Icon: Download,
    },
    { label: "Let's Connect", href: '#contact', Icon: ArrowUpRight },
  ]

  const portraitMotion = reduceMotion
    ? {}
    : {
        initial: {
          opacity: 0,
          x: 44,
          scale: 1.04,
          clipPath: 'inset(0 0 100% 0)',
        },
        animate: {
          opacity: entered ? 1 : 0,
          x: entered ? 0 : 44,
          scale: entered ? 1 : 1.04,
          clipPath: entered ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)',
        },
        transition: {
          duration: MOTION_DURATION.slow,
          delay: entered ? 0.12 : 0,
          ease: MOTION_EASE,
        },
      }

  return (
    <section
      id="home"
      className="section section--plain hero"
      aria-labelledby="hero-title"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <PointerGlow targetRef={heroRef} />

      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__aurora" />
        <div className="hero__scanline" />
        <motion.div className="hero__ambient" {...staged(0, 0, 0.9)} />
        <div className="hero__ray hero__ray--a" />
        <div className="hero__ray hero__ray--b" />
        <div className="hero__particles">
          {particles.map(([left, top, size, opacity], index) => (
            <span
              key={`${left}-${top}`}
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: `${size}px`,
                height: `${size}px`,
                opacity,
                animationDelay: `${index * -1.4}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="container-shell hero__layout">
        <div className="hero__copy">
          <motion.p className="hero__badge" {...staged(1, 12)}>
            <span className="hero__badge-dot" aria-hidden="true" />
            Available for Opportunities
          </motion.p>

          <motion.p className="hero__hi" {...staged(2, 10)}>Hi, I&apos;m</motion.p>

          <motion.h1 className="hero__name" id="hero-title">
            {[...solidWords, lastName].map((word, index) => (
              <Fragment key={word}>
                <span className="hero__name-word">
                  <motion.span
                    className={
                      index === solidWords.length
                        ? 'hero__name-glow hero__name-shimmer'
                        : 'hero__name-solid'
                    }
                    {...maskedWord(3 + index)}
                  >
                    {word}
                  </motion.span>
                </span>
                {index < solidWords.length ? ' ' : null}
              </Fragment>
            ))}
          </motion.h1>

          <motion.span
            className="hero__underline"
            aria-hidden="true"
            {...growLine(5)}
          />

          <motion.p className="hero__roles" {...staged(6, 14)}>
            <Typewriter items={roles} active={entered} />
          </motion.p>

          <motion.p className="hero__intro" {...staged(7, 14)}>
            {profile.heroIntro}
          </motion.p>

          <div className="hero__actions">
            {actions.map(({ label, href, download, Icon, primary }, index) => (
              <MagneticLink
                key={label}
                className={primary ? 'btn-primary' : 'btn-ghost'}
                href={href}
                download={download}
                {...springIn(8, index)}
              >
                {label}
                <Icon size={16} aria-hidden="true" />
              </MagneticLink>
            ))}
          </div>
        </div>

        <div className="hero__visual">
          <motion.div
            className="hero__portrait-float"
            style={reduceMotion ? undefined : { x: portraitX, y: portraitY }}
          >
            <motion.div className="hero__portrait-shell" {...portraitMotion}>
              <TiltCard className="hero__portrait-tilt" glareClassName="hero__glare">
                <div className="hero__halo" aria-hidden="true" />
                <div className="hero__rim" aria-hidden="true" />
                <img
                  className="hero__portrait"
                  src={profile.imagePath}
                  alt={profile.name}
                  loading="eager"
                  decoding="async"
                />
                <span className="hero__portrait-tint" aria-hidden="true" />
                <span className="hero__sweep" aria-hidden="true" />
                {techIcons.map((icon) => (
                  <FloatingIcon
                    key={icon.name}
                    icon={icon}
                    pointerX={smoothX}
                    pointerY={smoothY}
                    active={entered}
                    reduceMotion={reduceMotion}
                  />
                ))}
              </TiltCard>
            </motion.div>
          </motion.div>
          <motion.p className="mono-label hero__caption" {...staged(9, 10)}>
            {profile.location}
          </motion.p>
        </div>
      </div>

      <motion.div
        className="hero__horizon"
        aria-hidden="true"
        {...staged(10, 0, 0.9)}
      >
        <span className="hero__horizon-glow" />
        <span className="hero__horizon-arc" />
        <span className="hero__horizon-fade" />
      </motion.div>

      <div className="container-shell hero__bottom">
        <motion.div className="hero__stats" {...staged(11, 12)}>
          {statEntries.map(({ value, label }) => (
            <div key={label}>
              <strong><CountUp value={value} active={entered} /></strong>
              <span>{label}</span>
            </div>
          ))}
        </motion.div>

        <motion.a
          className="hero__scroll"
          href="#about"
          {...staged(12, 10)}
        >
          <span className="hero__scroll-line" aria-hidden="true" />
          <span>Scroll to explore</span>
        </motion.a>

        <motion.nav className="hero__social" aria-label="Social links" {...staged(13, 12)}>
          {socialLinks.map(({ label, href, Icon, external }, index) => (
            <motion.a
              key={label}
              href={href}
              aria-label={label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              {...(reduceMotion
                ? {}
                : {
                    initial: { opacity: 0, y: 14 },
                    animate: {
                      opacity: entered ? 1 : 0,
                      y: entered ? 0 : 14,
                    },
                    transition: {
                      duration: 0.45,
                      delay: entered ? 0.05 + 13 * MOTION_STEP + index * 0.08 : 0,
                      ease: MOTION_EASE,
                    },
                    whileHover: entered ? { y: -4 } : undefined,
                  })}
            >
              <Icon size={18} aria-hidden="true" />
            </motion.a>
          ))}
        </motion.nav>
      </div>
    </section>
  )
}
