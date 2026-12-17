import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';

// Helper to retry dynamic imports if network drops
function lazyWithRetry(componentImport) {
  return lazy(async () => {
    try {
      return await componentImport();
    } catch (error) {
      console.warn('Chunk load error, retrying...', error);
      // Wait 1 second and retry
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return await componentImport();
    }
  });
}

// Eagerly load the home page for fastest initial render
import HomePage from './pages/HomePage';

// Lazy-load all secondary pages with resilient retry — each gets its own JS chunk
const AboutPage = lazyWithRetry(() => import('./pages/AboutPage'));
const TreatmentsPage = lazyWithRetry(() => import('./pages/TreatmentsPage'));
const AVNPreservationPage = lazyWithRetry(() => import('./pages/AVNPreservationPage'));
const BrochuresPage = lazyWithRetry(() => import('./pages/BrochuresPage'));
const PatientGuidesPage = lazyWithRetry(() => import('./pages/PatientGuidesPage'));
const GalleryPage = lazyWithRetry(() => import('./pages/GalleryPage'));
const SurgicalVideosPage = lazyWithRetry(() => import('./pages/SurgicalVideosPage'));
const FaqPage = lazyWithRetry(() => import('./pages/FaqPage'));
const ContactPage = lazyWithRetry(() => import('./pages/ContactPage'));
const AppointmentPage = lazyWithRetry(() => import('./pages/AppointmentPage'));
const PrivacyPolicyPage = lazyWithRetry(() => import('./pages/PrivacyPolicyPage'));
const MedicalDisclaimerPage = lazyWithRetry(() => import('./pages/MedicalDisclaimerPage'));
const KneeReplacementPage = lazyWithRetry(() => import('./pages/KneeReplacementPage'));
const RoboticKneePage = lazyWithRetry(() => import('./pages/RoboticKneePage'));
const HipReplacementPage = lazyWithRetry(() => import('./pages/HipReplacementPage'));
const AclReconstructionPage = lazyWithRetry(() => import('./pages/AclReconstructionPage'));
const ShoulderArthroscopyPage = lazyWithRetry(() => import('./pages/ShoulderArthroscopyPage'));
const EditorialPolicyPage = lazyWithRetry(() => import('./pages/EditorialPolicyPage'));
const ThankYouPage = lazyWithRetry(() => import('./pages/ThankYouPage'));
const NotFoundPage = lazyWithRetry(() => import('./pages/NotFoundPage'));

// Lazy-load non-critical UI overlays
const FloatingSocialBar = lazyWithRetry(() => import('./components/FloatingSocialBar'));
const ConsentBanner = lazyWithRetry(() => import('./components/ConsentBanner'));
const MobileStickyBar = lazyWithRetry(() => import('./components/MobileStickyBar'));

// Graceful loading fallback — prevents jarring blank screens on slower devices
function PageShell() {
  return (
    <div style={{
      minHeight: '60vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: '16px',
      padding: '40px 20px',
      color: '#146c72'
    }}>
      <div style={{
        width: '40px',
        height: '40px',
        border: '3px solid rgba(20, 108, 114, 0.15)',
        borderTopColor: '#146c72',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
      }} />
      <span style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: 500 }}>Loading page...</span>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <div className="app-container">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <ScrollToTop />

      {/* Non-critical overlays — lazy, won't delay initial paint */}
      <Suspense fallback={null}>
        <FloatingSocialBar />
      </Suspense>
      <Header />

      <main id="main-content">
        <ErrorBoundary>
          <Suspense fallback={<PageShell />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/treatments" element={<TreatmentsPage />} />
              <Route path="/knee-replacement" element={<KneeReplacementPage />} />
              <Route path="/knee-replacement/robotic" element={<RoboticKneePage />} />
              <Route path="/hip-replacement" element={<HipReplacementPage />} />
              <Route path="/sports-injury/acl-reconstruction" element={<AclReconstructionPage />} />
              <Route path="/shoulder/arthroscopy" element={<ShoulderArthroscopyPage />} />
              <Route path="/treatments/avn-joint-preservation" element={<AVNPreservationPage />} />
              <Route path="/avn-joint-preservation" element={<Navigate to="/treatments/avn-joint-preservation" replace />} />
              <Route path="/avn" element={<Navigate to="/treatments/avn-joint-preservation" replace />} />
              <Route path="/treatment" element={<Navigate to="/treatments" replace />} />
              <Route path="/brochures" element={<BrochuresPage />} />
              <Route path="/brochure" element={<Navigate to="/brochures" replace />} />
              <Route path="/patient-guides" element={<PatientGuidesPage />} />
              <Route path="/patient-guide" element={<Navigate to="/patient-guides" replace />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/operation-theatre" element={<SurgicalVideosPage />} />
              <Route path="/surgical-videos" element={<SurgicalVideosPage />} />
              <Route path="/gallery/operation" element={<SurgicalVideosPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/appointment" element={<AppointmentPage />} />
              <Route path="/appointment/thank-you" element={<ThankYouPage />} />
              <Route path="/privacy" element={<PrivacyPolicyPage />} />
              <Route path="/medical-disclaimer" element={<MedicalDisclaimerPage />} />
              <Route path="/editorial-policy" element={<EditorialPolicyPage mode="editorial" />} />
              <Route path="/medical-review-policy" element={<EditorialPolicyPage mode="review" />} />
              {/* Dedicated 404 page for unknown routes */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />
      <Suspense fallback={null}>
        <MobileStickyBar />
        <ConsentBanner />
      </Suspense>
    </div>
  );
}
