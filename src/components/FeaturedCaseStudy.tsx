import type { Project } from '../data/types';
import { isHttpUrl, resolveDownloadMeta, resolvePublicAssetUrl } from '../lib/content';
import { CaseStudyDrawer } from './CaseStudyDrawer';
import { ArrowUpRightIcon, DownloadIcon, GithubIcon } from './Icons';
import { LinguaflowArchitecture } from './LinguaflowArchitecture';
import { ProjectDiagram } from './ProjectDiagram';
import { SkillZenArchitecture } from './SkillZenArchitecture';

export function FeaturedCaseStudy({ project }: { project: Project }) {
  const showDemo = isHttpUrl(project.demoUrl);
  const downloadMeta = resolveDownloadMeta(project.downloadUrl);
  const screenshotUrl = resolvePublicAssetUrl(project.screenshot);

  return (
    <article
      className="featured-case glass-surface reveal-stagger"
      data-tilt=""
      data-tilt-max="2.2"
      aria-labelledby={`featured-${project.id}`}
    >
      <div className="featured-case__header">
        <div className="featured-case__meta">
          <span className="badge badge--accent">Featured Case Study · 01</span>
          <span className="status-pill">{project.status}</span>
        </div>

        <h3 id={`featured-${project.id}`} className="featured-case__title">
          {project.title}
        </h3>
        <p className="featured-case__tagline">{project.tagline}</p>
        <p className="featured-case__summary">{project.summary}</p>
        <p className="featured-case__role">
          <span className="mono-label">ROLE</span>
          <span>{project.role}</span>
        </p>
      </div>

      {project.metrics.length > 0 ? (
        <dl className="metrics-strip" aria-label="Verified repository specifications">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="metric-item">
              <dt className="metric-item__label">{metric.label}</dt>
              <dd className="metric-item__value">{metric.value}</dd>
              <dd className="metric-item__evidence">Source: {metric.evidence}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      <div className="featured-case__visual">
        {screenshotUrl ? (
          <figure className="screenshot-figure">
            <img
              src={screenshotUrl}
              alt={`${project.title} application screenshot`}
              loading="lazy"
              width={960}
              height={540}
            />
            <figcaption className="arch-caption">Application screenshot — {project.title}</figcaption>
          </figure>
        ) : project.architectureType === 'translation-studio' ? (
          <LinguaflowArchitecture />
        ) : project.architectureType === 'recommendation' ? (
          <SkillZenArchitecture />
        ) : (
          <ProjectDiagram kind={project.architectureType} title={project.title} />
        )}
      </div>

      <div className="featured-case__highlights">
        <div className="highlight-col">
          <h4 className="mono-heading">Context &amp; Approach</h4>
          <p>{project.problem}</p>
          <p>{project.approach}</p>
        </div>

        <div className="highlight-col">
          <h4 className="mono-heading">Core Functionality &amp; Verification</h4>
          <ul className="editorial-list">
            {project.outcome.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {project.scopeNote ? <p className="scope-note">{project.scopeNote}</p> : null}
        </div>
      </div>

      <div className="featured-case__footer">
        <ul className="stack-list" aria-label="Technology stack">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="featured-case__actions">
          <a
            className="btn btn--primary"
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon />
            View repository
            <ArrowUpRightIcon />
            <span className="sr-only"> for {project.title} on GitHub (opens in new tab)</span>
          </a>

          {showDemo ? (
            <a
              className="btn btn--outline"
              href={project.demoUrl!}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live demo
              <ArrowUpRightIcon />
              <span className="sr-only"> of {project.title} (opens in new tab)</span>
            </a>
          ) : null}

          {downloadMeta ? (
            <a
              className="btn btn--outline"
              href={downloadMeta.href}
              download={downloadMeta.filename}
            >
              <DownloadIcon />
              {project.downloadLabel ?? 'Download ZIP'}
              <span className="sr-only"> source archive for {project.title}</span>
            </a>
          ) : null}
        </div>
      </div>

      <CaseStudyDrawer
        project={project}
        label="Expand full 5-stage engineering breakdown (Context to Outcome)"
      />
    </article>
  );
}
