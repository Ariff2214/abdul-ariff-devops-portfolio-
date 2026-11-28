import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { certifications, sectionCopy } from '../data/profile'

export default function Certifications() {
  return (
    <section id="certifications" className="section section--plain" aria-labelledby="certifications-title">
      <div className="container-shell split-list">
        <Reveal>
          <SectionHeading
            id="certifications-title"
            title="Certifications"
            support={sectionCopy.certifications}
          />
        </Reveal>

        <div>
          {certifications.map((item) => (
            <Reveal key={item.title}>
              <article className="row-panel" aria-labelledby={`cert-${item.title.replace(/\s+/g, '-').toLowerCase()}`}>
                <div>
                  <h3 className="item-title" id={`cert-${item.title.replace(/\s+/g, '-').toLowerCase()}`}>
                    {item.title}
                  </h3>
                  <p className="small-copy mt-2">{item.issuer} · {item.location}</p>
                </div>
                <span className="mono-label">{item.date}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
