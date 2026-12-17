import React from 'react';
import MedicalServiceTemplate from '../components/MedicalServiceTemplate';

export default function HipReplacementPage() {
  return (
    <MedicalServiceTemplate
      title="Hip Replacement Surgeon in Ahmedabad | Dr. Harshil Shah"
      description="Total hip replacement evaluation and surgical care in Ahmedabad by Dr. Harshil Shah, MS (Ortho) for hip arthritis, advanced AVN, and hip fractures."
      keywords="hip replacement surgeon in ahmedabad, total hip replacement ahmedabad, hip arthritis treatment ahmedabad, Dr Harshil Shah"
      canonicalUrl="/hip-replacement"
      ogImage="https://www.drharshilshah.com/hip-care-card.webp"
      breadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Treatments', url: '/treatments' },
        { name: 'Hip Replacement', url: '/hip-replacement' }
      ]}
      h1="Total Hip Replacement in Ahmedabad"
      directAnswer="Total hip replacement (hip arthroplasty) replaces a worn or collapsed hip joint—both the femoral head and the acetabular socket—with prosthetic components to relieve groin pain and restore walking. It is recommended when advanced arthritis or Stage 3–4 avascular necrosis (AVN) no longer responds to non-surgical care."
      procedureName="Total Hip Replacement (Hip Arthroplasty)"
      bodyLocation="Hip"
      howPerformed="The damaged femoral head and acetabular cartilage are replaced with cemented or uncemented prosthetic implants selected according to bone quality and patient anatomy."
      followup="Post-operative gait training, hip precautions review, and scheduled clinical/X-ray follow-up."
      sections={[
        {
          heading: 'Conditions Treated with Hip Replacement',
          paragraphs: [
            'Hip pain that radiates to the groin, thigh, or buttock and restricts putting on shoes, sitting, or walking is evaluated with standing pelvic X-rays and MRI where needed.'
          ],
          bullets: [
            'Advanced hip osteoarthritis or inflammatory arthritis',
            'Stage 3–4 Avascular Necrosis (AVN) with femoral head collapse (early pre-collapse AVN is evaluated for joint preservation first)',
            'Post-traumatic hip arthritis or selected femoral neck fractures'
          ]
        },
        {
          heading: 'Surgical Approach & Implant Selection',
          paragraphs: [
            'The surgical approach and implant fixation (uncemented, cemented, or hybrid) are tailored to each patient’s age, bone density, anatomy, and functional goals. Pre-operative digital templating helps plan leg-length balance and joint stability.'
          ]
        },
        {
          heading: 'Risks & Recovery Expectations',
          paragraphs: [
            'Potential risks include infection, blood clots, hip dislocation, leg-length difference, fracture around the implant, and long-term wear. Individual risk factors are reviewed prior to surgery.',
            'Most patients begin assisted standing and walking within 24 to 48 hours. Routine indoor walking often resumes within 3 to 6 weeks, with gradual return to low-impact activities over 3 months, varying by patient.'
          ]
        }
      ]}
      faqs={[
        {
          question: 'When is total hip replacement needed instead of joint preservation?',
          answer: 'In early AVN (Stage 1–2) before bone collapse, joint-preserving options are considered first. Once the femoral head flattens or secondary arthritis develops (Stage 3–4), total hip replacement is usually the more reliable option.'
        },
        {
          question: 'How long do hip replacement implants last?',
          answer: 'Modern hip implants show strong long-term survivorship in national joint registries, often lasting 15 to 20+ years depending on activity level, weight, and bone quality.'
        },
        {
          question: 'When can I walk after hip replacement?',
          answer: 'Guided standing and walker-assisted walking typically start within 1 to 2 days after surgery, progressing to independent walking over several weeks.'
        }
      ]}
      references={[
        'AAOS OrthoInfo: Total Hip Replacement (orthoinfo.aaos.org)',
        'NICE Guideline NG157: Joint replacement (primary): hip, knee and shoulder',
        'National Joint Registry (NJR) Hip Arthroplasty Outcomes'
      ]}
    />
  );
}
