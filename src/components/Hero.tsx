import { portfolio } from '../data/portfolio';
import { resumeHref, sectionVisibility } from '../lib/content';
import { ArrowUpRightIcon } from './Icons';
import { PipelineVideo } from './PipelineVideo';

function HighlightHeadline({ text, emphasis }: { text: string; emphasis: string }) {
  const index = emphasis ? text.indexOf(emphasis) : -1;
  if (index < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <em>{emphasis}</em>
      {text.slice(index + emphasis.length)}
    </>
  );
}

export function Hero() {
  const { hero, person } = portfolio;
  const resume = resumeHref();

  return (
    <section id="hero" className="hero" data-spotlight="true" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--rule">{hero.eyebrow}</p>

          <h1 id="hero-title" className="hero__headline">
            <HighlightHeadline text={hero.headline} emphasis={hero.emphasis} />
          </h1>

          <p className="hero__intro">{hero.supportingCopy}</p>

          <div className="hero__meta" aria-label="Location and availability">
            <span className="meta-tag">{person.location.toUpperCase()}</span>
            <span className="meta-sep" aria-hidden="true">
              /
            </span>
            <span className="meta-tag">{person.timezone}</span>
            {person.showAvailability && person.availability ? (
              <>
                <span className="meta-sep" aria-hidden="true">
                  /
                </span>
                <span className="meta-status">
                  <span className="meta-status__dot" aria-hidden="true" />
                  {person.availability.toUpperCase()}
                </span>
              </>
            ) : null}
          </div>

          <div className="hero__actions">
            {sectionVisibility.work ? (
              <a className="btn btn--primary" href="#work">
                See selected work
              </a>
            ) : null}
            {resume ? (
              <a className="btn btn--outline" href={resume} target="_blank" rel="noopener noreferrer">
                Resume
                <ArrowUpRightIcon />
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            ) : sectionVisibility.contact ? (
              <a className="btn btn--outline" href="#contact">
                Get in touch
              </a>
            ) : null}
          </div>
        </div>

        <figure className="hero__figure">
          <div
            className="hero__illustration-frame glass-surface float-3d"
            data-tilt=""
            data-tilt-max="6"
          >
            <PipelineVideo />
          </div>
          {hero.figureCaption ? (
            <figcaption className="caption">{hero.figureCaption}</figcaption>
          ) : null}
        </figure>
      </div>
    </section>
  );
}
