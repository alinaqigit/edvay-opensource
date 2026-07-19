"use client";
import React, { useEffect } from 'react';
import EnterpriseHero from './EnterpriseHero';
import EnterpriseFeatures from './EnterpriseFeatures';
import EnterpriseContactForm from './EnterpriseContactForm';

export default function EnterprisePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="enterprise-page">
      <EnterpriseHero />
      <EnterpriseContactForm id="contact-top" />
      <EnterpriseFeatures />
    </main>
  );
}
