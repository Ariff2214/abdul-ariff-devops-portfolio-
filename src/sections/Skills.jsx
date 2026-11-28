import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Activity,
  ArrowUpRight,
  Boxes,
  Braces,
  Cloud,
  Workflow,
} from 'lucide-react'
import SkillGlyph from '../components/SkillGlyph'
import { skillGroups } from '../data/profile'

const EASE = [0.16, 1, 0.3, 1]

const categoryIcons = {
  'Cloud & IaC': Cloud,
  'DevOps & CI/CD': Workflow,
  Containers: Boxes,
  'Monitoring & Networking': Activity,
  'Programming & Tools': Braces,
}

const categoryCodes = {
  'Cloud & IaC': 'CLOUD / IAC',
  'DevOps & CI/CD': 'DELIVERY / CICD',
  Containers: 'RUNTIME / ORCHESTRATION',
  'Monitoring & Networking': 'OBSERVE / CONNECT',
  'Programming & Tools': 'BUILD / TOOLING',
}

const notes = {
  'AWS (EC2, S3, IAM, VPC)': 'Compute, storage, identity and networking used across the AWS projects.',
  Terraform: 'Provisions reproducible AWS environments as reusable infrastructure modules.',
  Git: 'Version control used throughout the CI/CD workflow.',
  GitHub: 'Source repository and collaboration platform in the pipeline project.',
  'GitHub Actions': 'Builds and tests containerized services on every push.',
  Jenkins: 'CI automation tool listed in the technical skill set.',
  'Argo CD': 'GitOps delivery tool listed in the technical skill set.',
  'CI/CD Pipelines': 'Automates build, test, staging and production promotion.',
  Docker: 'Packages services into containerized workloads.',
  Kubernetes: 'Orchestrates multi-container deployments and service discovery.',
  HPA: 'Scales Kubernetes workloads from resource demand.',
  Ingress: 'Routes external traffic into Kubernetes services.',
  'Load Balancing': 'Distributes traffic across application workloads.',
  Prometheus: 'Collects metrics for Kubernetes observability.',
  Grafana: 'Visualizes metrics in dashboards.',
  'Loki/ELK': 'Log aggregation and analysis tooling.',
  'TCP/IP': 'Networking fundamentals used across cloud workloads.',
  DNS: 'Resolves service and infrastructure names.',
  'HTTP/HTTPS': 'Application protocols used by web services.',
  SSH: 'Secure remote access to Linux systems.',
  Python: 'Programming language listed in the technical skill set.',
  Java: 'Programming language listed in the technical skill set.',
  JavaScript: 'Used for responsive client-facing interfaces during the internship.',
  Bash: 'Shell scripting for Linux automation.',
  SQL: 'Query language for relational data.',
  MySQL: 'Relational database listed in the technical skill set.',
  PostgreSQL: 'Relational database listed in the technical skill set.',
  'REST APIs': 'Service interfaces used in application development.',
  'Node.js': 'JavaScript runtime listed in the technical skill set.',
  'HTML/CSS': 'Used to build responsive client-facing interfaces.',
  Linux: 'Systems environment for the DevOps and cloud project work.',
  Ubuntu: 'Linux distribution listed in the technical skill set.',
  Windows: 'Operating system listed in the technical skill set.',
  'VS Code': 'Development editor listed in the technical skill set.',
  Postman: 'API development tool listed in the technical skill set.',
}

const defaultNote = 'Select a technology to inspect its role.'
const totalTech = skillGroups.reduce((count, group) => count + group.items.length, 0)

const shellVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.06 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: EASE, staggerChildren: 0.035 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.42, ease: EASE } },
}

