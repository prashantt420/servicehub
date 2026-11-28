
const services = [
  {
    title: "Pest Control",
    description: "Professional pest treatment for your home.",
    image: "/images/pest-control.png",
    href: "#contact",
  },
  {
    title: "Househelp",
    description: "Reliable househelp for your daily needs.",
    image: "/images/househelp.png",
    href: "#contact",
  },
  {
    title: "Solar Panel Cleaning",
    description: "Keep your solar panels clean and efficient.",
    image: "/images/solar-cleaning.png",
    href: "#contact",
  },
  {
    title: "Doorstep Car Cleaning",
    description: "Convenient car cleaning at your doorstep.",
    image: "/images/car-cleaning.png",
    href: "#contact",
  },
  {
    title: "Home Cleaning",
    description: "Reliable cleaning for a fresher home.",
    image: "/images/home-cleaning.png",
    href: "#contact",
  },
  {
    title: "Solar Installation",
    description: "Professional solar panel installation.",
    image: "/images/solar-installation.png",
    href: "#contact",
  },
  {
    title: "Plumbing",
    description: "Help with everyday plumbing needs.",
    image: "/images/plumbing.png",
    href: "#contact",
  },
  {
    title: "Electrician",
    description: "Electrical repairs and installations.",
    image: "/images/electrician.png",
    href: "#contact",
  },
  {
    title: "Geyser Service",
    description: "Geyser inspection and maintenance.",
    image: "/images/geyser.png",
    href: "#contact",
  },
];

export default function ServicesSection() {
  return (
    <section className="services-section" id="services">
      <div className="services-container">

        <div className="services-heading">
          <span className="services-eyebrow">
            OUR SERVICES
          </span>

          <h2>
            The right help
            <br />
            for every home.
          </h2>

          <p>
            From everyday cleaning to specialised home
            maintenance, find reliable services for your
            home, all in one place.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <a
              href={service.href}
              className="service-card"
              key={service.title}
            >
              <div className="service-card-image">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                />
              </div>

              <div className="service-card-info">
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                <span className="service-card-arrow">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 12h14M12 5l7 7-7 7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
