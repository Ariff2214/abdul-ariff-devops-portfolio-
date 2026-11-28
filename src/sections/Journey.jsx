import { motion, useReducedMotion } from 'framer-motion'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { journey, sectionCopy } from '../data/profile'

export default function Journey() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="journey" className="section section--raised" aria-labelledby="journey-title">
      <div className="container-shell split-list">
        <Reveal>
          <SectionHeading
            id="journey-title"
            title="My Journey"
            support={sectionCopy.journey}
          />
        </Reveal>

        <ol className="timeline">
          {journey.map((item, index) => (
            <li className="timeline__item" key={`${item.period}-${item.title}`}>
              <span className="mono-label">{item.period}</span>
              <span className="timeline__rail" aria-hidden="true">
                <motion.span
                  className="timeline__rail-fill"
                  {...(reduceMotion
                    ? {}
                    : {
                        initial: { scaleY: 0 },
                        whileInView: { scaleY: 1 },
                        viewport: { once: true, amount: 0.2 },
                        transition: { duration: 0.8, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] },
                      })}
                />
              </span>
              <Reveal className="timeline__content" delay={index * 0.07}>
                <h3 className="item-title">{item.title}</h3>
                <p className="small-copy mt-2">{item.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
