import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { faqData } from '../data/faqData';



const conditionsData = [
  {
    id: 'knee',
    link: '/knee-replacement',
    image: '/galleri/brochure/knee-replacement-guide.webp',
    title: 'Knee Conditions',
    desc: 'Osteoarthritis, ACL & multi-ligament injuries, meniscus tears, cartilage defects, and malalignment.',
  },
  {
    id: 'hip',
    link: '/hip-replacement',
    image: '/galleri/brochure/hip-conditions-ground.webp',
    title: 'Hip Conditions',
    desc: 'Osteoarthritis, avascular necrosis (AVN), femoroacetabular impingement (FAI), and joint preservation.',
  },
  {
    id: 'shoulder',
    link: '/shoulder/arthroscopy',
    image: '/galleri/brochure/shoulder-arthroscopy-guide.webp',
    title: 'Shoulder Conditions',
    desc: 'Rotator cuff tears, recurrent instability, frozen shoulder, cuff-tear arthropathy, and arthritis.',
  },
];

const locationsData = [
  {
    id: 'curis',
    logo: '/curis-hospital-logo.webp',
    logoClass: 'mock-loc-logo-img curis',
    title: 'Curis Hospitals',
    address: 'Sindhubhavan Road, Bodakdev, Ahmedabad',
    desc: 'Regular consultations, joint examinations, imaging reviews, and follow-ups.',
  },
  {
    id: 'sterling',
    logo: '/sterling-hospital-logo.webp',
    logoClass: 'mock-loc-logo-img sterling',
    title: 'Sterling Hospitals',
    address: 'Sterling Hospital Road, Memnagar, Ahmedabad',
    desc: 'Focused consultations, pre-surgery evaluations, and second opinions.',
  },
  {
    id: 'lilavati',
    logo: '/lilavati-hospital-logo.webp',
    logoClass: 'mock-loc-logo-img lilavati',
    title: 'Kakadiya & Lilavati Hospitals',
    address: 'Bapunagar / East Ahmedabad Clinic',
    desc: 'Specialty consultations for shoulder, sports injuries, and arthroscopy.',
  },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [currentConditionIndex, setCurrentConditionIndex] = useState(0);
  const [currentLocationIndex, setCurrentLocationIndex] = useState(0);
  const [expandedLocation, setExpandedLocation] = useState(null);

  const prevCondition = () => {
    setCurrentConditionIndex((prev) => (prev === 0 ? conditionsData.length - 1 : prev - 1));
  };

  const nextCondition = () => {
    setCurrentConditionIndex((prev) => (prev === conditionsData.length - 1 ? 0 : prev + 1));
  };

  const prevLocation = () => {
    setCurrentLocationIndex((prev) => (prev === 0 ? locationsData.length - 1 : prev - 1));
  };

  const nextLocation = () => {
    setCurrentLocationIndex((prev) => (prev === locationsData.length - 1 ? 0 : prev + 1));
  };

  const toggleLocation = (idx) => {
    setExpandedLocation((prev) => (prev === idx ? null : idx));
  };

  const toggleFaq = (idx) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  // Top featured FAQs directly from faqData (same as FaqPage)
  const homeFaqs = useMemo(() => {
    const featured = faqData.filter((item) => item.featured);
    return featured.length >= 4 ? featured.slice(0, 6) : faqData.slice(0, 6);
  }, []);

  return (
    <div className="mock-home">
      <SEO
        title="Orthopaedic Surgeon in Ahmedabad | Dr. Harshil Shah"
        description="Fellowship-trained in joint replacement and arthroscopy (HSS New York, MGH Boston). Knee, hip and shoulder care in Ahmedabad."
        keywords="Dr Harshil Shah, orthopaedic surgeon in Ahmedabad, orthopaedic doctor near me, orthopedic surgeon near me, knee specialist near me, orthopaedic surgeon in Bodakdev, orthopaedic doctor Sindhubhavan Road, joint replacement surgeon SG Highway, orthopaedic doctor near Thaltej, orthopaedic doctor near Vastrapur, orthopaedic doctor near Satellite, orthopaedic doctor near Prahlad Nagar, orthopaedic doctor near Memnagar, orthopaedic doctor near Bopal, joint replacement surgeon Ahmedabad, knee replacement Ahmedabad, hip replacement Ahmedabad, shoulder arthroscopy Ahmedabad, AVN joint preservation, robotic knee replacement Ahmedabad, ACL reconstruction Ahmedabad"
        ogImage="https://www.drharshilshah.com/galleri/homepage-herosection.webp"
        canonicalUrl="/"
        schema={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              '@id': 'https://www.drharshilshah.com/#website',
              name: 'Dr. Harshil Shah Orthopaedic Care',
              url: 'https://www.drharshilshah.com/',
              description: 'Specialist orthopaedic care for knee, hip, and shoulder conditions in Ahmedabad, Gujarat.',
              publisher: { '@id': 'https://www.drharshilshah.com/#physician' }
            },
            {
              '@type': 'Person',
              '@id': 'https://www.drharshilshah.com/#physician',
              name: 'Dr. Harshil Shah',
              honorificPrefix: 'Dr.',
              jobTitle: 'Orthopaedic Surgeon',
              url: 'https://www.drharshilshah.com/',
              image: 'https://www.drharshilshah.com/doctor-hero-office.webp',
              alumniOf: [
                { '@type': 'CollegeOrUniversity', name: 'NHL Municipal Medical College, Ahmedabad' },
                { '@type': 'Hospital', name: 'Hospital for Special Surgery (HSS), New York, USA' },
                { '@type': 'Hospital', name: 'Massachusetts General Hospital (MGH), Boston, USA' }
              ],
              sameAs: [
                'https://www.instagram.com/drharshilshah_/',
                'https://www.linkedin.com/in/harshil-shah-45b730321/',
                'https://www.youtube.com/@drharshilshahh'
              ],
              worksFor: { '@id': 'https://www.drharshilshah.com/#practice' }
            },
            {
              '@type': ['Physician', 'MedicalClinic'],
              '@id': 'https://www.drharshilshah.com/#practice',
              name: 'Dr. Harshil Shah',
              alternateName: 'Dr. Harshil Shah - Orthopaedic Surgeon',
              description: 'Dr. Harshil Shah, MS (Ortho), FIAS, FIJR, is an orthopaedic surgeon in Ahmedabad for knee, hip and shoulder care. He trained in robotic and revision joint replacement at HSS New York, complex shoulder reconstruction at MGH Boston, and arthroplasty, arthroscopy and sports medicine at P.D. Hinduja Hospital, Mumbai. He treats arthritis, ligament and meniscus injuries, AVN of the hip, rotator cuff tears, shoulder dislocation and frozen shoulder. Care starts with a clear diagnosis and non-surgical options; surgery is advised when it is needed. Consultations at Curis Hospitals, Bodakdev, and other hospitals in Ahmedabad. Reg. No. G-36119 (Gujarat Medical Council).',
              url: 'https://www.drharshilshah.com/',
              image: 'https://www.drharshilshah.com/doctor-hero-office.webp',
              medicalSpecialty: 'https://schema.org/Musculoskeletal',
              telephone: '+91-93167-53985',
              email: 'contact@drharshilshah.com',
              hasMap: 'https://maps.app.goo.gl/v94sN3JMwJMwKZYi6?g_st=iw',
              sameAs: [
                'https://g.page/r/CVslZq6B3UzgEBM/review',
                'https://maps.app.goo.gl/v94sN3JMwJMwKZYi6?g_st=iw',
                'https://www.instagram.com/drharshilshah_/',
                'https://www.linkedin.com/in/harshil-shah-45b730321/',
                'https://www.youtube.com/@drharshilshahh'
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+91-93167-53985',
                contactType: 'appointments',
                areaServed: 'IN',
                availableLanguage: ['English', 'Hindi', 'Gujarati'],
                url: 'https://wa.me/919316753985'
              },
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Curis Hospitals, Sindhubhavan Road, Bodakdev',
                addressLocality: 'Ahmedabad',
                addressRegion: 'Gujarat',
                postalCode: '380054',
                addressCountry: 'IN'
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: '23.0450',
                longitude: '72.5074'
              },
              areaServed: [
                {
                  '@type': 'City',
                  name: 'Ahmedabad',
                  containedInPlace: {
                    '@type': 'State',
                    name: 'Gujarat',
                    containedInPlace: {
                      '@type': 'Country',
                      name: 'India'
                    }
                  }
                },
                { '@type': 'Place', name: 'Bodakdev, Ahmedabad' },
                { '@type': 'Place', name: 'Sindhubhavan Road, Ahmedabad' },
                { '@type': 'Place', name: 'Thaltej, Ahmedabad' },
                { '@type': 'Place', name: 'Vastrapur, Ahmedabad' },
                { '@type': 'Place', name: 'Satellite, Ahmedabad' },
                { '@type': 'Place', name: 'Prahlad Nagar, Ahmedabad' },
                { '@type': 'Place', name: 'Memnagar, Ahmedabad' },
                { '@type': 'Place', name: 'SG Highway, Ahmedabad' },
                { '@type': 'Place', name: 'Bopal, Ahmedabad' },
                { '@type': 'Place', name: 'Bapunagar, Ahmedabad' }
              ],
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                  opens: '10:00',
                  closes: '13:00'
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                  opens: '17:00',
                  closes: '19:00'
                }
              ],
              employee: { '@id': 'https://www.drharshilshah.com/#physician' }
            }
          ]
        }}
      />

      {/* Hero Banner with Live-HTML Overlay */}
      <section className="home-hero-image-banner hero-overlay-section" aria-label="Hero Banner">
        <picture style={{ display: 'block', width: '100%' }}>
          <source media="(max-width: 768px)" srcSet="/galleri/home-phone-version-banner.webp" width="742" height="1024" />
          <img
            src="/galleri/homepage-herosection.webp"
            alt="Dr. Harshil Shah - Hip, Knee &amp; Shoulder Surgeon"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            loading="eager"
            fetchpriority="high"
            decoding="async"
            width="2172"
            height="724"
          />
        </picture>
        <div className="hero-overlay-panel">
          <div className="hero-overlay-inner">
            <p className="hero-overlay-eyebrow">
              Dr. Harshil Shah, MS (Ortho) · HSS New York &amp; MGH Boston · Reg. G-36119
            </p>
            <h1 className="hero-overlay-h1">
              Orthopaedic Surgeon in Ahmedabad for Knee, Hip &amp; Shoulder Care
            </h1>
            <p className="hero-overlay-sub">
              Evidence-based joint replacement, keyhole arthroscopy, and joint preservation at Curis Hospitals, Bodakdev.
            </p>
            <div className="hero-overlay-actions">
              <Link to="/appointment" className="hero-overlay-btn-primary">
                Book Consultation
              </Link>
              <a
                href="https://wa.me/919316753985"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-overlay-btn-secondary"
              >
                WhatsApp Clinic
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Highlights Stats Strip */}
      <section aria-label="Clinical Experience Highlights" style={{ padding: '24px 0 8px' }}>
        <div className="mock-shell">
          <div className="v2-stats-card">
            <div className="v2-stat-box">
              <div className="v2-stat-info">
                <strong>15+</strong>
                <span className="v2-stat-title">Years of Experience</span>
                <span className="v2-stat-sub">In advanced orthopaedic care</span>
              </div>
            </div>

            <div className="v2-stat-divider" />

            <div className="v2-stat-box">
              <div className="v2-stat-info">
                <strong>5000+</strong>
                <span className="v2-stat-title">Patients Consulted</span>
                <span className="v2-stat-sub">Across knee, hip &amp; shoulder care</span>
              </div>
            </div>

            <div className="v2-stat-divider" />

            <div className="v2-stat-box">
              <div className="v2-stat-info">
                <strong>1000+</strong>
                <span className="v2-stat-title">Successful Surgeries</span>
                <span className="v2-stat-sub">Joint replacement &amp; arthroscopy</span>
              </div>
            </div>

            <div className="v2-stat-divider" />

            <div className="v2-stat-box">
              <div className="v2-stat-info">
                <strong>HSS &amp; MGH</strong>
                <span className="v2-stat-title">Fellowship Trained</span>
                <span className="v2-stat-sub">New York &amp; Boston, USA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. CONDITIONS & CARE - CONDITIONS I TREAT (WITH EXACT MATCHING LOGOS)
          ========================================================================= */}
      <section className="mock-treatments-section" id="conditions" aria-label="Conditions I Treat">
        <div className="mock-shell">
          <div className="mock-section-header" style={{ alignItems: 'flex-start', textAlign: 'left' }}>
            <div className="mock-section-header-left" style={{ textAlign: 'left', alignItems: 'flex-start', marginLeft: 0 }}>
              <h2 className="mock-title" style={{ textAlign: 'left', marginLeft: 0 }}>Conditions Treated</h2>
              <p style={{ color: '#526e75', fontSize: '0.95rem', marginTop: '6px', maxWidth: '750px', lineHeight: 1.6, textAlign: 'left', marginLeft: 0 }}>
                Assessment begins with accurate clinical diagnosis, not the procedure. Most joint problems are first managed with medication, structured physiotherapy, and activity modifications; surgery is advised when these no longer control symptoms or when the injury will not heal without it.
              </p>
            </div>
          </div>

          <div className="mock-conditions-grid">
            {conditionsData.map((cond) => (
              <Link key={cond.id} to={cond.link} className="mock-condition-card">
                <div className="mock-condition-img-wrap">
                  <img
                    src={cond.image}
                    alt={cond.title}
                    className="mock-condition-img"
                    loading={cond.id === 'knee' ? 'eager' : 'lazy'}
                    width="400"
                    height="250"
                  />
                </div>
                <div className="mock-condition-content">
                  <strong className="mock-condition-title">{cond.title}</strong>
                  <p className="mock-condition-desc">{cond.desc}</p>
                  <span className="mock-condition-arrow">Read More &rarr;</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile 1-by-1 Condition Slider */}
          <div className="mock-conditions-mobile-slider">
            <div className="mock-condition-slider-card-wrap" key={`cond-${currentConditionIndex}`}>
              <Link to={conditionsData[currentConditionIndex].link} className="mock-condition-card mock-condition-card-active">
                <div className="mock-condition-img-wrap">
                  <img
                    src={conditionsData[currentConditionIndex].image}
                    alt={conditionsData[currentConditionIndex].title}
                    className="mock-condition-img"
                    loading={currentConditionIndex === 0 ? 'eager' : 'lazy'}
                    fetchPriority={currentConditionIndex === 0 ? 'high' : 'auto'}
                    decoding="async"
                    width="400"
                    height="250"
                  />
                </div>
                <div className="mock-condition-content">
                  <strong className="mock-condition-title">
                    {conditionsData[currentConditionIndex].title}
                  </strong>
                  <p className="mock-condition-desc">
                    {conditionsData[currentConditionIndex].desc}
                  </p>
                  <span className="mock-condition-arrow">Read More &rarr;</span>
                </div>
              </Link>
            </div>

            {/* Slider Controls */}
            <div className="mock-reviews-slider-controls">
              <button
                type="button"
                className="mock-slider-btn prev"
                onClick={prevCondition}
                aria-label="Previous Condition"
              >
                &#8592;
              </button>
              <div className="mock-slider-indicator">
                <span>{currentConditionIndex + 1}</span> / <span>{conditionsData.length}</span>
              </div>
              <button
                type="button"
                className="mock-slider-btn next"
                onClick={nextCondition}
                aria-label="Next Condition"
              >
                &#8594;
              </button>
            </div>

            <div className="mock-slider-dots">
              {conditionsData.map((_, dotIdx) => (
                <button
                  key={`cond-dot-${dotIdx}`}
                  type="button"
                  className={`mock-slider-dot ${dotIdx === currentConditionIndex ? 'active' : ''}`}
                  onClick={() => setCurrentConditionIndex(dotIdx)}
                  aria-label={`Go to condition ${dotIdx + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="mock-section-bottom-action">
            <Link to="/treatments" className="mock-btn-outline">
              <span>Explore All Treatments &rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          DAY CARE JOINT CARE & REPLACEMENT (FAST-TRACK PATHWAY - LEFT ALIGNED)
          ========================================================================= */}
      <section className="daycare-left-section" id="day-care" aria-label="Day Care Joint Care & Replacement">
        <div className="mock-shell">
          <div className="daycare-left-wrapper">
            {/* Left-Aligned Heading & Subtitle */}
            <div className="daycare-header-block">
              <h2 className="daycare-left-title">Day Care Replacement</h2>
              <p className="daycare-left-sub">
                A fast-track approach to joint replacement and arthroscopic procedures (knee, hip, shoulder &amp; sports) designed to support early mobilisation, effective pain management and a planned recovery pathway for suitable patients.
              </p>
            </div>

            {/* 3 Columns with Vertical Dividers */}
            <div className="daycare-left-columns-row">
              <div className="daycare-left-col">
                <h3 className="daycare-left-col-heading">Early mobilisation</h3>
                <p className="daycare-left-col-text">Start movement with clinical guidance.</p>
              </div>

              <div className="daycare-left-vert-line" />

              <div className="daycare-left-col">
                <h3 className="daycare-left-col-heading">Personalised pain management</h3>
                <p className="daycare-left-col-text">Get an individual care and recovery plan.</p>
              </div>

              <div className="daycare-left-vert-line" />

              <div className="daycare-left-col">
                <h3 className="daycare-left-col-heading">Careful patient assessment</h3>
                <p className="daycare-left-col-text">Suitability is determined from medical history, examination and investigations.</p>
              </div>
            </div>

            {/* Process Timeline Bar: 01 — 02 — 03 */}
            <div className="daycare-left-timeline-bar">
              <div className="daycare-left-timeline-item">
                <span className="daycare-left-num">01</span>
                <span className="daycare-left-item-label">Pre-operative assessment</span>
              </div>

              <div className="daycare-left-timeline-track" />

              <div className="daycare-left-timeline-item">
                <span className="daycare-left-num">02</span>
                <span className="daycare-left-item-label">Joint procedure &amp; care</span>
              </div>

              <div className="daycare-left-timeline-track" />

              <div className="daycare-left-timeline-item">
                <span className="daycare-left-num">03</span>
                <span className="daycare-left-item-label">Recovery &amp; follow-up</span>
              </div>
            </div>

            {/* Left-Aligned Action Button */}
            <div className="daycare-left-action">
              <Link to="/appointment" className="mock-btn-primary daycare-left-btn">
                <span>Book a Consultation</span>
                <span className="mock-btn-primary-arrow">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. HOW I APPROACH YOUR TREATMENT (MY APPROACH)
          ========================================================================= */}
      <section className="mock-approach-section" id="approach" aria-label="My Treatment Approach">
        <div className="mock-shell">
          <div className="mock-approach-grid">
            {/* Left: OT Surgery Image with Play Button */}
            <div className="mock-approach-visual">
              <img
                src="/galleri/clinical/dr-harshil-shah-arthroscopy-theatre.webp"
                srcSet="/responsive/dr-harshil-shah-arthroscopy-theatre-400w.webp 400w, /responsive/dr-harshil-shah-arthroscopy-theatre-800w.webp 800w"
                sizes="(max-width: 768px) 100vw, 600px"
                alt="Dr. Harshil Shah performing surgery in theatre"
                className="mock-approach-img"
                width="600"
                height="450"
                loading="lazy"
              />
              <Link to="/surgical-videos" className="mock-play-btn-overlay" title="Watch Surgical Videos">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
              </Link>
            </div>

            {/* Right Content */}
            <div className="mock-approach-right" style={{ textAlign: 'left', alignItems: 'flex-start' }}>
              
              <h2 className="mock-title" style={{ textAlign: 'left', marginLeft: 0 }}>Clinical Approach</h2>
              <p style={{ textAlign: 'left', marginLeft: 0, marginRight: 'auto' }}>
                Orthopaedic decision-making centres on establishing an accurate clinical diagnosis, exhaustively exploring non-surgical therapies, and recommending surgery only when it demonstrably restores function and adds long-term value.
              </p>

              <ul className="mock-checklist">
                <li className="mock-checklist-item">
                  <span className="mock-check-icon">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span><strong>Diagnosis first:</strong> Comprehensive clinical examination and imaging review (X-ray/MRI) so investigations are repeated only when they change the management plan.</span>
                </li>

                <li className="mock-checklist-item">
                  <span className="mock-check-icon">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span><strong>Conservative care before surgery:</strong> Lifestyle modification, targeted physiotherapy, and joint injections are trialled first whenever clinically sound.</span>
                </li>

                <li className="mock-checklist-item">
                  <span className="mock-check-icon">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span><strong>Surgery when it adds value:</strong> Rationale, alternatives, potential risks, and expected rehabilitation milestones are explained transparently before obtaining informed consent.</span>
                </li>

                <li className="mock-checklist-item">
                  <span className="mock-check-icon">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span><strong>Recovery planned in advance:</strong> Pre-operative patient education, modern pain management, and early mobilisation under Enhanced Recovery (ERAS) protocols.</span>
                </li>
              </ul>

            </div>
          </div>
        </div>
      </section>


      {/* =========================================================================
          11. PATIENT EDUCATION LIBRARY (SPLIT EDITORIAL LAYOUT)
          ========================================================================= */}
      <section className="mock-brochures-section" id="brochures" aria-label="Patient Education Library">
        <div className="mock-shell">
          <div className="mock-brochures-split-layout">
            {/* Left Column (about 35%): Left-aligned heading, 2 lines of copy, note */}
            <div className="mock-brochures-left-col">
              <h2 className="mock-brochures-title">
                Patient Education Library
              </h2>
              <p className="mock-brochures-lead">
                Clinical guides explaining knee, hip, and shoulder joint conditions, surgical and non-surgical choices, preparation, and rehabilitation stages.
              </p>
 
            </div>

            {/* Right Column (about 65%): 2x2 grid of guides with cover thumbnails */}
            <div className="mock-brochures-right-col">
              <div className="mock-brochures-split-grid">
                {/* Guide 1: Knee Replacement */}
                <div className="mock-split-guide-card">
                  <div className="mock-split-thumb-wrap">
                    <img
                      src="/galleri/brochure/knee-replacement-guide.webp"
                      srcSet="/responsive/knee-replacement-guide-400w.webp 400w, /responsive/knee-replacement-guide-800w.webp 800w"
                      sizes="(max-width: 768px) 45vw, 220px"
                      alt="Understanding Knee Replacement Guide Cover"
                      className="mock-split-thumb-img"
                      width="220"
                      height="290"
                      loading="lazy"
                    />
                  </div>
                  <div className="mock-split-guide-info">
                    <span className="mock-split-badge">Knee Care</span>
                    <h3 className="mock-split-card-title">Understanding Knee Replacement</h3>
                    <p className="mock-split-card-desc">Joint care, recovery steps, and what to expect after surgery.</p>
                    <a
                      href="/galleri/brochure/01_Understanding_Knee_Replacement_Guide_Dr_Harshil_Shah.pdf"
                      download="Understanding_Knee_Replacement_Guide.pdf"
                      className="mock-split-dl-link"
                      title="Download Knee Replacement Guide"
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>

                {/* Guide 2: Hip Replacement */}
                <div className="mock-split-guide-card">
                  <div className="mock-split-thumb-wrap">
                    <img
                      src="/galleri/brochure/hip-conditions-ground.webp"
                      srcSet="/responsive/hip-conditions-ground-400w.webp 400w, /responsive/hip-conditions-ground-800w.webp 800w"
                      sizes="(max-width: 768px) 45vw, 220px"
                      alt="Understanding Hip Replacement Guide Cover"
                      className="mock-split-thumb-img"
                      width="220"
                      height="290"
                      loading="lazy"
                    />
                  </div>
                  <div className="mock-split-guide-info">
                    <span className="mock-split-badge">Hip Care</span>
                    <h3 className="mock-split-card-title">Understanding Hip Replacement</h3>
                    <p className="mock-split-card-desc">Simple guidance on treatment, recovery planning, and daily movement.</p>
                    <a
                      href="/galleri/brochure/02_Understanding_Hip_Replacement_Guide_Dr_Harshil_Shah.pdf"
                      download="Understanding_Hip_Replacement_Guide.pdf"
                      className="mock-split-dl-link"
                      title="Download Hip Replacement Guide"
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>

                {/* Guide 3: Sports Injuries & Arthroscopy */}
                <div className="mock-split-guide-card">
                  <div className="mock-split-thumb-wrap">
                    <img
                      src="/galleri/brochure/knee-sports-injury-guide.webp"
                      srcSet="/responsive/knee-sports-injury-guide-400w.webp 400w, /responsive/knee-sports-injury-guide-800w.webp 800w"
                      sizes="(max-width: 768px) 45vw, 220px"
                      alt="Sports Injuries & Arthroscopy Guide Cover"
                      className="mock-split-thumb-img"
                      width="220"
                      height="290"
                      loading="lazy"
                    />
                  </div>
                  <div className="mock-split-guide-info">
                    <span className="mock-split-badge">Sports Medicine</span>
                    <h3 className="mock-split-card-title">Sports Injuries &amp; Arthroscopy</h3>
                    <p className="mock-split-card-desc">Understanding keyhole treatment, rehab progress, and return to activity.</p>
                    <a
                      href="/galleri/brochure/03_Understanding_Sports_Injuries_Arthroscopy_Guide_Dr_Harshil_Shah.pdf"
                      download="Understanding_Sports_Injuries_Arthroscopy_Guide.pdf"
                      className="mock-split-dl-link"
                      title="Download Sports Injuries Guide"
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>

                {/* Guide 4: Shoulder Care & Arthroscopy */}
                <div className="mock-split-guide-card">
                  <div className="mock-split-thumb-wrap">
                    <img
                      src="/galleri/brochure/shoulder-arthroscopy-guide.webp"
                      srcSet="/responsive/shoulder-arthroscopy-guide-400w.webp 400w, /responsive/shoulder-arthroscopy-guide-800w.webp 800w"
                      sizes="(max-width: 768px) 45vw, 220px"
                      alt="Shoulder Care & Arthroscopy Guide Cover"
                      className="mock-split-thumb-img"
                      width="220"
                      height="290"
                      loading="lazy"
                    />
                  </div>
                  <div className="mock-split-guide-info">
                    <span className="mock-split-badge">Shoulder Care</span>
                    <h3 className="mock-split-card-title">Shoulder Care &amp; Arthroscopy</h3>
                    <p className="mock-split-card-desc">Practical information on pain relief, mobility, and shoulder recovery.</p>
                    <a
                      href="/galleri/brochure/04_Understanding_Shoulder_Arthroscopy_Guide_Dr_Harshil_Shah.pdf"
                      download="Understanding_Shoulder_Arthroscopy_Guide.pdf"
                      className="mock-split-dl-link"
                      title="Download Shoulder Care Guide"
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* =========================================================================
          12. WHERE YOU CAN VISIT ME (OPD CLINICS & TIMINGS)
          ========================================================================= */}
      <section className="mock-locations-section" id="locations" aria-label="Where You Can Visit Me">
        <div className="mock-shell">
          <div className="mock-section-header" style={{ alignItems: 'flex-start', textAlign: 'left' }}>
            <div className="mock-section-header-left" style={{ textAlign: 'left', alignItems: 'flex-start', marginLeft: 0 }}>
              <h2 className="mock-title" style={{ textAlign: 'left', marginLeft: 0 }}>Consultation Locations</h2>
              <p className="mock-subtitle" style={{ textAlign: 'left', marginLeft: 0 }}>
                In-person clinical consultations, physical examinations, and comprehensive imaging reviews available across hospital locations in Ahmedabad.
              </p>
            </div>

          </div>

          <div className="mock-locations-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {/* Card 1: Curis Hospitals (Main OPD Clinic) */}
            <div
              className={`mock-location-card ${expandedLocation === 0 ? 'is-expanded' : ''}`}
              onClick={() => toggleLocation(0)}
              role="button"
              tabIndex="0"
            >
              <div className="mock-loc-top-row">
                <div className="mock-loc-logo-wrap">
                  <img
                    src="/curis-hospital-logo.webp"
                    alt="Curis Hospitals Logo"
                    className="mock-loc-logo-img curis"
                    loading="lazy"
                    width="140"
                    height="45"
                  />
                </div>
                <div className="mock-loc-mobile-toggle" aria-label="Toggle details">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points={expandedLocation === 0 ? "18 15 12 9 6 15" : "6 9 12 15 18 9"} />
                  </svg>
                </div>
              </div>
              <div className="mock-loc-text">
                <strong className="mock-loc-title">Curis Hospitals</strong>
                <div className="mock-loc-details">
                  <span>Sindhubhavan Road, Bodakdev, Ahmedabad</span>
                  <span style={{ display: 'block', fontSize: '0.82rem', color: '#526e75', marginTop: '6px', lineHeight: 1.45 }}>
                    Regular consultations, joint examinations, imaging reviews, and follow-ups.
                  </span>
                </div>
              </div>
            </div>

            {/* Card 2: Sterling Hospitals (Visiting OPD Clinic) */}
            <div
              className={`mock-location-card ${expandedLocation === 1 ? 'is-expanded' : ''}`}
              onClick={() => toggleLocation(1)}
              role="button"
              tabIndex="0"
            >
              <div className="mock-loc-top-row">
                <div className="mock-loc-logo-wrap">
                  <img
                    src="/sterling-hospital-logo.webp"
                    alt="Sterling Hospitals Logo"
                    className="mock-loc-logo-img sterling"
                    loading="lazy"
                    width="140"
                    height="45"
                  />
                </div>
                <div className="mock-loc-mobile-toggle" aria-label="Toggle details">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points={expandedLocation === 1 ? "18 15 12 9 6 15" : "6 9 12 15 18 9"} />
                  </svg>
                </div>
              </div>
              <div className="mock-loc-text">
                <strong className="mock-loc-title">Sterling Hospitals</strong>
                <div className="mock-loc-details">
                  <span>Sterling Hospital Road, Memnagar, Ahmedabad</span>
                  <span style={{ display: 'block', fontSize: '0.82rem', color: '#526e75', marginTop: '8px', lineHeight: 1.45 }}>
                    Focused consultations, pre-surgery evaluations, and second opinions.
                  </span>
                </div>
              </div>
            </div>

            {/* Card 3: Kakadiya & Lilavati Hospitals (Specialty Clinic) */}
            <div
              className={`mock-location-card ${expandedLocation === 2 ? 'is-expanded' : ''}`}
              onClick={() => toggleLocation(2)}
              role="button"
              tabIndex="0"
            >
              <div className="mock-loc-top-row">
                <div className="mock-loc-logo-wrap">
                  <img
                    src="/lilavati-hospital-logo.webp"
                    alt="Lilavati Hospital Logo"
                    className="mock-loc-logo-img lilavati"
                    loading="lazy"
                    width="140"
                    height="45"
                  />
                </div>
                <div className="mock-loc-mobile-toggle" aria-label="Toggle details">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points={expandedLocation === 2 ? "18 15 12 9 6 15" : "6 9 12 15 18 9"} />
                  </svg>
                </div>
              </div>
              <div className="mock-loc-text">
                <strong className="mock-loc-title">Kakadiya &amp; Lilavati Hospitals</strong>
                <div className="mock-loc-details">
                  <span>Ahmedabad, Gujarat</span>
                  <span style={{ display: 'block', fontSize: '0.82rem', color: '#526e75', marginTop: '8px', lineHeight: 1.45 }}>
                    Specialty consultations for shoulder, sports injuries, and arthroscopy.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile 1-by-1 Location Slider */}
          <div className="mock-locations-mobile-slider">
            <div className="mock-location-slider-card-wrap" key={`loc-${currentLocationIndex}`}>
              <div className="mock-location-card mock-location-card-active is-expanded">
                <div className="mock-loc-top-row">
                  <div className="mock-loc-logo-wrap">
                    <img
                      src={locationsData[currentLocationIndex].logo}
                      alt={`${locationsData[currentLocationIndex].title} Logo`}
                      className={locationsData[currentLocationIndex].logoClass}
                      loading="lazy"
                      width="140"
                      height="45"
                    />
                  </div>
                </div>
                <div className="mock-loc-text">
                  <strong className="mock-loc-title">{locationsData[currentLocationIndex].title}</strong>
                  <div className="mock-loc-details" style={{ display: 'block', maxHeight: 'none', opacity: 1, marginTop: '8px' }}>
                    <span style={{ fontWeight: 600, color: '#0f2b30' }}>{locationsData[currentLocationIndex].address}</span>
                    <span style={{ display: 'block', fontSize: '0.82rem', color: '#526e75', marginTop: '6px', lineHeight: 1.45 }}>
                      {locationsData[currentLocationIndex].desc}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="mock-reviews-slider-controls">
              <button
                type="button"
                className="mock-slider-btn prev"
                onClick={prevLocation}
                aria-label="Previous Location"
              >
                &#8592;
              </button>
              <div className="mock-slider-indicator">
                <span>{currentLocationIndex + 1}</span> / <span>{locationsData.length}</span>
              </div>
              <button
                type="button"
                className="mock-slider-btn next"
                onClick={nextLocation}
                aria-label="Next Location"
              >
                &#8594;
              </button>
            </div>

            <div className="mock-slider-dots">
              {locationsData.map((_, dotIdx) => (
                <button
                  key={`loc-dot-${dotIdx}`}
                  type="button"
                  className={`mock-slider-dot ${dotIdx === currentLocationIndex ? 'active' : ''}`}
                  onClick={() => setCurrentLocationIndex(dotIdx)}
                  aria-label={`Go to location ${dotIdx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Mobile CTA: Appears directly below the 3 cards on phone screens */}
          <div className="mock-locations-mobile-cta">
            <Link to="/appointment" className="mock-btn-outline">
              <span>Book an Appointment &rarr;</span>
            </Link>
          </div>
        </div>
      </section>


      {/* =========================================================================
          13. FREQUENTLY ASKED QUESTIONS (FAQS - Directly from faqData)
          ========================================================================= */}
      <section className="mock-faqs-section" id="faqs" aria-label="Frequently Asked Questions">
        <div className="mock-shell">
          <div className="mock-section-header" style={{ alignItems: 'center', textAlign: 'center' }}>
            <div className="mock-section-header-left" style={{ textAlign: 'center', alignItems: 'center', margin: '0 auto' }}>
              <h2 className="mock-title" style={{ textAlign: 'center' }}>Frequently Asked Questions</h2>
              <p className="mock-subtitle" style={{ textAlign: 'center', margin: '0 auto' }}>
                Here are simple, clear answers to the questions my patients ask most often before consultation and treatment.
              </p>
            </div>

          </div>

          <div className="mock-faqs-list">
            {homeFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.id || idx}
                  className={`mock-faq-row ${isOpen ? 'is-open' : ''}`}
                  onClick={() => toggleFaq(idx)}
                >
                  <div className="mock-faq-header-row">
                    <div className="mock-faq-left">
                      <span className="mock-faq-icon-circle">Q</span>
                      <span className="mock-faq-question-text">{faq.question}</span>
                    </div>
                    <span className="mock-faq-plus">
                      {isOpen ? '−' : '+'}
                    </span>
                  </div>
                  {isOpen && (
                    <div className="mock-faq-body">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mock-section-bottom-action">
            <Link to="/faq" className="mock-btn-outline">
              <span>View All FAQs &rarr;</span>
            </Link>
          </div>
        </div>
      </section>



      {/* =========================================================================
          15. ONLINE CONSULTATION
          ========================================================================= */}
      <section className="mock-online-consult-section" id="online-consultation" aria-label="Online Consultation">
        <div className="mock-shell">
          <div className="mock-consult-card-unified">
            <div className="mock-consult-content-full">
              <h2 className="mock-title">Consult With Me Online</h2>
              <p className="mock-consult-lead">
                If you live outside Ahmedabad, find it difficult to travel, or want an expert second opinion on your joint condition, you can consult with me directly from home.
              </p>

              {/* Action Buttons */}
              <div className="mock-consult-footer-actions">
                <Link to="/appointment" className="mock-btn-primary">
                  <span>Book an Appointment</span>
                  <span className="mock-btn-primary-arrow">&rarr;</span>
                </Link>
                <a
                  href="https://wa.me/919316753985?text=Hello%20Dr.%20Harshil%20Shah,%20I%20would%20like%20to%20consult%20online"
                  target="_blank"
                  rel="noreferrer"
                  className="mock-btn-whatsapp"
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" style={{ flexShrink: 0 }}>
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.79 14.02c-.24.68-1.39 1.3-1.92 1.38-.5.08-1.14.11-3.66-.93-3.23-1.33-5.32-4.6-5.48-4.82-.16-.22-1.32-1.75-1.32-3.34 0-1.59.83-2.37 1.12-2.7.29-.33.64-.41.85-.41.21 0 .43 0 .61.01.2.01.47-.08.73.55.27.64.91 2.22.99 2.38.08.16.14.36.03.58-.11.22-.16.36-.33.55-.16.2-.35.44-.5.59-.16.16-.33.33-.14.66.19.33.84 1.38 1.8 2.24 1.24 1.1 2.28 1.44 2.61 1.6.33.16.52.14.72-.09.2-.23.83-.97 1.05-1.3.22-.33.44-.28.74-.16.3.11 1.93.91 2.26 1.07.33.16.55.25.63.38.08.14.08.8-.16 1.48z" />
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
