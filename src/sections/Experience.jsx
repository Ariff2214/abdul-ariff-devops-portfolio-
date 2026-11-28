import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { experience, sectionCopy } from '../data/profile'

export default function Experience() {
  return (
    <section id="experience" className="section section--plain" aria-labelledby="experience-title">
      <div className="container-shell split-list">
        <Reveal>
          <SectionHeading
            id="experience-title"
            title="Experience"
            support={sectionCopy.experience}
          />
        </Reveal>

        <div>
          {experience.map((item) => (
            <Reveal key={item.company}>
              <article className="row-panel" aria-labelledby="experience-role">
                <div>
                  <h3 className="item-title" id="experience-role">{item.role}</h3>
                  <p className="small-copy mt-2">{item.company} · {item.location}</p>
                  <p className="mono-label mt-3">{item.period}</p>
                </div>
                <div>
                  <ul className="space-y-3">
                    {item.points.map((point) => (
                      <li className="body-copy flex gap-3" key={point}>
                        <span className="mt-3 h-px w-5 shrink-0 bg-[var(--accent)]" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="tag-list mt-6">
                    {item.skills.map((skill) => (
                      <li className="tag" key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
