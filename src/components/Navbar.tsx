
'use client';

import { useState } from 'react';

const navLinks = [
  { label: 'Why ServiceHub', href: '#why-us' },
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQs', href: '#faqs' },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17L17 7M7 7H17V17" />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#" className="brand-logo" aria-label="ServiceHub home">
          <span className="brand-service">Service</span>
          <span className="brand-hub">Hub</span>
          <span className="brand-dot">.</span>
        </a>

        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#services"
            className="nav-cta mobile-cta"
            onClick={() => setMenuOpen(false)}
          >
            <span>Book a service</span>
            <span className="nav-cta-icon">
              <ArrowIcon />
            </span>
          </a>
        </nav>

        <a href="#services" className="nav-cta desktop-cta">
          <span>Book a service</span>
          <span className="nav-cta-icon">
            <ArrowIcon />
          </span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? 'menu-active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          type="button"
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
