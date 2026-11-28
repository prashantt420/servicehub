
'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

const services = [
  'Pest Control',
  'Car Wash',
  'Solar Cleaner',
];

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 12.5L10 17L19 7"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default function Hero() {
  const [serviceIndex, setServiceIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setServiceIndex((current) => (current + 1) % services.length);
    }, 1400);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-trust">
          <span className="trust-dot" />
          <span>Home services, made simpler in Surat</span>
        </div>

        <h1 className="hero-title">
          <span>Trusted</span>

          <span className="hero-service" key={serviceIndex}>
            {services[serviceIndex]}
          </span>

          <span>in Minutes!</span>
        </h1>

        <p className="hero-description">
          Reliable professionals for your home, delivered right
          to your doorstep. Book your service without the hassle.
        </p>

        <a href="#services" className="hero-cta">
          <span className="hero-cta-text">Explore our services</span>
          <span className="hero-cta-icon">
            <ArrowIcon />
          </span>
        </a>

        <div className="hero-benefits">
          <div className="benefit-item">
            <span className="benefit-icon">
              <CheckIcon />
            </span>
            <span>Local Surat coverage</span>
          </div>

          <div className="benefit-item">
            <span className="benefit-icon">
              <CheckIcon />
            </span>
            <span>Clear service details</span>
          </div>

          <div className="benefit-item">
            <span className="benefit-icon">
              <CheckIcon />
            </span>
            <span>Easy booking</span>
          </div>
        </div>

        <div className="hero-locations">
          <span className="locations-label">SERVING</span>

          {['Adajan', 'Vesu', 'Pal', 'Althan'].map((area) => (
            <span className="location-chip" key={area}>
              {area}
            </span>
          ))}
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-image-glow" />

        <Image
          src="/images/hero-technicians.png"
          alt="ServiceHub technicians for home and maintenance services"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 55vw"
          className="hero-technicians"
        />
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7 17L17 7M7 7H17V17"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
