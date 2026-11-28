import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { education, sectionCopy } from '../data/profile'

export default function Education() {
  return (
    <section id="education" className="section section--raised" aria-labelledby="education-title">
      <div className="container-shell split-list">
        <Reveal>
          <SectionHeading
            id="education-title"
            title="Education"
            support={sectionCopy.education}
          />
        </Reveal>

        <div>
          {education.map((item) => (
            <Reveal key={item.degree}>
              <article className="row-panel" aria-labelledby={`edu-${item.period}`}>
                <div>
                  <h3 className="item-title" id={`edu-${item.period}`}>{item.degree}</h3>
                  <p className="small-copy mt-2">{item.school}</p>
                </div>
                <div className="flex flex-wrap items-start gap-3">
                  <span className="mono-label">{item.period}</span>
                  {item.detail && <span className="tag">{item.detail}</span>}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
