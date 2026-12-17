import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function EditorialPolicyPage({ mode = 'editorial' }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [mode]);

  const isReview = mode === 'review';
  const title = isReview
    ? 'Medical Review Policy | Dr. Harshil Shah'
    : 'Editorial Policy | Dr. Harshil Shah';
  const canonicalUrl = isReview ? '/medical-review-policy' : '/editorial-policy';
  const h1 = isReview ? 'Medical Review Policy' : 'Editorial Policy';

  return (
    <section style={{ background: '#f8fbfb', padding: '48px 20px 72px' }}>
      <SEO
        title={title}
        description="Standards for clinical accuracy, evidence-based references, medical review, and ethical patient communication on drharshilshah.com."
        canonicalUrl={canonicalUrl}
        ogImage="https://www.drharshilshah.com/profile2.webp"
      />

      <div className="mock-shell" style={{ maxWidth: '860px', margin: '0 auto', background: '#ffffff', border: '1px solid #d5e4e5', borderRadius: '14px', padding: '36px 28px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#0f2b30', marginBottom: '16px' }}>
          {h1}
        </h1>
        <p style={{ color: '#334e54', lineHeight: 1.7, marginBottom: '16px' }}>
          All medical and surgical information published on drharshilshah.com is intended strictly for patient education and does not replace an in-person clinical examination or individualised medical advice.
        </p>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f2b30', marginTop: '24px', marginBottom: '10px' }}>
          1. Clinical Accuracy &amp; Scope
        </h2>
        <p style={{ color: '#334e54', lineHeight: 1.7, marginBottom: '14px' }}>
          Every condition and procedure page is reviewed by Dr. Harshil Shah, MS (Orthopaedics), Gujarat Medical Council Registration No. G-36119, to ensure alignment with procedures actually performed and current orthopaedic evidence.
        </p>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f2b30', marginTop: '24px', marginBottom: '10px' }}>
          2. Evidence Sources &amp; Citations
        </h2>
        <p style={{ color: '#334e54', lineHeight: 1.7, marginBottom: '14px' }}>
          Clinical statements reference primary orthopaedic guidelines and peer-reviewed sources such as AAOS OrthoInfo, NICE Guidelines (NG157, NG226), Cochrane Reviews, National Joint Registry reports, and PubMed-indexed studies.
        </p>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f2b30', marginTop: '24px', marginBottom: '10px' }}>
          3. Ethical Communication &amp; Updates
        </h2>
        <p style={{ color: '#334e54', lineHeight: 1.7, marginBottom: '20px' }}>
          In accordance with National Medical Commission (NMC) guidelines, we do not publish guaranteed surgical outcomes, percentage success promises, superiority claims, or promotional patient testimonials. Pages are scheduled for review every 12 months or whenever clinical guidance updates. Reader correction requests are reviewed within 7 days.
        </p>

        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          <Link to="/treatments" style={{ color: '#146c72', fontWeight: 600, textDecoration: 'underline' }}>
            Explore Treatments
          </Link>
          <Link to="/medical-disclaimer" style={{ color: '#146c72', fontWeight: 600, textDecoration: 'underline' }}>
            Medical Disclaimer
          </Link>
          <Link to="/privacy" style={{ color: '#146c72', fontWeight: 600, textDecoration: 'underline' }}>
            Privacy Policy
          </Link>
        </div>
      </div>
    </section>
  );
}
