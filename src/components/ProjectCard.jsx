export default function ProjectCard({ project }) {
    return (
      <article className="project">
        <div className="project__preview" aria-hidden="true">
          <div className="project__preview-inner">
            <div className="project__pv-bar">
              <i />
              <i />
              <i />
            </div>
            <div className="project__pv-hero" />
            <div className="project__pv-row">
              <div className="project__pv-box" />
              <div className="project__pv-box project__pv-box--accent" />
              <div className="project__pv-box" />
            </div>
            <div className="project__pv-row">
              <div className="project__pv-box" />
              <div className="project__pv-box" />
            </div>
          </div>
        </div>
        <div className="project__body">
          <p className="project__cat">{project.category}</p>
          <h3 className="project__name">{project.name}</h3>
          <p className="project__desc">{project.description}</p>
          {project.tech && (
            <div className="tags">
              {project.tech.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow"
            >
              View Live Site <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      </article>
    )
  }