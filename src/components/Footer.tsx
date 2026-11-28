
const serviceLinks = [
  "Pest Control",
  "Solar Panel Cleaning",
  "Doorstep Car Cleaning",
  "Home Cleaning",
  "AC Services",
  "RO Services",
  "Plumbing",
  "Electrical Services",
  "Househelp",
  "Painting & Repairs",
];

const areas = ["Adajan", "Vesu", "Pal", "Althan"];

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-container">

        <div className="footer-top">

          <div className="footer-brand">
            <a href="/" className="footer-logo">
              Service<span>Hub.</span>
            </a>

            <p>
              Reliable home services, made simpler.
              Find trusted local professionals for
              the work your home needs.
            </p>

            <div className="footer-contact">
              <span>Get in touch</span>
              <a href="mailto:hello@servicehub.in">
                hello@servicehub.in
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h4>SUPPORT</h4>
            <a href="#contact">Contact Us</a>
            <a href="#faqs">Frequently Asked Questions</a>
            <a href="#how-it-works">How It Works</a>
          </div>

          <div className="footer-column">
            <h4>COMPANY</h4>
            <a href="#why-us">Why ServiceHub</a>
            <a href="#services">Our Services</a>
            <a href="#contact">Partner With Us</a>
          </div>

          <div className="footer-column">
            <h4>LEGAL</h4>
            <a href="/terms">Terms & Conditions</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/cancellation">Cancellation Policy</a>
          </div>

          <div className="footer-column">
            <h4>LOCAL PRESENCE</h4>
            <p>Currently serving</p>
            <strong>Surat, Gujarat</strong>
            <a href="#services">Explore services</a>
          </div>

        </div>

        <div className="footer-directory">

          <div className="footer-directory-block">
            <h4>OUR SERVICES</h4>
            <div className="footer-link-grid">
              {serviceLinks.map((service) => (
                <a href="#services" key={service}>
                  {service}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-directory-block">
            <h4>AREAS WE SERVE</h4>
            <div className="footer-area-list">
              {areas.map((area) => (
                <a href="#services" key={area}>
                  {area}
                </a>
              ))}
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <a href="/" className="footer-bottom-logo">
            Service<span>Hub.</span>
          </a>

          <p>
            © 2026 ServiceHub.
            All rights reserved.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="Facebook">Facebook</a>
            <a href="#" aria-label="LinkedIn">LinkedIn</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
