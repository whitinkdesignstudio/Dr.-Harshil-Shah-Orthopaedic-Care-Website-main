import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const CONSENT_KEY = 'dhs_analytics_consent';

/**
 * Lightweight DPDP-aligned analytics consent banner in the site's light teal theme.
 * Keeps Meta Pixel and Google Analytics disabled until the user explicitly accepts.
 */
export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  const handleChoice = (choice) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    if (choice === 'granted' && typeof window.__enableAnalyticsConsent === 'function') {
      window.__enableAnalyticsConsent();
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Privacy and analytics preferences"
      style={{
        position: 'fixed',
        bottom: '16px',
        left: '16px',
        right: '16px',
        maxWidth: '460px',
        zIndex: 9999,
        background: '#ffffff',
        color: '#0f2b30',
        padding: '16px 20px',
        borderRadius: '14px',
        boxShadow: '0 12px 32px rgba(15, 43, 48, 0.14)',
        border: '1px solid #d5e4e5',
        fontSize: '0.875rem',
        lineHeight: 1.55
      }}
    >
      <p style={{ margin: '0 0 12px', color: '#334e54' }}>
        We use essential cookies for site functionality, and optional analytics only with your consent. No health or appointment details are shared with ad platforms.{' '}
        <Link to="/privacy" style={{ color: '#146c72', fontWeight: 600, textDecoration: 'underline' }}>
          Privacy Policy
        </Link>
      </p>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => handleChoice('granted')}
          style={{
            background: '#146c72',
            color: '#ffffff',
            border: '1px solid #146c72',
            borderRadius: '8px',
            padding: '10px 16px',
            fontWeight: 600,
            fontSize: '0.85rem',
            cursor: 'pointer',
            minHeight: '44px'
          }}
        >
          Accept Analytics
        </button>
        <button
          type="button"
          onClick={() => handleChoice('denied')}
          style={{
            background: '#eaf4f4',
            color: '#0f2b30',
            border: '1px solid #d5e4e5',
            borderRadius: '8px',
            padding: '10px 16px',
            fontWeight: 600,
            fontSize: '0.85rem',
            cursor: 'pointer',
            minHeight: '44px'
          }}
        >
          Essential Only
        </button>
      </div>
    </div>
  );
}
