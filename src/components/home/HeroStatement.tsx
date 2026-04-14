type HeroStatementProps = {
  title: string;
};

export default function HeroStatement({ title }: HeroStatementProps) {
  return (
    <section className="hero-section hero-section--intro">
      <div className="hero-section__intro">
        <h1 className="hero-section__wordmark" aria-label={title}>
          <span className="hero-section__letters hero-section__letters--lead">
            <span
              className="hero-section__letter-layer hero-section__letter-layer--outline"
              aria-hidden="true"
            >
              PL
            </span>
            <span className="hero-section__letter-layer hero-section__letter-layer--fill">
              PL
            </span>
          </span>
          <span
            className="hero-section__planet-wrap"
            aria-hidden="true"
            data-testid="hero-planet-wrap"
          >
            <span className="hero-section__orbit" />
            <span className="hero-section__planet-halo" />
            <span className="hero-section__planet-shell">
              <img
                src="/assets/planet-logo.svg"
                alt=""
                className="hero-section__planet"
              />
            </span>
          </span>
          <span className="hero-section__letters hero-section__letters--trail">
            <span
              className="hero-section__letter-layer hero-section__letter-layer--outline"
              aria-hidden="true"
            >
              AF
            </span>
            <span className="hero-section__letter-layer hero-section__letter-layer--fill">
              AF
            </span>
          </span>
        </h1>
      </div>
    </section>
  );
}
