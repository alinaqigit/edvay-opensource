'use client';

import React, { useEffect } from 'react';
import EnterpriseHero from '@/components/b2b/EnterpriseHero';
import EnterpriseFeatures from '@/components/b2b/EnterpriseFeatures';
import EnterpriseContactForm from '@/components/b2b/EnterpriseContactForm';
import '@/styles/b2b.css';

export default function EnterprisePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main id="main-content" className="enterprise-page">
      <EnterpriseHero />
      <EnterpriseContactForm id="contact-top" />
      <EnterpriseFeatures />
    </main>
  );
}
