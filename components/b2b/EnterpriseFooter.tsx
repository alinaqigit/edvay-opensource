"use client";
import React from 'react';
import EdvayLogo from '@/components/EdvayLogo';
import Link from 'next/link';

export default function EnterpriseFooter() {
  return (
    <footer className="ent-footer">
      <div className="container">
        <div className="ent-footer-inner">
          <div className="ent-footer-brand">
            <EdvayLogo height={48} />
            <p>
              Making world-class education accessible, engaging,
              and secure for everyone, everywhere.
            </p>
          </div>

          <div className="ent-footer-links">
            <Link href="/">Back to Main Site</Link>
            <a href="#features">Platform</a>
            <a href="#contact">Contact Sales</a>
            <Link href="/careers">Careers</Link>
          </div>
        </div>

        <div className="ent-footer-bottom">
          <p>&copy; {new Date().getFullYear()} Edvay. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
