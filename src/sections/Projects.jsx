import { ArrowUpRight } from 'lucide-react'
import ProjectVisual from '../components/ProjectVisual'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { projects, sectionCopy } from '../data/profile'

export default function Projects() {
  return (
    <section id="projects" className="section section--raised" aria-labelledby="projects-title">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            id="projects-title"
            title="Projects"
            support={sectionCopy.projects}
          />
        </Reveal>

        {projects.map((project) => (
          <Reveal key={project.id}>
            <article className="project-panel" aria-labelledby={`${project.id}-title`}>
              <ProjectVisual project={project} />

              <div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="mono-label mono-label--accent">{project.index}</span>
                  <span className="mono-label">{project.category}</span>
                </div>

                <h3 className="item-title mt-4" id={`${project.id}-title`}>{project.title}</h3>
                <p className="body-copy mt-4">{project.description}</p>

                <ul className="tag-list mt-6">
                  {project.tech.map((tech) => (
                    <li className="tag" key={tech}>{tech}</li>
                  ))}
                </ul>

                <a
                  className="text-link mt-6"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.linkLabel}
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="visually-hidden">(opens in a new tab)</span>
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
