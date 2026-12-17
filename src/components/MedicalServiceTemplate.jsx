import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from './SEO';

/**
 * Reusable, NMC-compliant, AEO/GEO-structured medical page template.
 * Renders direct-answer summary, clinical sections, FAQs, references,
 * E-E-A-T reviewer metadata, and JSON-LD schema.
 */
export default function MedicalServiceTemplate({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage,
  breadcrumbs,
  h1,
  directAnswer,
  procedureName,
  bodyLocation,
  howPerformed,
  followup,
  sections,
  faqs,
  references,
  lastReviewed = '2026-12-16'
}) {
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [canonicalUrl]);

  const pageUrl = `https://www.drharshilshah.com${canonicalUrl}`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#page`,
        name: h1,
        url: pageUrl,
        description,
        inLanguage: 'en-IN',
        lastReviewed,
        reviewedBy: {
          '@type': 'Person',
          '@id': 'https://www.drharshilshah.com/#physician',
          name: 'Dr. Harshil Shah'
        },
        about: {
          '@id': `${pageUrl}#procedure`
        }
      },
      {
        '@type': 'MedicalProcedure',
        '@id': `${pageUrl}#procedure`,
        name: procedureName,
        procedureType: 'https://schema.org/SurgicalProcedure',
        bodyLocation,
        howPerformed,
        followup
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: `https://www.drharshilshah.com${crumb.url}`
        }))
      }
    ]
  };

  return (
    <article style={{ background: '#f8fbfb', paddingBottom: '64px' }}>
      <SEO
        title={title}
        description={description}
        keywords={keywords}
        canonicalUrl={canonicalUrl}
        ogImage={ogImage}
        schema={schema}
      />

      {/* Header & AEO Direct Answer */}
      <header style={{ background: '#ffffff', borderBottom: '1px solid #d5e4e5', padding: '40px 20px' }}>
        <div className="mock-shell" style={{ maxWidth: '960px', margin: '0 auto' }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: '0.875rem', color: '#526e75', marginBottom: '16px' }}>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.url}>
                {idx > 0 && <span aria-hidden="true"> / </span>}
                {idx < breadcrumbs.length - 1 ? (
                  <Link to={crumb.url} style={{ color: '#146c72', textDecoration: 'none', fontWeight: 500 }}>
                    {crumb.name}
                  </Link>
                ) : (
                  <span style={{ color: '#0f2b30', fontWeight: 600 }}>{crumb.name}</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          <h1 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', fontWeight: 700, color: '#0f2b30', lineHeight: 1.2, marginBottom: '16px' }}>
            {h1}
          </h1>

          <div
            style={{
              background: '#eaf4f4',
              borderLeft: '4px solid #146c72',
              borderRadius: '8px',
              padding: '16px 20px',
              color: '#0f2b30',
              fontSize: '1.02rem',
              lineHeight: 1.65,
              marginBottom: '20px'
            }}
          >
            {directAnswer}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            <Link
              to="/appointment"
              style={{
                background: '#146c72',
                color: '#ffffff',
                padding: '12px 22px',
                borderRadius: '8px',
                fontWeight: 600,
                textDecoration: 'none',
                minHeight: '44px',
                display: 'inline-flex',
                alignItems: 'center'
              }}
            >
              Book Consultation
            </Link>
            <a
              href="https://wa.me/919316753985"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#ffffff',
                color: '#146c72',
                border: '1px solid #146c72',
                padding: '12px 22px',
                borderRadius: '8px',
                fontWeight: 600,
                textDecoration: 'none',
                minHeight: '44px',
                display: 'inline-flex',
                alignItems: 'center'
              }}
            >
              WhatsApp Clinic
            </a>
            <span style={{ fontSize: '0.85rem', color: '#526e75' }}>
              Medically reviewed by Dr. Harshil Shah, MS (Ortho) · GMC Reg. G-36119
            </span>
          </div>
        </div>
      </header>

      {/* Main Clinical Content */}
      <div className="mock-shell" style={{ maxWidth: '960px', margin: '36px auto 0', padding: '0 20px' }}>
        <div style={{ display: 'grid', gap: '24px' }}>
          {sections.map((sec) => (
            <section
              key={sec.heading}
              style={{
                background: '#ffffff',
                border: '1px solid #d5e4e5',
                borderRadius: '12px',
                padding: '28px 24px'
              }}
            >
              <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#0f2b30', marginBottom: '12px' }}>
                {sec.heading}
              </h2>
              {sec.paragraphs?.map((p, i) => (
                <p key={i} style={{ color: '#334e54', fontSize: '1rem', lineHeight: 1.7, marginBottom: '12px' }}>
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul style={{ margin: '8px 0 0', paddingLeft: '20px', color: '#334e54', lineHeight: 1.7 }}>
                  {sec.bullets.map((b, i) => (
                    <li key={i} style={{ marginBottom: '6px' }}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* FAQs */}
          <section
            style={{
              background: '#ffffff',
              border: '1px solid #d5e4e5',
              borderRadius: '12px',
              padding: '28px 24px'
            }}
            aria-label="Frequently Asked Questions"
          >
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#0f2b30', marginBottom: '16px' }}>
              Frequently Asked Questions
            </h2>
            <div style={{ display: 'grid', gap: '10px' }}>
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    style={{
                      border: '1px solid #d5e4e5',
                      borderRadius: '8px',
                      overflow: 'hidden'
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '14px 16px',
                        background: isOpen ? '#eaf4f4' : '#ffffff',
                        border: 'none',
                        color: '#0f2b30',
                        fontWeight: 600,
                        fontSize: '0.98rem',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        minHeight: '48px'
                      }}
                    >
                      <span>{faq.question}</span>
                      <span aria-hidden="true" style={{ marginLeft: '12px', color: '#146c72' }}>
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div style={{ padding: '12px 16px 16px', color: '#334e54', lineHeight: 1.65, fontSize: '0.95rem' }}>
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* References & Medical Review */}
          <section
            style={{
              background: '#ffffff',
              border: '1px solid #d5e4e5',
              borderRadius: '12px',
              padding: '24px'
            }}
          >
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f2b30', marginBottom: '10px' }}>
              Clinical References &amp; Medical Review
            </h2>
            <p style={{ fontSize: '0.9rem', color: '#526e75', marginBottom: '10px', lineHeight: 1.6 }}>
              <strong>Medically reviewed by:</strong> Dr. Harshil Shah, MS (Orthopaedics), Gujarat Medical Council Reg. No. G-36119 · <strong>Last reviewed:</strong> {lastReviewed}.{' '}
              <Link to="/editorial-policy" style={{ color: '#146c72', textDecoration: 'underline' }}>Editorial Policy</Link> ·{' '}
              <Link to="/medical-review-policy" style={{ color: '#146c72', textDecoration: 'underline' }}>Medical Review Policy</Link>
            </p>
            <ul style={{ margin: 0, paddingLeft: '20px', color: '#526e75', fontSize: '0.88rem', lineHeight: 1.65 }}>
              {references.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ul>
          </section>

          {/* Consultation Block */}
          <section
            style={{
              background: '#eaf4f4',
              border: '1px solid #d5e4e5',
              borderRadius: '12px',
              padding: '28px 24px',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px'
            }}
          >
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f2b30', marginBottom: '6px' }}>
                Consult Dr. Harshil Shah in Ahmedabad
              </h2>
              <p style={{ margin: 0, color: '#334e54', fontSize: '0.95rem' }}>
                Curis Hospitals, Sindhu Bhavan Road, Bodakdev · Mon–Sat: 10:00 AM – 1:00 PM &amp; 5:00 PM – 7:00 PM · +91 93167 53985
              </p>
            </div>
            <Link
              to="/appointment"
              style={{
                background: '#146c72',
                color: '#ffffff',
                padding: '12px 24px',
                borderRadius: '8px',
                fontWeight: 600,
                textDecoration: 'none',
                minHeight: '44px',
                display: 'inline-flex',
                alignItems: 'center'
              }}
            >
              Book Consultation
            </Link>
          </section>
        </div>
      </div>
    </article>
  );
}
