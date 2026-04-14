import SectionShell from '../common/SectionShell';

type HeroStatementProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function HeroStatement({
  eyebrow,
  title,
  description,
}: HeroStatementProps) {
  return (
    <SectionShell className="hero-section" eyebrow={eyebrow}>
      <div className="hero-section__grid">
        <div className="hero-section__copy">
          <h1 className="hero-section__title">{title}</h1>
          <p className="hero-section__description">{description}</p>
        </div>
        <div className="hero-section__planet-wrap" aria-hidden="true">
          <span className="hero-section__orbit" />
          <img
            src="/assets/planet-logo.svg"
            alt=""
            className="hero-section__planet"
          />
        </div>
      </div>
    </SectionShell>
  );
}