export default function Skills() {
  const reduceMotion = Boolean(useReducedMotion())
  const [active, setActive] = useState(null)
  const child = reduceMotion ? {} : { variants: itemVariants }

  const handleSpotlight = (event) => {
    if (reduceMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--spot-x', `${((event.clientX - rect.left) / rect.width) * 100}%`)
    card.style.setProperty('--spot-y', `${((event.clientY - rect.top) / rect.height) * 100}%`)
  }

  return (
    <section id="skills" className="section section--plain arsenal-section" aria-labelledby="skills-title">
      <div className="arsenal-section__atmosphere" aria-hidden="true">
        <span className="arsenal-section__grid" />
        <span className="arsenal-section__orb arsenal-section__orb--a" />
        <span className="arsenal-section__orb arsenal-section__orb--b" />
        <span className="arsenal-section__scan" />
      </div>

      <motion.div
        className="container-shell arsenal-section__shell"
        {...(reduceMotion
          ? {}
          : {
              initial: 'hidden',
              whileInView: 'show',
              variants: shellVariants,
              viewport: { once: true, amount: 0.1 },
            })}
      >
        <motion.header className="arsenal-intro" {...child}>
          <div className="arsenal-kicker">
            <span className="arsenal-kicker__line" />
            <span>02 / SKILL MATRIX</span>
          </div>

          <h2 id="skills-title" className="arsenal-title">
            <span className="arsenal-title__line">Technical</span>
            <span className="arsenal-title__line arsenal-title__line--accent">Arsenal</span>
          </h2>

          <motion.span
            className="arsenal-underline"
            {...(reduceMotion
              ? {}
              : {
                  initial: { scaleX: 0 },
                  whileInView: { scaleX: 1 },
                  viewport: { once: true, amount: 0.6 },
                  transition: { duration: 0.8, ease: EASE },
                })}
          />

          <p className="arsenal-subtitle">Tools and technologies powering my engineering journey.</p>

          <div className="arsenal-meta">
            <span>{String(skillGroups.length).padStart(2, '0')} CATEGORIES</span>
            <span>{totalTech} TECHNOLOGIES</span>
            <span>RESUME VERIFIED</span>
          </div>
        </motion.header>

        <div className="arsenal-layout">
          {skillGroups.map((group, groupIndex) => {
            const CategoryIcon = categoryIcons[group.title] ?? Braces
            const readoutId = `arsenal-readout-${groupIndex}`
            const cardActive = active?.key.startsWith(`${groupIndex}-`) ? active : null
            const isWide = groupIndex === skillGroups.length - 1

            return (
              <motion.article
                className={`arsenal-card${isWide ? ' arsenal-card--wide' : ''}`}
                key={group.title}
                onPointerMove={handleSpotlight}
                onPointerLeave={(event) => {
                  if (event.pointerType !== 'mouse') return
                  setActive((current) =>
                    current?.key.startsWith(`${groupIndex}-`) ? null : current,
                  )
                }}
                {...(reduceMotion
                  ? {}
                  : {
                      variants: cardVariants,
                      whileHover: {
                        y: -4,
                        transition: { type: 'spring', stiffness: 260, damping: 24 },
                      },
                    })}
              >
                <span className="arsenal-card__sweep" aria-hidden="true" />

                <div className="arsenal-card__top">
                  <span className="arsenal-card__index">{String(groupIndex + 1).padStart(2, '0')}</span>
                  <motion.div className="arsenal-card__heading" {...child}>
                    <span className="arsenal-card__code">{categoryCodes[group.title]}</span>
                    <h3 className="arsenal-card__title">{group.title}</h3>
                  </motion.div>
                  <span className="arsenal-card__badge" aria-hidden="true">
                    <CategoryIcon size={19} strokeWidth={1.6} />
                  </span>
                </div>

                <div className="arsenal-card__rule" aria-hidden="true" />

                <ul className="arsenal-tech-list">
                  {group.items.map((item, itemIndex) => {
                    const key = `${groupIndex}-${itemIndex}`
                    const isActive = cardActive?.key === key
                    const note = notes[item] ?? defaultNote

                    return (
                      <motion.li className="arsenal-tech-item" {...child} key={item}>
                        <motion.button
                          type="button"
                          className={`arsenal-tech${isActive ? ' is-active' : ''}`}
                          aria-pressed={isActive}
                          aria-controls={readoutId}
                          onPointerEnter={(event) => {
                            if (event.pointerType === 'mouse') setActive({ key, name: item, note })
                          }}
                          onFocus={() => setActive({ key, name: item, note })}
                          onBlur={() => setActive(null)}
                          onClick={() => setActive({ key, name: item, note })}
                          {...(reduceMotion
                            ? {}
                            : {
                                whileHover: { y: -3 },
                                whileTap: { scale: 0.99 },
                              })}
                        >
                          <SkillGlyph name={item} />
                          <span className="arsenal-tech__label">{item}</span>
                          <ArrowUpRight className="arsenal-tech__arrow" size={14} aria-hidden="true" />
                        </motion.button>
                      </motion.li>
                    )
                  })}
                </ul>

                <div className="arsenal-card__readout" id={readoutId} aria-live="polite" aria-atomic="true">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={cardActive?.key ?? `${readoutId}-default`}
                      initial={reduceMotion ? false : { opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
                      transition={{ duration: 0.22, ease: EASE }}
                    >
                      <ArrowUpRight size={13} aria-hidden="true" />
                      <span>
                        {cardActive ? <strong>{cardActive.name}</strong> : null}
                        {cardActive ? ` — ${cardActive.note}` : defaultNote}
                      </span>
                    </motion.p>
                  </AnimatePresence>
                </div>

                <div className="arsenal-card__footer">
                  <span>{group.items.length} TECHNOLOGIES</span>
                  <span className="arsenal-card__ticks" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
              </motion.article>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
