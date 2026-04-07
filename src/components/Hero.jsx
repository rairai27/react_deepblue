const Hero = () => {
  return (
    <section className="hero-section" id="top">
      <div className="hero-overlay">
        <div className="container hero-content">
          <span className="hero-badge">Ocean Conservation Blog</span>

        <h1 className="hero-title">
        <span className="hero-line">Discover the Secrets of</span>
        <span className="hero-line">
            the <span className="hero-deep">Deep</span>
        </span>
        </h1>

          <p>
            Exploring the mysteries of marine life, from the coral reefs to the
            abyssal plains. Join us in protecting our blue planet.
          </p>

          <div className="hero-actions">
            <a href="#stories" className="btn btn-primary">
              Start Reading
            </a>
            <a href="#expeditions" className="btn btn-secondary">
              Latest Issue
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;