
export default function CTASection() {
  return (
    <section className="cta-section" id="download">
      <div className="cta-card">

        <div className="cta-visual">
          <img
            src="/images/servicehub-app-mockup.png"
            alt="ServiceHub app preview"
          />
        </div>

        <div className="cta-content">
          <span className="cta-eyebrow">
            YOUR HOME, OUR PRIORITY
          </span>

          <h2>
            Get trusted home services
            <br />
            <span>without the hassle.</span>
          </h2>

          <p>
            From everyday maintenance to specialised services,
            find reliable professionals for your home with ServiceHub.
          </p>

          <div className="cta-actions">
            <a href="#services" className="cta-primary">
              <span>Explore our services</span>
              <span className="cta-arrow">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 17 17 7M7 7h10v10"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>

            <a href="#contact" className="cta-secondary">
              Contact our team
            </a>
          </div>

          <div className="cta-note">
            Serving Adajan, Vesu, Pal and Althan, Surat
          </div>
        </div>

      </div>
    </section>
  );
}
