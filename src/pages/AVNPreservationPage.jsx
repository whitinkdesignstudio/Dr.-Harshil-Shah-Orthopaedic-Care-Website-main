import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import '../styles/avnPage.css';

const AVN_CLINICAL_FAQS = [
  {
    id: 'avn-faq-1',
    question: 'Can Avascular Necrosis (AVN) be treated without undergoing hip replacement?',
    answer: 'Yes. In its early stages (Ficat-Arlet Stages 1 and 2), before structural collapse of the femoral head occurs, AVN can often be managed without total hip replacement. Dr. Harshil Shah evaluates patients for an evidence-based non-surgical protocol combining repurposed Bisphosphonates and Teriparatide (typically over 1.5 to 2 years) as well as minimally invasive procedures such as core decompression with BMAC when clinically indicated, aiming to preserve the natural hip joint and delay or avoid hip replacement. Outcomes depend on disease stage, lesion size, and individual patient factors.'
  },
  {
    id: 'avn-faq-2',
    question: 'Why did my standard X-ray appear normal despite persistent hip or groin pain?',
    answer: 'In Stage 1 AVN, bone marrow edema and ischemia develop inside the bone without causing calcium changes visible on regular X-rays. As a result, standard X-rays are frequently normal. An MRI of the Pelvis with both Hips is the definitive diagnostic investigation to detect early-stage avascular necrosis months before any irreversible structural collapse takes place.'
  },
  {
    id: 'avn-faq-3',
    question: 'What is the Bisphosphonate & Teriparatide non-surgical protocol for early AVN?',
    answer: 'Building on the published medical protocol studied by Dr. Sanjay Agarwala at P. D. Hinduja Hospital, Mumbai, this non-surgical treatment uses the repurposed combination of Bisphosphonates (to slow osteoclastic bone breakdown) and Teriparatide (to support new bone formation). The treatment course typically lasts 1.5 to 2 years and is considered in early pre-collapse AVN (Stages 1 and 2) to help eligible young patients preserve their natural hip joint. Suitability and outcomes vary by stage and lesion extent.'
  },
  {
    id: 'avn-faq-7',
    question: 'Are these medicines safe, and what precautions are needed during treatment?',
    answer: 'Both Bisphosphonates and Teriparatide are well-tolerated with minimal side effects such as mild gastric upset or nausea. Rarely (around 1% of cases), jaw osteonecrosis can occur, so we recommend a routine 6-monthly dental check-up during treatment. Because there are no clinical studies confirming safety or harm during pregnancy, we advise against taking this medication if you are pregnant or planning pregnancy.'
  },
  {
    id: 'avn-faq-4',
    question: 'How does Core Decompression with BMAC work?',
    answer: 'Core decompression is a precise, 15 to 20 minute keyhole procedure performed under real-time fluoroscopic guidance. A small micro-channel is introduced into the necrotic zone of the femoral head to reduce high intra-osseous pressure and restore blood circulation. It is combined with Bone Marrow Aspirate Concentrate (BMAC) rich in autologous stem cells and growth factors harvested from the pelvis to stimulate biological bone repair.'
  },
  {
    id: 'avn-faq-5',
    question: 'Who is most commonly affected by hip AVN?',
    answer: 'AVN predominantly affects young and middle-aged adults (between 20 and 45 years). The most frequent clinical triggers include corticosteroid use (prescribed for severe respiratory infections, post-COVID-19 care, or autoimmune conditions), regular alcohol intake, and hip trauma. Early evaluation with an MRI is recommended for anyone in these categories experiencing groin discomfort.'
  },
  {
    id: 'avn-faq-6',
    question: 'When is Total Hip Replacement (THR) necessary?',
    answer: 'When AVN progresses to Stage 3 or 4—where the femoral head has already flattened or collapsed, resulting in secondary osteoarthritis, joint stiffness, and severe limp—joint preservation is no longer clinically viable. In these advanced stages, muscle-sparing, robotic-assisted total hip replacement delivers reliable, lifelong pain relief and restores natural walking.'
  }
];

