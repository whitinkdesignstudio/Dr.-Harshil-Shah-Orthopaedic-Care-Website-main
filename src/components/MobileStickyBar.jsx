import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Sticky bottom conversion bar on mobile viewports (<= 768px).
 * Ensures Call, WhatsApp, and Book CTAs are always reachable within 44x44px tap targets.
 */
export default function MobileStickyBar() {
  return (
    <nav className="mobile-sticky-cta-bar" aria-label="Quick clinic actions">
      <a href="tel:+919316753985" className="mobile-sticky-btn mobile-sticky-outline">
        Call
      </a>
      <a
        href="https://wa.me/919316753985"
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-sticky-btn mobile-sticky-outline"
      >
        WhatsApp
      </a>
      <Link to="/appointment" className="mobile-sticky-btn mobile-sticky-primary">
        Book Consult
      </Link>
    </nav>
  );
}
