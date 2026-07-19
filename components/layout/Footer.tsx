'use client';

import React from 'react';
import Link from 'next/link';
import EdvayLogo from '@/components/shared/EdvayLogoMemo';

interface ComingSoonLinkProps {
  children: React.ReactNode;
}

function ComingSoonLink({ children }: ComingSoonLinkProps) {
  return (
    <span role="link" aria-disabled="true" aria-label={`${children} (coming soon)`}>
      {children}
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', marginLeft: '-1.5rem' }}>
              <EdvayLogo height={56} color="white" />
            </div>
            <p>
              Making world-class education accessible, engaging, and fun for
              everyone, everywhere.
            </p>
          </div>

          <div className="footer-column">
            <h4>Platform</h4>
            <ul>
              <li><ComingSoonLink>Courses</ComingSoonLink></li>
              <li><ComingSoonLink>Learning Paths</ComingSoonLink></li>
              <li><ComingSoonLink>Certifications</ComingSoonLink></li>
              <li><Link href="/land">For Teams</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li><ComingSoonLink>About</ComingSoonLink></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><ComingSoonLink>Blog</ComingSoonLink></li>
              <li><ComingSoonLink>Press</ComingSoonLink></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Support</h4>
            <ul>
              <li><ComingSoonLink>Help Center</ComingSoonLink></li>
              <li><Link href="/b2b">Contact</Link></li>
              <li><ComingSoonLink>Privacy</ComingSoonLink></li>
              <li><ComingSoonLink>Terms</ComingSoonLink></li>
            </ul>
          </div>
        </div>

        <div className="footer-b2b-teaser">
          <span>Looking for enterprise solutions?</span>
          <div className="footer-b2b-links">
            <Link href="/b2b" className="school">Edvay for Enterprise & Institutions</Link>
          </div>
        </div>

        <div className="footer-copyright-bar">
          <p>&copy; 2026 Edvay. All rights reserved.</p>
          <div className="footer-socials">
            <span role="link" aria-disabled="true" aria-label="Twitter (coming soon)">𝕏</span>
            <span role="link" aria-disabled="true" aria-label="GitHub (coming soon)">◑</span>
            <span role="link" aria-disabled="true" aria-label="LinkedIn (coming soon)">in</span>
            <span role="link" aria-disabled="true" aria-label="YouTube (coming soon)">▶</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
