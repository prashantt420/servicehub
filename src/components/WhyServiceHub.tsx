
const benefits = [
  {
    icon: "home",
    title: "Local Surat coverage",
    description: "Find services available around your neighbourhood.",
  },
  {
    icon: "clipboard",
    title: "Clear service details",
    description: "Understand the service before you decide to book.",
  },
  {
    icon: "calendar",
    title: "Easy booking",
    description: "A simpler way to arrange essential home services.",
  },
];

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 10.5 12 3l9 7.5V21H3V10.5Z" />
      <path d="M9 21v-8h6v8" />
    </svg>
  );
}

function ClipboardIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4V2h6v2M9 11h6M9 15h6" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18M8 15l2 2 5-5" />
    </svg>
  );
}

const icons = [HomeIcon, ClipboardIcon, CalendarIcon];

export default function WhyServiceHub() {
  return (
    <section className="why-section" id="why-us">
      <div className="why-container">
        <div className="why-heading">
          <span className="why-eyebrow">WHY SERVICEHUB?</span>

          <h2>
            No more chasing people
            <br />
            to get your home sorted.
          </h2>

          <p>
            Reliable local professionals, clear service details
            and easier bookings. All in one place.
          </p>
        </div>

        <div className="why-cards">
          {benefits.map((benefit, index) => {
            const Icon = icons[index];

            return (
              <article className="why-card" key={benefit.title}>
                <div className="why-card-icon">
                  <Icon />
                </div>

                <div className="why-card-content">
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
