import type { Project } from '../data/types';
import { isHttpUrl, resolveDownloadMeta, resolvePublicAssetUrl } from '../lib/content';
import { ArrowUpRightIcon, DownloadIcon, GithubIcon } from './Icons';
import { ProjectDiagram } from './ProjectDiagram';

export function ProjectCard({
  project,
  indexLabel,
}: {
  project: Project;
  indexLabel: string;
}) {
  const showDemo = isHttpUrl(project.demoUrl);
  const downloadMeta = resolveDownloadMeta(project.downloadUrl);
  const screenshotUrl = resolvePublicAssetUrl(project.screenshot);

  return (
    <article
      className="project-card glass-surface"
      data-tilt=""
      data-tilt-max="5.5"
      aria-labelledby={`project-${project.id}-title`}
    >
      <div className="project-card__top">
        <div className="project-card__kicker">
          <span className="mono-index">{indexLabel}</span>
          <span className="status-pill">{project.status}</span>
        </div>

        <h3 id={`project-${project.id}-title`} className="project-card__title">
          {project.title}
        </h3>
        <p className="project-card__tagline">{project.tagline}</p>
      </div>

      <div className="project-card__visual">
        {screenshotUrl ? (
          <img
            src={screenshotUrl}
            alt={`${project.title} application screenshot`}
            loading="lazy"
            width={640}
            height={240}
          />
        ) : (
          <ProjectDiagram kind={project.architectureType} title={project.title} />
        )}
      </div>

      <p className="project-card__summary">{project.summary}</p>

      {project.metrics.length > 0 ? (
        <dl className="project-card__metrics" aria-label={`${project.title} verified metrics`}>
          {project.metrics.map((metric) => (
            <div key={metric.label} className="mini-metric">
              <dt>{metric.label}</dt>
              <dd>{metric.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      <ul className="stack-list stack-list--compact" aria-label="Technology stack">
        {project.stack.slice(0, 8).map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>

      <div className="project-card__actions">
        {/* Stretched ::after pseudo-element makes the entire card navigate to repoUrl without nested anchors. */}
        <a
          className="project-card__repo-link"
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <GithubIcon />
          <span>View repository</span>
          <ArrowUpRightIcon />
          <span className="sr-only"> for {project.title} on GitHub (opens in new tab)</span>
        </a>

        {showDemo || downloadMeta ? (
          <div className="project-card__secondary-actions">
            {showDemo ? (
              <a
                className="project-card__demo-link"
                href={project.demoUrl!}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Live demo</span>
                <ArrowUpRightIcon />
                <span className="sr-only"> of {project.title} (opens in new tab)</span>
              </a>
            ) : null}

            {downloadMeta ? (
              <a
                className="project-card__demo-link project-card__download-link"
                href={downloadMeta.href}
                download={downloadMeta.filename}
              >
                <DownloadIcon />
                <span>{project.downloadLabel ?? 'Download ZIP'}</span>
                <span className="sr-only"> source archive for {project.title}</span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
