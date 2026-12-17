import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SEO from '../components/SEO';

export default function ThankYouPage() {
  const location = useLocation();
  const bookingSummary = location.state?.summary || null;

  useEffect(() => {
    window.scrollTo(0, 0);
    // Fire clean conversion event without any personal or health data
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        event_category: 'appointment',
        event_label: 'consultation_request'
      });
    }
  }, []);

  return (
    <section
      style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 20px',
        background: '#f8fbfb'
      }}
      aria-label="Appointment confirmation"
    >
      <SEO
        title="Appointment Request Received | Dr. Harshil Shah"
        description="Thank you for requesting an orthopaedic consultation with Dr. Harshil Shah in Ahmedabad."
        canonicalUrl="/appointment/thank-you"
        robots="noindex, nofollow"
      />

      <div
        style={{
          maxWidth: '620px',
          width: '100%',
          background: '#ffffff',
          borderRadius: '16px',
          padding: '40px 32px',
          boxShadow: '0 10px 30px rgba(15, 43, 48, 0.08)',
          border: '1px solid #d5e4e5',
          textAlign: 'center'
        }}
      >
        <div
          style={{
            width: '56px',
            height: '56px',
            margin: '0 auto 20px',
            borderRadius: '50%',
            background: '#eaf4f4',
            color: '#146c72',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#0f2b30', marginBottom: '12px' }}>
          Appointment Request Received
        </h1>

        <p style={{ fontSize: '1rem', color: '#526e75', lineHeight: 1.6, marginBottom: '24px' }}>
          Thank you for reaching out. Dr. Harshil Shah&apos;s clinic desk will contact you by phone or WhatsApp to confirm your consultation slot.
        </p>

        {bookingSummary?.referenceId && (
          <div
            style={{
              background: '#eaf4f4',
              borderRadius: '10px',
              padding: '14px 18px',
              marginBottom: '24px',
              color: '#0f2b30',
              fontSize: '0.95rem'
            }}
          >
            <strong>Reference ID:</strong> {bookingSummary.referenceId}
            {bookingSummary.appointment_date ? ` · Preferred Date: ${bookingSummary.appointment_date}` : ''}
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to="/"
            style={{
              background: '#146c72',
              color: '#ffffff',
              padding: '12px 24px',
              borderRadius: '8px',
              fontWeight: 600,
              textDecoration: 'none'
            }}
          >
            Back to Home
          </Link>
          <a
            href="tel:+919316753985"
            style={{
              background: '#ffffff',
              color: '#146c72',
              border: '1px solid #146c72',
              padding: '12px 24px',
              borderRadius: '8px',
              fontWeight: 600,
              textDecoration: 'none'
            }}
          >
            Call Clinic: +91 93167 53985
          </a>
        </div>
      </div>
    </section>
  );
}
