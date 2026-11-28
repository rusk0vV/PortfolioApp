import { PROJECTS_DATA } from '../data/resume';

export function Projects() {
  const delays = ['d1', 'd2'];

  return (
    <section id="projects" className="section-block">
      <div className="section-header flex justify-between items-center">
        <span className="eyebrow reveal-left">PROJECTS</span>
        <span className="section-number">02</span>
      </div>

      <div className="projects-body">
        <div className="projects-grid">
          {PROJECTS_DATA.map((project, index) => {
            const delayClass = delays[index] ?? 'd1';
            const cardVariant = project.featured
              ? 'project-card--featured'
              : 'project-card--regular';
            const stripeClass = project.featured
              ? 'project-stripe-featured'
              : 'project-stripe-regular';

            return (
              <article
                key={project.titleLine1}
                className={`project-card ${cardVariant} reveal-scale ${delayClass}`}
              >
                <div className={stripeClass} />
                <div className="project-inner">
                  <p className="project-num">{project.numberLabel}</p>

                  <h2 className="project-name">
                    {project.titleLine1}
                    <em>{project.titleLine2Italic}</em>
                  </h2>

                  <p className="project-sub">{project.subtitle}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.pills.map((pill) => (
                      <span key={pill} className="project-pill">
                        {pill}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col mb-6">
                    {project.bullets.map((bullet, bulletIdx) => (
                      <p key={bulletIdx} className="project-bullet justified">
                        {bullet}
                      </p>
                    ))}
                  </div>

                  <div className="mt-auto pt-2 flex items-center gap-5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      GitHub
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
