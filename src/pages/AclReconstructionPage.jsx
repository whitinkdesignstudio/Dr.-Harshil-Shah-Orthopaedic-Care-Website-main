import React from 'react';
import MedicalServiceTemplate from '../components/MedicalServiceTemplate';

export default function AclReconstructionPage() {
  return (
    <MedicalServiceTemplate
      title="ACL Reconstruction & Sports Injury Surgeon in Ahmedabad | Dr. Harshil Shah"
      description="Arthroscopic ACL reconstruction and sports knee injury care in Ahmedabad by Dr. Harshil Shah, MS (Ortho). Understand diagnosis, non-surgical rehab vs surgery, and return-to-sport timelines."
      keywords="ACL reconstruction in ahmedabad, sports injury specialist in ahmedabad, ACL tear treatment ahmedabad, meniscus tear treatment ahmedabad, Dr Harshil Shah"
      canonicalUrl="/sports-injury/acl-reconstruction"
      ogImage="https://www.drharshilshah.com/sports-injuries-card.webp"
      breadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Treatments', url: '/treatments' },
        { name: 'ACL Reconstruction', url: '/sports-injury/acl-reconstruction' }
      ]}
      h1="ACL Reconstruction &amp; Sports Knee Injury Care in Ahmedabad"
      directAnswer="ACL reconstruction is a minimally invasive arthroscopic (keyhole) procedure that replaces a torn anterior cruciate ligament with a tendon graft to restore knee stability. Not every ACL tear requires surgery—low-demand patients without giving-way episodes may be managed with structured physiotherapy, while active patients or combined meniscus injuries often benefit from reconstruction."
      procedureName="Arthroscopic ACL Reconstruction"
      bodyLocation="Knee"
      howPerformed="Performed through small keyhole incisions using an arthroscope and tendon autograft (such as hamstring or quadriceps/patellar tendon) anchored into anatomically positioned bone tunnels."
      followup="Phased sports physiotherapy, strength and hop testing, and clinical stability checks."
      sections={[
        {
          heading: 'Symptoms & Diagnosis of an ACL Tear',
          paragraphs: [
            'ACL injuries commonly occur during pivoting, sudden deceleration, or landing in sports such as cricket, football, badminton, or kabaddi.'
          ],
          bullets: [
            'A "pop" sensation at injury followed by rapid knee swelling within hours',
            'Knee instability or "giving way" during turning, stairs, or sports',
            'Confirmed by clinical stability tests (Lachman/pivot-shift) and knee MRI to check associated meniscus or cartilage tears'
          ]
        },
        {
          heading: 'Non-Surgical Rehabilitation vs Arthroscopic Surgery',
          paragraphs: [
            'Partial tears or isolated tears in patients with lower pivoting demands can sometimes be managed non-operatively with neuromuscular and quadriceps/hamstring strengthening.',
            'Arthroscopic ACL reconstruction is recommended for persistent knee instability, active athletes wanting to return to pivoting sports, or when repairable meniscus tears are present alongside the ACL injury.'
          ]
        },
        {
          heading: 'Risks & Return-to-Sport Timeline',
          paragraphs: [
            'Potential risks include graft stiffness, residual laxity, infection, anterior knee pain, and re-injury if returning to sport too early.',
            'Guided walking begins early after surgery, stationary cycling often starts around 4 to 6 weeks, and straight-line jogging around 3 to 4 months. Return to competitive pivoting sports typically takes 6 to 9+ months and is guided by objective strength and neuromuscular readiness rather than calendar dates alone.'
          ]
        }
      ]}
      faqs={[
        {
          question: 'What are the symptoms of an ACL tear?',
          answer: 'Typical symptoms include an audible pop at the time of injury, acute knee swelling, pain on weight-bearing, and a feeling of the knee giving way during twisting movements.'
        },
        {
          question: 'When does an ACL tear need surgery?',
          answer: 'Surgery is advised when the knee remains unstable during daily or sporting activities, in young active patients wishing to return to pivoting sports, or when there is an associated repairable meniscus tear.'
        },
        {
          question: 'What is the difference between meniscus repair and meniscectomy?',
          answer: 'Meniscus repair stitches a tear in the blood-rich zone to preserve cushioning cartilage, while partial meniscectomy trims only the torn, irreparable fragment.'
        }
      ]}
      references={[
        'AAOS OrthoInfo: Anterior Cruciate Ligament (ACL) Injuries',
        'AAOS Clinical Practice Guideline: Management of ACL Injuries',
        'Cochrane Review: Surgical versus conservative interventions for treating ACL injuries'
      ]}
    />
  );
}
