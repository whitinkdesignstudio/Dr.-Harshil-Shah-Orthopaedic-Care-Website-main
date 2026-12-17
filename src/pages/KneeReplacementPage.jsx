import React from 'react';
import MedicalServiceTemplate from '../components/MedicalServiceTemplate';

export default function KneeReplacementPage() {
  return (
    <MedicalServiceTemplate
      title="Knee Replacement Surgeon in Ahmedabad | Dr. Harshil Shah"
      description="Evidence-based total and partial knee replacement evaluation in Ahmedabad by Dr. Harshil Shah, MS (Ortho). Understand indications, non-surgical care, risks, and recovery."
      keywords="knee replacement surgeon in ahmedabad, total knee replacement ahmedabad, knee arthritis surgery ahmedabad, Dr Harshil Shah knee specialist"
      canonicalUrl="/knee-replacement"
      ogImage="https://www.drharshilshah.com/knee-care-card.webp"
      breadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Treatments', url: '/treatments' },
        { name: 'Knee Replacement', url: '/knee-replacement' }
      ]}
      h1="Knee Replacement Surgery in Ahmedabad"
      directAnswer="Total knee replacement (arthroplasty) resurfaces damaged knee cartilage and bone with metal and medical-grade polyethylene components to relieve severe arthritis pain and improve mobility. Surgery is considered only after non-surgical treatments—such as physiotherapy, weight management, and medication—no longer control daily symptoms."
      procedureName="Total Knee Replacement (Knee Arthroplasty)"
      bodyLocation="Knee"
      howPerformed="Damaged joint surfaces of the femur, tibia, and optionally patella are resurfaced and aligned using conventional or CT-assisted robotic planning, followed by structured early mobilisation."
      followup="Scheduled wound check, physiotherapy progression, and periodic clinical and X-ray follow-up."
      sections={[
        {
          heading: 'When Knee Replacement Is Considered',
          paragraphs: [
            'Most knee osteoarthritis begins with conservative management. Surgery is discussed when joint space loss on standing X-rays matches persistent pain that limits walking, stairs, or sleep despite adequate non-operative care.'
          ],
          bullets: [
            'Advanced osteoarthritis or inflammatory arthritis causing daily functional limitation',
            'Progressive knee deformity (bow-leg or knock-knee) with stiffness',
            'Symptoms persisting after structured physiotherapy and medical management'
          ]
        },
        {
          heading: 'Evaluation, Non-Surgical Options & Surgical Choices',
          paragraphs: [
            'Assessment includes clinical examination of ligament stability, alignment, and range of motion, supported by weight-bearing knee X-rays.',
            'Depending on which compartments of the knee are affected, options may include continued conservative care, partial (unicompartmental) knee replacement, or total knee replacement (conventional or robotic-assisted).'
          ]
        },
        {
          heading: 'Risks, Limitations & Recovery Timeline',
          paragraphs: [
            'As with any major joint procedure, potential risks include infection, blood clots (DVT), stiffness, persistent discomfort, nerve or vessel injury, and implant wear over time. Preventive measures and clear warning signs are discussed before surgery.',
            'Many patients begin assisted standing and walking within 24 to 48 hours under physiotherapy supervision. Everyday indoor mobility often improves over 4 to 6 weeks, while fuller strength and endurance continue to recover over 3 to 6 months, varying by patient age, bone quality, and rehabilitation adherence.'
          ]
        }
      ]}
      faqs={[
        {
          question: 'When should I consider total knee replacement?',
          answer: 'Total knee replacement is typically considered when severe arthritis pain interferes with daily walking, stairs, or sleep, X-rays confirm advanced joint wear, and non-surgical measures no longer provide adequate relief.'
        },
        {
          question: 'Can knee arthritis be managed without surgery?',
          answer: 'Yes. Early and moderate knee osteoarthritis is first managed with targeted quadriceps strengthening, weight optimisation, activity modification, and short-term pain relief.'
        },
        {
          question: 'How long does recovery take after knee replacement?',
          answer: 'Assisted walking typically starts within 1 to 2 days. Most patients regain routine daily independence in 4 to 6 weeks, with continued strength gains over 3 to 6 months; timelines vary by individual.'
        },
        {
          question: 'What is the difference between conventional and robotic-assisted knee replacement?',
          answer: 'Both use the same proven surgical principles and implants. Robotic-assisted systems add 3D planning and real-time alignment feedback to assist the surgeon during bone preparation.'
        }
      ]}
      references={[
        'AAOS OrthoInfo: Total Knee Replacement (orthoinfo.aaos.org)',
        'NICE Guideline NG157: Joint replacement (primary): hip, knee and shoulder',
        'NICE Guideline NG226: Osteoarthritis in over 16s: diagnosis and management',
        'National Joint Registry (NJR) Annual Clinical Report'
      ]}
    />
  );
}
