import { ArrowUpRight, Github } from 'lucide-react';
import SectionLabel from '@/components/SectionLabel';
import { projects } from '@/data/site';

export default function Projects() {
  return (
    <section id="projects" className="section-shell section-pad">
      <SectionLabel index="04" text="selected work" />
      <div className="section-head">
        <h2>Things I’ve built.</h2>
        <p className="lede">
          Small beginnings, thoughtful details, and plenty of room for the
          next version.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="project-card glass-card"
          >
            <div className="project-visual" aria-hidden="true">
              <div className="mini-window">
                <div className="mini-top">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="mini-body">
                  <div className="mini-pill">{project.visualLabel}</div>
                  <div className="mini-title">{project.visualTitle}</div>
                  <div className="mini-lines">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
            </div>

            <div className="project-content">
              <div className="project-meta">{project.meta}</div>
              <div className="project-file">{project.fileLabel}</div>
              <div className="project-tag">{project.tag}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="project-highlights">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <div className="chip-row">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              {(project.liveUrl || project.githubUrl) && (
                <div className="project-actions">
                  {project.liveUrl && (
                    <a
                      className="primary-btn"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live demo
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      className="secondary-btn"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      GitHub
                      <Github size={16} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
