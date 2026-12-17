import React from 'react';
import { renderToString } from 'react-dom/server';
import { Routes, Route } from 'react-router-dom';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider } from 'react-helmet-async';

import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TreatmentsPage from './pages/TreatmentsPage';
import AVNPreservationPage from './pages/AVNPreservationPage';
import BrochuresPage from './pages/BrochuresPage';
import PatientGuidesPage from './pages/PatientGuidesPage';
import GalleryPage from './pages/GalleryPage';
import SurgicalVideosPage from './pages/SurgicalVideosPage';
import FaqPage from './pages/FaqPage';
import ContactPage from './pages/ContactPage';
import AppointmentPage from './pages/AppointmentPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import MedicalDisclaimerPage from './pages/MedicalDisclaimerPage';
import KneeReplacementPage from './pages/KneeReplacementPage';
import RoboticKneePage from './pages/RoboticKneePage';
import HipReplacementPage from './pages/HipReplacementPage';
import AclReconstructionPage from './pages/AclReconstructionPage';
import ShoulderArthroscopyPage from './pages/ShoulderArthroscopyPage';
import EditorialPolicyPage from './pages/EditorialPolicyPage';
import ThankYouPage from './pages/ThankYouPage';
import NotFoundPage from './pages/NotFoundPage';

/**
 * Render a route to static HTML and extract Helmet head tags for SSG prerendering.
 */
export function render(url) {
  const helmetContext = {};

  const html = renderToString(
    <React.StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <div className="app-container">
            <a href="#main-content" className="skip-to-content">
              Skip to main content
            </a>
            <ScrollToTop />
            <Header />
            <main id="main-content">
              <ErrorBoundary>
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
                  <Route path="/brochures" element={<BrochuresPage />} />
                  <Route path="/patient-guides" element={<PatientGuidesPage />} />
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
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </ErrorBoundary>
            </main>
            <Footer />
          </div>
        </StaticRouter>
      </HelmetProvider>
    </React.StrictMode>
  );

  return {
    html,
    helmet: helmetContext.helmet
  };
}
