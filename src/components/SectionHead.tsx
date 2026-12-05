import type { SectionText } from '../data/types';

export function SectionHead({
  id,
  text,
}: {
  id: string;
  text: SectionText;
}) {
  return (
    <header className="section-head">
      <div className="section-head__kicker">
        <span className="section-head__index" aria-hidden="true">
          {text.index}
        </span>
        <span className="section-head__rule" aria-hidden="true" />
        <p className="eyebrow">{text.label}</p>
      </div>
      <h2 id={`${id}-title`} className="section-head__heading">
        {text.heading}
      </h2>
      {text.blurb ? <p className="section-head__blurb">{text.blurb}</p> : null}
    </header>
  );
}
