import { useState } from 'react'
import { LuArrowUpRight } from 'react-icons/lu'
import { Heading, Modal } from './Shared'
import { profile } from '../Data/profile'
import { projects } from '../Data/projects'

function ProjectDetails({ project, onClose }) {
  return (
    <Modal title={project.title} onClose={onClose} className="project-modal">
      <div className="dialog-content">
        <div className="project-meta">
          <span className="mono">{project.type}</span>
          <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
            {project.action} <LuArrowUpRight />
          </a>
        </div>
        <img className="screenshot" src={project.screenshot} alt={project.alt} />
        <h3>How I built it</h3>
        {project.details.map((detail) => (
          <p key={detail}>{detail}</p>
        ))}
      </div>
    </Modal>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  return (
    <section className="section container" id="Projects" aria-label="Projects">
      <div className="section-head">
        <Heading>Selected projects</Heading>
        <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
          <span>
            <span className="view-label">View </span>GitHub
          </span>{' '}
          <LuArrowUpRight />
        </a>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project" key={project.title}>
            <div className="project-art">
              <img src={project.art} alt="" width="1024" height="512" />
            </div>
            <div className="project-body">
              <h3>
                <button
                  className="project-button"
                  onClick={() => setSelected(project)}
                  aria-haspopup="dialog"
                >
                  {project.title} <LuArrowUpRight size="1em" />
                </button>
              </h3>
              <p>{project.summary}</p>
              <ul className="tags">
                {project.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
              <div className="project-actions">
                <span>Project details</span>
                <a
                  className="text-link"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={project.action + ' for ' + project.title}
                >
                  {project.action} <LuArrowUpRight />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      {selected && <ProjectDetails project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
