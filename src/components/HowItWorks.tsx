
const steps = [
  {
    number: "01",
    title: "Choose your service",
    description:
      "Explore our range of home services and find exactly what you need.",
    visual: "services",
  },
  {
    number: "02",
    title: "Select your requirements",
    description:
      "Choose your service type, share your requirements and preferred time.",
    visual: "details",
  },
  {
    number: "03",
    title: "Confirm your booking",
    description:
      "Submit your details and our team will help arrange your service.",
    visual: "booking",
  },
];

function ServiceVisual() {
  return (
    <div className="how-visual-content">
      <div className="mock-label">AVAILABLE SERVICES</div>
      <div className="mock-service active">
        <span className="mock-service-icon">PC</span>
        <span>
          <strong>Pest Control</strong>
          <small>Home protection</small>
        </span>
        <span className="mock-check">✓</span>
      </div>
      <div className="mock-service">
        <span className="mock-service-icon">SC</span>
        <span>
          <strong>Solar Cleaning</strong>
          <small>Panel maintenance</small>
        </span>
      </div>
      <div className="mock-service">
        <span className="mock-service-icon">CC</span>
        <span>
          <strong>Car Cleaning</strong>
          <small>Doorstep service</small>
        </span>
      </div>
      <div className="mock-footer">Explore all services <span>→</span></div>
    </div>
  );
}

function DetailsVisual() {
  return (
    <div className="how-visual-content">
      <div className="mock-label">SERVICE DETAILS</div>
      <div className="mock-form-row">
        <span>Selected service</span>
        <strong>Pest Control</strong>
      </div>
      <div className="mock-form-row">
        <span>Property type</span>
        <strong>2 BHK <span>⌄</span></strong>
      </div>
      <div className="mock-form-row">
        <span>Preferred date</span>
        <strong>Choose date <span>⌄</span></strong>
      </div>
      <div className="mock-form-row">
        <span>Preferred time</span>
        <strong>Morning <span>⌄</span></strong>
      </div>
      <div className="mock-action">Continue <span>→</span></div>
    </div>
  );
}

function BookingVisual() {
  return (
    <div className="how-visual-content booking-visual">
      <div className="mock-success">
        <svg viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="2"/>
          <path d="m14 24 7 7 14-15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div className="mock-booking-title">You're almost there.</div>
      <p>Share your contact details to arrange your service.</p>
      <div className="mock-input">Your name</div>
      <div className="mock-input">Mobile number</div>
      <div className="mock-action">Confirm booking <span>→</span></div>
      <small className="mock-secure">Your details are used for booking coordination.</small>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section className="how-section" id="how-it-works">
      <div className="how-container">

        <div className="how-heading">
          <span className="how-eyebrow">HOW IT WORKS</span>

          <h2>
            Good service.
            <br />
            Just three simple steps.
          </h2>

          <p>
            Getting reliable home services shouldn't be
            complicated. Here's how ServiceHub makes it easier.
          </p>
        </div>

        <div className="how-grid">
          {steps.map((step) => (
            <article className="how-card" key={step.number}>
              <div className="how-visual">
                {step.visual === "services" && <ServiceVisual />}
                {step.visual === "details" && <DetailsVisual />}
                {step.visual === "booking" && <BookingVisual />}
              </div>

              <div className="how-step-label">
                STEP {step.number}
              </div>

              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
