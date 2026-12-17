import React from 'react';
import MedicalServiceTemplate from '../components/MedicalServiceTemplate';

export default function ShoulderArthroscopyPage() {
  return (
    <MedicalServiceTemplate
      title="Shoulder Arthroscopy Surgeon in Ahmedabad | Dr. Harshil Shah"
      description="Keyhole shoulder arthroscopy in Ahmedabad by Dr. Harshil Shah, MS (Ortho), fellowship-trained at MGH Boston. Evaluation and care for rotator cuff tears, dislocation, and frozen shoulder."
      keywords="shoulder arthroscopy surgeon ahmedabad, rotator cuff repair ahmedabad, shoulder dislocation treatment ahmedabad, frozen shoulder ahmedabad, Dr Harshil Shah"
      canonicalUrl="/shoulder/arthroscopy"
      ogImage="https://www.drharshilshah.com/shoulder-care-new.webp"
      breadcrumbs={[
        { name: 'Home', url: '/' },
        { name: 'Treatments', url: '/treatments' },
        { name: 'Shoulder Arthroscopy', url: '/shoulder/arthroscopy' }
      ]}
      h1="Shoulder Arthroscopy &amp; Rotator Cuff Care in Ahmedabad"
      directAnswer="Shoulder arthroscopy is a keyhole surgical technique using a miniature camera and fine instruments through small incisions to diagnose and repair shoulder problems—such as rotator cuff tears, recurrent shoulder dislocation (Bankart lesions), and impingement—without open muscle splitting. Many shoulder conditions are treated non-surgically first with targeted physiotherapy."
      procedureName="Arthroscopic Shoulder Surgery (Rotator Cuff / Instability Repair)"
      bodyLocation="Shoulder"
      howPerformed="Performed through 2 to 4 small keyhole portals using high-definition arthroscopic visualisation and suture anchors to repair torn tendons or labral tissue."
      followup="Sling immobilisation protocol as indicated, staged passive-to-active physiotherapy, and clinical range-of-motion reviews."
      sections={[
        {
          heading: 'Conditions Evaluated & Treated',
          paragraphs: [
            'Drawing on advanced shoulder training including fellowship exposure at Massachusetts General Hospital (MGH), Boston, Dr. Harshil Shah evaluates shoulder pain, weakness, and instability using clinical examination and MRI.'
          ],
          bullets: [
            'Rotator cuff tears (degenerative or traumatic) causing overhead weakness or night pain',
            'Recurrent shoulder dislocation / labral (Bankart) tears in young or active patients',
            'Adhesive capsulitis (frozen shoulder) and subacromial impingement (primarily managed with physiotherapy first)'
          ]
        },
        {
          heading: 'Non-Surgical First Approach & When Arthroscopy Helps',
          paragraphs: [
            'Frozen shoulder, mild tendonitis, and many partial rotator cuff tears improve with structured scapular and cuff physiotherapy, posture correction, and anti-inflammatory measures.',
            'Arthroscopic repair is considered for full-thickness symptomatic rotator cuff tears, persistent impingement failing conservative care, or recurrent shoulder instability.'
          ]
        },
        {
          heading: 'Risks & Recovery Timeline',
          paragraphs: [
            'Risks include post-operative stiffness, anchor/repair failure, infection, or persistent pain; careful adherence to the rehabilitation timeline protects the repair.',
            'Patients typically use a protective sling for 3 to 6 weeks depending on the repair, progressing from passive motion to active strengthening over 3 to 4 months, with heavy overhead sports or lifting returning around 5 to 6+ months.'
          ]
        }
      ]}
      faqs={[
        {
          question: 'Does every rotator cuff tear need surgery?',
          answer: 'No. Partial tears and age-related cuff pain often improve with targeted physiotherapy. Surgery is considered when pain or weakness persists despite rehab or in acute full-thickness tears.'
        },
        {
          question: 'When is arthroscopic surgery recommended for shoulder dislocation?',
          answer: 'In younger active patients with recurrent dislocations or MRI-confirmed labral tears, arthroscopic Bankart repair helps stabilise the joint and reduce further episodes.'
        },
        {
          question: 'How long does shoulder arthroscopy recovery take?',
          answer: 'Desk work is often possible within 2 to 3 weeks, while full tendon healing and overhead strength recovery take 4 to 6 months depending on the procedure.'
        }
      ]}
      references={[
        'AAOS OrthoInfo: Shoulder Arthroscopy & Rotator Cuff Tears',
        'NICE Guideline NG157: Joint replacement and shoulder surgical pathways',
        'Cochrane Review: Surgery for rotator cuff disease'
      ]}
    />
  );
}
