import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function PrivacyPolicyPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Privacy Policy | Dr. Harshil Shah Orthopaedic Care',
    description: 'Patient privacy policy, medical confidentiality and data protection standards for Dr. Harshil Shah clinic.'
  };

  return (
    <div className="policy-page" style={{ padding: '60px 20px', maxWidth: '850px', margin: '0 auto', color: '#1f2937' }}>
      <SEO
        title="Privacy Policy | Dr. Harshil Shah Orthopaedic Clinic"
        description="Learn how Dr. Harshil Shah's orthopaedic clinic in Ahmedabad safeguards your medical records, online appointment details, and patient privacy."
        canonicalUrl="/privacy"
        ogImage="https://www.drharshilshah.com/doctor-hero-office.webp"
        schema={schema}
      />
      <h1 style={{ fontSize: '2.4rem', fontWeight: 700, color: '#0f2b30', marginBottom: '16px' }}>
        Privacy Policy
      </h1>
      <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '32px' }}>
        Last Updated: October 2026
      </p>

      <section style={{ marginBottom: '28px', lineHeight: 1.7 }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 600, color: '#146c72', marginBottom: '10px' }}>
          1. Commitment to Patient Confidentiality
        </h2>
        <p>
          At the clinic of Dr. Harshil Shah, safeguarding your private health records and personal information is our highest priority. This policy outlines how information submitted through our online consultation desk, WhatsApp line, and appointment booking form is managed, stored, and protected.
        </p>
      </section>

      <section style={{ marginBottom: '28px', lineHeight: 1.7 }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 600, color: '#146c72', marginBottom: '10px' }}>
          2. Information We Collect
        </h2>
        <p>When you contact our clinic or request an appointment, we may collect:</p>
        <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
          <li><strong>Personal Details:</strong> Full name, age, phone number, and email address.</li>
          <li><strong>Clinical Details:</strong> Primary joint concern (knee, hip, shoulder), pain symptoms, and uploaded medical diagnostic reports or MRI scans (for second opinion requests).</li>
          <li><strong>Appointment Preferences:</strong> Preferred dates, consultation slots, and hospital visit locations.</li>
        </ul>
      </section>

      <section style={{ marginBottom: '28px', lineHeight: 1.7 }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 600, color: '#146c72', marginBottom: '10px' }}>
          3. How Your Information Is Used
        </h2>
        <p>Your details are used strictly for clinical communication and care coordination:</p>
        <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
          <li>Coordinating appointment timings and sending visit confirmations.</li>
          <li>Assessing clinical suitability for in-clinic evaluations or second opinions.</li>
          <li>Responding to emergency inquiries and patient follow-ups.</li>
        </ul>
        <p style={{ marginTop: '10px' }}>
          <strong>We never sell, rent, or trade patient information to third-party marketing companies.</strong>
        </p>
      </section>

      <section style={{ marginBottom: '28px', lineHeight: 1.7 }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 600, color: '#146c72', marginBottom: '10px' }}>
          4. Digital Personal Data Protection (DPDP) Act, 2023 Compliance
        </h2>
        <p style={{ marginTop: '10px' }}>
          All electronic patient records and personal health data collected through this website are processed in accordance with India&apos;s Digital Personal Data Protection (DPDP) Act, 2023. Appointment enquiry data is retained only for as long as necessary to coordinate your consultation or meet applicable clinical/statutory record-keeping obligations, and is never used for targeted advertising.
        </p>
        <p style={{ marginTop: '10px' }}>
          You may withdraw consent or request access, correction, or deletion of your inquiry data at any time by contacting our Grievance &amp; Data Desk at <a href="mailto:contact@drharshilshah.com" style={{ color: '#146c72', fontWeight: 600 }}>contact@drharshilshah.com</a> or <a href="tel:+919316753985" style={{ color: '#146c72', fontWeight: 600 }}>+91 93167 53985</a>.
        </p>
      </section>

      <section style={{ marginBottom: '28px', lineHeight: 1.7 }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 600, color: '#146c72', marginBottom: '10px' }}>
          5. Contact Our Clinic Desk & Data Controller
        </h2>
        <p>
          If you have questions regarding your data or wish to update your records, please contact our clinic desk:
        </p>
        <p style={{ marginTop: '8px' }}>
          <strong>Practitioner:</strong> Dr. Harshil Shah, M.S. (Orth.) · Reg. No. G-36119 (Gujarat Medical Council)<br />
          <strong>Address:</strong> Curis Hospitals, Sindhubhavan Road, Bodakdev, Ahmedabad, Gujarat 380054<br />
          <strong>Phone:</strong> <a href="tel:+919316753985" style={{ color: '#146c72' }}>+91 93167 53985</a><br />
          <strong>Email:</strong> <a href="mailto:drharshilshah25@gmail.com" style={{ color: '#146c72' }}>drharshilshah25@gmail.com</a>
        </p>
      </section>

      <div style={{ marginTop: '40px', borderTop: '1px solid #e2e8f0', paddingTop: '20px' }}>
        <Link to="/" style={{ color: '#146c72', fontWeight: 600, textDecoration: 'none' }}>
          &larr; Back to Homepage
        </Link>
      </div>
    </div>
  );
}