export default function AVNPreservationPage() {
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (idx) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="avn-page-wrapper">
      <SEO
        title="Non-Surgical AVN Hip Treatment (Bisphosphonates & Teriparatide) | Dr. Harshil Shah"
        description="Explore stage-based non-surgical AVN hip preservation options in Ahmedabad with Dr. Harshil Shah, including Bisphosphonates, Teriparatide, and core decompression."
        canonicalUrl="/treatments/avn-joint-preservation"
        ogImage="https://www.drharshilshah.com/hip-care-card.webp"
        keywords="Non-Surgical AVN Hip Treatment, Bisphosphonates and Teriparatide for AVN, AVN Hip Treatment Ahmedabad, Avascular Necrosis Joint Preservation, Stage 2 AVN Treatment, Dr Sanjay Agarwala AVN Protocol, Dr Harshil Shah Hip Specialist Ahmedabad, Avoid Hip Replacement AVN, Steroid Induced AVN Hip"
        schema={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'MedicalWebPage',
              name: 'Non-Surgical Avascular Necrosis (AVN) of Hip Joint Preservation',
              description: 'Stage-based non-surgical and joint-preserving AVN hip management options including Bisphosphonates, Teriparatide, and core decompression.',
              url: 'https://www.drharshilshah.com/treatments/avn-joint-preservation',
              specialty: 'https://schema.org/Musculoskeletal',
              lastReviewed: '2026-12-16',
              reviewedBy: {
                '@type': 'Person',
                '@id': 'https://www.drharshilshah.com/#physician',
                name: 'Dr. Harshil Shah'
              },
              about: [
                'Avascular Necrosis of Hip',
                'Bisphosphonates Therapy',
                'Teriparatide Therapy',
                'Non-Surgical Hip Preservation'
              ]
            },
            {
              '@type': 'FAQPage',
              mainEntity: AVN_CLINICAL_FAQS.map((faq) => ({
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
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: 'https://www.drharshilshah.com/'
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Treatments',
                  item: 'https://www.drharshilshah.com/treatments'
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: 'AVN Joint Preservation',
                  item: 'https://www.drharshilshah.com/treatments/avn-joint-preservation'
                }
              ]
            }
          ]
        }}
      />

      {/* =========================================================================
          1. HERO & CLINICAL OVERVIEW (2-Column Layout with Doctor Portrait)
          ========================================================================= */}
      <section className="avn-intro-section" aria-label="AVN Joint Preservation Overview">
        <div className="mock-shell">
          <div className="avn-hero-grid">
            <div className="avn-hero-left">
              <h1 className="avn-hero-title-main">
                <span className="avn-hero-title-line">Avascular Necrosis (AVN) of the Hip:</span>{' '}
                <span>Non-Surgical Joint Preservation</span>
              </h1>

              <p className="avn-hero-lead-text">
                Repurposed medical therapy combining <strong>Bisphosphonates and Teriparatide</strong> to halt bone necrosis, preserve your natural hip joint, and <strong>avoid or delay total hip replacement</strong> at a young age.
              </p>

              {/* Key Clinical Outcomes Strip */}
              <div className="avn-stats-strip" role="list" aria-label="Key Treatment Highlights">
                <div className="avn-stat-item" role="listitem">
                  <div className="avn-stat-top">
                    <span className="avn-stat-value">Stage 1–2</span>
                    <span className="avn-stat-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </span>
                  </div>
                  <span className="avn-stat-label">Best Window for Preservation</span>
                </div>

                <div className="avn-stat-item" role="listitem">
                  <div className="avn-stat-top">
                    <span className="avn-stat-value">1.5 – 2 Yrs</span>
                    <span className="avn-stat-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                      </svg>
                    </span>
                  </div>
                  <span className="avn-stat-label">Structured Non-Surgical Course</span>
                </div>

                <div className="avn-stat-item" role="listitem">
                  <div className="avn-stat-top">
                    <span className="avn-stat-value">Joint Saved</span>
                    <span className="avn-stat-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </span>
                  </div>
                  <span className="avn-stat-label">Avoids or Delays Hip Replacement</span>
                </div>
              </div>

              {/* Fellowship Heritage Callout (Dr. Sanjay Agarwala reference) */}
              <div className="avn-heritage-card">
                <div className="avn-heritage-icon-wrap" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>
                <div className="avn-heritage-text">
                  <div className="avn-heritage-head">
                    <strong>Clinical Fellowship Heritage</strong>
                    <span className="avn-heritage-pill">P. D. Hinduja Hospital, Mumbai</span>
                  </div>
                  <p>
                    Dr. Harshil Shah completed his fellowship training in joint replacement and preservation at <strong>P. D. Hinduja Hospital, Mumbai under Dr. Sanjay Agarwala</strong>, the pioneer who established the landmark medical protocol (bisphosphonate therapy) for non-surgical joint preservation in avascular necrosis.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="avn-hero-action-buttons">
                <Link to="/appointment" className="mock-btn-primary">
                  <span>Book a Consultation</span>
                  <span className="mock-btn-primary-arrow">&rarr;</span>
                </Link>

                <a
                  href="https://wa.me/919316753985?text=Hello%20Dr.%20Harshil%20Shah,%20I%20have%20an%20MRI%20report%20for%20AVN%20hip%20and%20would%20like%20a%20joint%20preservation%20consultation."
                  target="_blank"
                  rel="noreferrer"
                  className="mock-btn-whatsapp"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style={{ flexShrink: 0 }}>
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.79 14.02c-.24.68-1.39 1.3-1.92 1.38-.5.08-1.14.11-3.66-.93-3.23-1.33-5.32-4.6-5.48-4.82-.16-.22-1.32-1.75-1.32-3.34 0-1.59.83-2.37 1.12-2.7.29-.33.64-.41.85-.41.21 0 .43 0 .61.01.2.01.47-.08.73.55.27.64.91 2.22.99 2.38.08.16.14.36.03.58-.11.22-.16.36-.33.55-.16.2-.35.44-.5.59-.16.16-.33.33-.14.66.19.33.84 1.38 1.8 2.24 1.24 1.1 2.28 1.44 2.61 1.6.33.16.52.14.72-.09.2-.23.83-.97 1.05-1.3.22-.33.44-.28.74-.16.3.11 1.93.91 2.26 1.07.33.16.55.25.63.38.08.14.08.8-.16 1.48z" />
                  </svg>
                  <span>Share MRI on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right: Doctor Portrait Card */}
            <div className="avn-hero-right">
              <div className="avn-hero-doctor-card">
                <img
                  src="/profile2.webp"
                  alt="Dr. Harshil Shah - Fellowship-Trained Joint Preservation Specialist"
                  className="avn-hero-doctor-img"
                />
                <div className="avn-hero-doctor-badge">
                  <strong>Dr. Harshil Shah</strong>
                  <span>Fellowship-Trained Joint Preservation Specialist</span>
                  <small>P. D. Hinduja Hospital, Mumbai &bull; Under Dr. Sanjay Agarwala</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          1B. BASIC PATHOLOGY & X-RAY VISUALS (AVN Hip vs Normal Hip)
          ========================================================================= */}
      <section className="avn-pathology-section" id="pathology" aria-label="Basic Pathology and X-ray Comparison">
        <div className="mock-shell">
          <div className="mock-section-header" style={{ alignItems: 'flex-start', textAlign: 'left' }}>
            <div className="mock-section-header-left" style={{ textAlign: 'left', alignItems: 'flex-start', marginLeft: 0 }}>
              <h2 className="mock-title" style={{ textAlign: 'left', marginLeft: 0 }}>
                Understanding AVN Pathology &amp; X-ray Changes
              </h2>
              <p className="mock-subtitle" style={{ textAlign: 'left', marginLeft: 0 }}>
                Avascular necrosis (osteonecrosis) occurs when blood flow to the ball of the hip joint (femoral head) is disrupted. Understanding how the bone weakens helps explain why early medical intervention is so effective.
              </p>
            </div>
          </div>

          <div className="avn-pathology-layout">
            {/* Left: Basic Pathology Steps */}
            <div className="avn-pathology-card">
              <div className="avn-pathology-header">
                <span className="avn-pathology-header-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                    <rect x="8" y="2" width="8" height="4" rx="1" />
                    <path d="M9 12h6M9 16h6" />
                  </svg>
                </span>
                <h3 className="avn-pathology-subtitle">Basic Pathology of Hip AVN</h3>
              </div>
              <ol className="avn-pathology-steps">
                <li>
                  <span className="avn-step-num-badge">1</span>
                  <div>
                    <strong>1. Microvascular Blood Supply Interruption:</strong>
                    <span> Blood vessels supplying the femoral head become blocked or compressed (often due to steroids, alcohol, or trauma), cutting off oxygen and nutrients.</span>
                  </div>
                </li>
                <li>
                  <span className="avn-step-num-badge">2</span>
                  <div>
                    <strong>2. Bone Cell Ischemia &amp; Necrosis:</strong>
                    <span> Without adequate blood flow, osteocytes (living bone cells) and bone marrow tissue begin to die in the weight-bearing dome of the hip.</span>
                  </div>
                </li>
                <li>
                  <span className="avn-step-num-badge">3</span>
                  <div>
                    <strong>3. Unbalanced Bone Resorption:</strong>
                    <span> As the body attempts to clear dead tissue, osteoclast cells break down weakened bone faster than new bone can rebuild.</span>
                  </div>
                </li>
                <li>
                  <span className="avn-step-num-badge">4</span>
                  <div>
                    <strong>4. How Medical Therapy Intervenes:</strong>
                    <span> <strong>Bisphosphonates</strong> slow down destructive bone resorption to protect the internal scaffold, while <strong>Teriparatide</strong> actively stimulates new bone formation—allowing natural healing from AVN back toward a stable, functional hip.</span>
                  </div>
                </li>
              </ol>
            </div>

            {/* Right: X-ray Visual Comparison (AVN in Hip vs Normal Hip) */}
            <div className="avn-xray-grid">
              <figure className="avn-xray-card is-avn">
                <div className="avn-xray-img-wrap">
                  <img
                    src="/images/avn/avn-hip-xray.jpg"
                    alt="Pelvic X-ray showing Avascular Necrosis (AVN) of the hip with femoral head sclerosis and cystic changes"
                    loading="lazy"
                  />
                  <span className="avn-xray-badge is-avn">AVN in Hip</span>
                </div>
                <figcaption className="avn-xray-caption">
                  <strong>Affected Hip (AVN)</strong>
                  <span>Shows patchy sclerosis, cyst-like radiolucencies, and early contour irregularity of the femoral head due to impaired blood supply.</span>
                </figcaption>
              </figure>

              <figure className="avn-xray-card is-normal">
                <div className="avn-xray-img-wrap">
                  <img
                    src="/images/avn/normal-hip-xray.jpg"
                    alt="Pelvic X-ray showing a normal healthy hip joint with a smooth spherical femoral head"
                    loading="lazy"
                  />
                  <span className="avn-xray-badge is-normal">Normal Hip</span>
                </div>
                <figcaption className="avn-xray-caption">
                  <strong>Normal Hip (Preservation Goal)</strong>
                  <span>Smooth, round femoral head with uniform bone density and well-preserved joint space—the structural goal of early non-surgical treatment.</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. UNDERSTANDING THE STAGES (Unified Theme - No AI Rainbow Colors)
          ========================================================================= */}
      <section className="avn-stages-section" id="stages" aria-label="Stages of Avascular Necrosis">
        <div className="mock-shell">
          <div className="mock-section-header" style={{ alignItems: 'flex-start', textAlign: 'left' }}>
            <div className="mock-section-header-left" style={{ textAlign: 'left', alignItems: 'flex-start', marginLeft: 0 }}>

              <h2 className="mock-title" style={{ textAlign: 'left', marginLeft: 0 }}>Clinical Progression Stages of AVN</h2>
              <p className="mock-subtitle" style={{ textAlign: 'left', marginLeft: 0 }}>
                Avascular necrosis develops when microvascular blood supply to the femoral head is interrupted. Preserving your native joint depends on making an accurate diagnosis <strong>before</strong> structural bone collapse occurs.
              </p>
            </div>
          </div>



          {/* 4-Stage Non-Card Uniform Progression List */}
          <div className="avn-stages-timeline">
            <div className="avn-stage-row">
              <div className="avn-stage-row-meta">
                <span className="avn-stage-step-num">Stage 01</span>
                <span className="avn-stage-pill-tag">Pre-Collapse</span>
              </div>
              <div className="avn-stage-row-body">
                <h3 className="avn-stage-box-title">Normal X-ray, Positive MRI</h3>
                <p className="avn-stage-box-desc">
                  Bone marrow edema and cellular ischemia are present, while the femoral head retains its completely spherical shape.
                </p>
              </div>
              <div className="avn-stage-row-status">
                Medical Protocol (Bisphosphonates + Teriparatide)
              </div>
            </div>

            <div className="avn-stage-row">
              <div className="avn-stage-row-meta">
                <span className="avn-stage-step-num">Stage 02</span>
                <span className="avn-stage-pill-tag">Pre-Collapse</span>
              </div>
              <div className="avn-stage-row-body">
                <h3 className="avn-stage-box-title">Bone Sclerosis &amp; Cysts</h3>
                <p className="avn-stage-box-desc">
                  Demarcation lines and sclerosis appear on imaging, while the articular surface of the femoral head remains intact.
                </p>
              </div>
              <div className="avn-stage-row-status">
                Joint Preservation Candidate (Medical / Core Decompression)
              </div>
            </div>

            <div className="avn-stage-row">
              <div className="avn-stage-row-meta">
                <span className="avn-stage-step-num">Stage 03</span>
                <span className="avn-stage-pill-tag">Early Collapse</span>
              </div>
              <div className="avn-stage-row-body">
                <h3 className="avn-stage-box-title">Subchondral Crescent Sign</h3>
                <p className="avn-stage-box-desc">
                  Micro-fractures under the joint cartilage lead to early flattening of the femoral head and articular step-off.
                </p>
              </div>
              <div className="avn-stage-row-status">
                Selective Case-by-Case Joint Assessment
              </div>
            </div>

            <div className="avn-stage-row">
              <div className="avn-stage-row-meta">
                <span className="avn-stage-step-num">Stage 04</span>
                <span className="avn-stage-pill-tag">Advanced</span>
              </div>
              <div className="avn-stage-row-body">
                <h3 className="avn-stage-box-title">Secondary Osteoarthritis</h3>
                <p className="avn-stage-box-desc">
                  Loss of joint sphericity, joint space narrowing, bone friction, and restricted, painful hip movement.
                </p>
              </div>
              <div className="avn-stage-row-status">
                Total Hip Replacement Recommended
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. JOINT PRESERVATION PATHWAYS (3 Columns with HomePage Checklists)
          ========================================================================= */}
      <section className="avn-pathways-section" id="pathways" aria-label="Treatment Pathways">
        <div className="mock-shell">
          <div className="mock-section-header" style={{ alignItems: 'flex-start', textAlign: 'left' }}>
            <div className="mock-section-header-left" style={{ textAlign: 'left', alignItems: 'flex-start', marginLeft: 0 }}>

              <h2 className="mock-title" style={{ textAlign: 'left', marginLeft: 0 }}>How We Preserve Your Hip Joint</h2>
              <p className="mock-subtitle" style={{ textAlign: 'left', marginLeft: 0 }}>
                Applying protocols learned directly from Dr. Sanjay Agarwala alongside modern orthopaedic techniques, treatment is structured to halt necrosis and support natural bone regeneration.
              </p>
            </div>
          </div>

          <div className="avn-pathways-grid">
            {/* Pillar 1: Medical Protocol */}
            <div className="avn-pathway-card">

              <h3 className="avn-pathway-card-title">1. Bisphosphonates &amp; Teriparatide</h3>
              <p className="avn-pathway-card-desc">
                A repurposed non-surgical protocol combining Bisphosphonates and Teriparatide over <strong>1.5 to 2 years</strong> to halt bone breakdown and stimulate healthy bone regeneration.
              </p>

              <ul className="mock-checklist" style={{ margin: 0 }}>
                <li className="mock-checklist-item">
                  <span className="mock-check-icon">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Considered in <strong>pre-collapse Stage 1–2 AVN</strong>; outcomes depend on lesion size and stage.</span>
                </li>
                <li className="mock-checklist-item">
                  <span className="mock-check-icon">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Helps young patients avoid or significantly delay hip replacement.</span>
                </li>
                <li className="mock-checklist-item">
                  <span className="mock-check-icon">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Significant pain reduction typically observed within 4 to 8 weeks.</span>
                </li>
              </ul>
            </div>

            {/* Pillar 2: Core Decompression & BMAC */}
            <div className="avn-pathway-card">

              <h3 className="avn-pathway-card-title">2. Core Decompression &amp; BMAC</h3>
              <p className="avn-pathway-card-desc">
                A 20-minute minimally invasive procedure performed through a tiny keyhole puncture to decompress bone marrow hypertension.
              </p>

              <ul className="mock-checklist" style={{ margin: 0 }}>
                <li className="mock-checklist-item">
                  <span className="mock-check-icon">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Drills a micro-channel into dead bone to restore healthy vascular inflow.</span>
                </li>
                <li className="mock-checklist-item">
                  <span className="mock-check-icon">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Injects autologous Bone Marrow Aspirate Concentrate (BMAC) cells.</span>
                </li>
                <li className="mock-checklist-item">
                  <span className="mock-check-icon">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Day-care or overnight stay with rapid initial recovery.</span>
                </li>
              </ul>
            </div>

            {/* Pillar 3: Protected Weight-Bearing */}
            <div className="avn-pathway-card">
              <h3 className="avn-pathway-card-title">3. Protected Loading &amp; Follow-up</h3>
              <p className="avn-pathway-card-desc">
                Temporary mechanical offloading allows weakened trabecular bone time to remodel safely without fracturing under weight.
              </p>

              <ul className="mock-checklist" style={{ margin: 0 }}>
                <li className="mock-checklist-item">
                  <span className="mock-check-icon">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Temporary partial weight-bearing with crutches or walker as advised.</span>
                </li>
                <li className="mock-checklist-item">
                  <span className="mock-check-icon">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Low-impact exercises (stationary cycling and pool walking).</span>
                </li>
                <li className="mock-checklist-item">
                  <span className="mock-check-icon">
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Serial follow-up MRI scans at 6 and 12 months to track bone remodeling.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3B. MEDICATION SAFETY, SIDE EFFECTS & PRECAUTIONS
          ========================================================================= */}
      <section className="avn-safety-section" id="safety" aria-label="Medication Safety and Precautions">
        <div className="mock-shell">
          <div className="mock-section-header" style={{ alignItems: 'flex-start', textAlign: 'left' }}>
            <div className="mock-section-header-left" style={{ textAlign: 'left', alignItems: 'flex-start', marginLeft: 0 }}>
              <h2 className="mock-title" style={{ textAlign: 'left', marginLeft: 0 }}>
                Medication Safety, Side Effects &amp; Precautions
              </h2>
              <p className="mock-subtitle" style={{ textAlign: 'left', marginLeft: 0 }}>
                Our non-surgical AVN medicines are well-established and safe for long-term use under orthopaedic supervision, with clear preventive guidelines.
              </p>
            </div>
          </div>

          <div className="avn-safety-grid">
            <div className="avn-safety-card">
              <h3 className="avn-safety-title">Minimal Side Effects</h3>
              <p className="avn-safety-text">
                Both Bisphosphonates and Teriparatide are completely safe for most patients, with no to minimal side effects such as mild gastric upset or occasional nausea.
              </p>
            </div>

            <div className="avn-safety-card">
              <h3 className="avn-safety-title">6-Monthly Dental Check-up</h3>
              <p className="avn-safety-text">
                Approximately 1% of cases may carry a rare risk of jaw osteonecrosis. As a proactive safeguard, we recommend a routine <strong>dental check-up every 6 months</strong> throughout your treatment.
              </p>
            </div>

            <div className="avn-safety-card">
              <h3 className="avn-safety-title">Not Advised in Pregnancy</h3>
              <p className="avn-safety-text">
                There are currently no clinical papers establishing either safety or harmful effects of these medicines during pregnancy. Therefore, we advise <strong>not taking this treatment while pregnant</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. COMPARISON MATRIX (Preservation vs Replacement)
          ========================================================================= */}
      <section className="avn-matrix-section" id="comparison" aria-label="Joint Preservation vs Replacement">
        <div className="mock-shell">
          <div className="mock-section-header" style={{ alignItems: 'flex-start', textAlign: 'left' }}>
            <div className="mock-section-header-left" style={{ textAlign: 'left', alignItems: 'flex-start', marginLeft: 0 }}>
              <h2 className="mock-title" style={{ textAlign: 'left', marginLeft: 0 }}>Joint Preservation vs. Total Hip Replacement</h2>
              <p className="mock-subtitle" style={{ textAlign: 'left', marginLeft: 0 }}>
                Understanding the clinical difference between preserving your own biological joint versus undergoing prosthetic joint replacement.
              </p>
            </div>
          </div>

          <div className="avn-table-container">
            <table className="avn-clinical-table">
              <thead>
                <tr>
                  <th style={{ width: '24%' }}>Clinical Feature</th>
                  <th style={{ width: '38%' }} className="avn-table-highlight-col">Early Joint Preservation (Stage 1 &amp; 2)</th>
                  <th style={{ width: '38%' }}>Total Hip Replacement (Stage 3 &amp; 4)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Joint Status</strong></td>
                  <td className="avn-table-highlight-col">Pre-collapse; natural femoral head retains spherical shape</td>
                  <td>Post-collapse; femoral head flattened with cartilage loss</td>
                </tr>
                <tr>
                  <td><strong>Primary Goal</strong></td>
                  <td className="avn-table-highlight-col">Save your native bone and prevent future reconstructive surgery</td>
                  <td>Eliminate severe arthritic pain and restore natural walking mobility</td>
                </tr>
                <tr>
                  <td><strong>Clinical Approach</strong></td>
                  <td className="avn-table-highlight-col">Bisphosphonates + Teriparatide (1.5–2 yrs) / Core decompression with BMAC</td>
                  <td>Muscle-sparing robotic or direct anterior total hip arthroplasty</td>
                </tr>
                <tr>
                  <td><strong>Invasiveness</strong></td>
                  <td className="avn-table-highlight-col">Non-surgical medical care OR 15-minute keyhole procedure</td>
                  <td>Definitive open reconstructive joint replacement procedure</td>
                </tr>
                <tr>
                  <td><strong>Target Patient</strong></td>
                  <td className="avn-table-highlight-col">Young and active adults (20 to 50 years) wishing to retain native joint</td>
                  <td>Patients of any age with collapsed joint and disabling stiffness</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. RISK FACTORS (Who is at Risk?)
          ========================================================================= */}
      <section className="avn-risks-section" id="risks" aria-label="Risk Factors">
        <div className="mock-shell">
          <div className="mock-section-header" style={{ alignItems: 'flex-start', textAlign: 'left' }}>
            <div className="mock-section-header-left" style={{ textAlign: 'left', alignItems: 'flex-start', marginLeft: 0 }}>
              
              <h2 className="mock-title" style={{ textAlign: 'left', marginLeft: 0 }}>Who is at Risk of Developing Hip AVN?</h2>
              <p className="mock-subtitle" style={{ textAlign: 'left', marginLeft: 0 }}>
                AVN is not an age-related wear condition. It most commonly occurs in younger adults following specific microvascular disruptions.
              </p>
            </div>
          </div>

          <div className="avn-risks-grid">
            <div className="avn-risk-card">
              <div className="avn-risk-img-box">
                <img src="/images/avn/risk-steroids.jpg" alt="Corticosteroid medication icon" loading="lazy" />
              </div>
              <div>
                <strong className="avn-risk-title">Corticosteroid Use (Post-COVID / Autoimmune)</strong>
                <p className="avn-risk-text">Steroids alter lipid metabolism and elevate marrow fat pressure, compromising femoral head micro-circulation.</p>
              </div>
            </div>

            <div className="avn-risk-card">
              <div className="avn-risk-img-box">
                <img src="/images/avn/risk-alcohol.jpg" alt="Alcohol consumption risk icon" loading="lazy" />
              </div>
              <div>
                <strong className="avn-risk-title">Alcohol Consumption</strong>
                <p className="avn-risk-text">Prolonged or heavy alcohol intake causes fat micro-emboli, leading to microvascular occlusion in hip bone.</p>
              </div>
            </div>

            <div className="avn-risk-card">
              <div className="avn-risk-img-box">
                <img src="/images/avn/risk-trauma.jpg" alt="Hip trauma and fracture icon" loading="lazy" />
              </div>
              <div>
                <strong className="avn-risk-title">Previous Hip Trauma or Dislocation</strong>
                <p className="avn-risk-text">Fractures of the femoral neck or traumatic hip dislocations can tear the delicate retinacular blood supply.</p>
              </div>
            </div>

            <div className="avn-risk-card">
              <div className="avn-risk-img-box">
                <img src="/images/avn/risk-groin-pain.svg" alt="Deep groin and hip pain icon" loading="lazy" />
              </div>
              <div>
                <strong className="avn-risk-title">Deep Groin or Buttock Pain</strong>
                <p className="avn-risk-text">Persistent pain radiating along the front thigh to the knee, often aggravated by walking, weight-bearing, or sitting.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. FAQS (Matches exact HomePage mock-faqs structure)
          ========================================================================= */}
      <section className="mock-faqs-section" id="faqs" aria-label="Frequently Asked Questions">
        <div className="mock-shell">
          <div className="mock-section-header" style={{ alignItems: 'center', textAlign: 'center', justifyContent: 'center' }}>
            <div className="mock-section-header-left" style={{ textAlign: 'center', alignItems: 'center', margin: '0 auto' }}>
              <h2 className="mock-title" style={{ textAlign: 'center' }}>Frequently Asked Questions on AVN Care</h2>
              <p className="mock-subtitle" style={{ textAlign: 'center', margin: '0 auto' }}>
                Clear, evidence-based answers to the questions patients ask most often when newly diagnosed with hip avascular necrosis.
              </p>
            </div>
          </div>

          <div className="mock-faqs-list" style={{ maxWidth: '900px', margin: '0 auto' }}>
            {AVN_CLINICAL_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.id || idx}
                  className={`mock-faq-row ${isOpen ? 'is-open' : ''}`}
                  onClick={() => toggleFaq(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      toggleFaq(idx);
                    }
                  }}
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
        </div>
      </section>

      {/* =========================================================================
          7. CLINICAL REFERENCES & MEDICAL REVIEW (E-E-A-T)
          ========================================================================= */}
      <section style={{ padding: '0 20px 56px' }} aria-label="Clinical References and Medical Review">
        <div className="mock-shell" style={{ maxWidth: '960px', margin: '0 auto', background: '#ffffff', border: '1px solid #d5e4e5', borderRadius: '12px', padding: '24px' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f2b30', marginBottom: '10px' }}>
            Clinical References &amp; Medical Review
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#526e75', marginBottom: '10px', lineHeight: 1.6 }}>
            <strong>Medically reviewed by:</strong> Dr. Harshil Shah, MS (Orthopaedics), Gujarat Medical Council Reg. No. G-36119 · <strong>Last reviewed:</strong> 2026-12-16.{' '}
            <Link to="/editorial-policy" style={{ color: '#146c72', textDecoration: 'underline' }}>Editorial Policy</Link> ·{' '}
            <Link to="/medical-review-policy" style={{ color: '#146c72', textDecoration: 'underline' }}>Medical Review Policy</Link>
          </p>
          <ul style={{ margin: 0, paddingLeft: '20px', color: '#526e75', fontSize: '0.88rem', lineHeight: 1.65 }}>
            <li>ARCO Staging System for Osteonecrosis of the Femoral Head (Association Research Circulation Osseous)</li>
            <li>Agarwala S, Vijayvargiya M. Combination of bisphosphonate and teriparatide in early-stage avascular necrosis of the femoral head (PubMed-indexed clinical studies)</li>
            <li>AAOS OrthoInfo: Osteonecrosis of the Hip (orthoinfo.aaos.org)</li>
          </ul>
        </div>
      </section>

    </div>
  );
}
