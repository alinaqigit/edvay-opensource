"use client";
import AnimatedBear from './AnimatedBear';
import Link from 'next/link';
import EdvayLogo from './EdvayLogo';


export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', marginLeft: '-1.5rem' }}>
              <EdvayLogo height={56} color="white" />
              {/* <span style={{ fontSize: '1.75rem', fontWeight: 800, marginLeft: '0.2rem', letterSpacing: '-0.03em', color: 'white' }}>edvay</span> */}
            </div>
            <p>
              Making world-class education accessible, engaging, and fun for
              everyone, everywhere.
            </p>
          </div>

          <div className="footer-column">
            <h4>Platform</h4>
            <ul>
              <li><a href="#">Courses</a></li>
              <li><a href="#">Learning Paths</a></li>
              <li><a href="#">Certifications</a></li>
              <li><a href="#">For Teams</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About</a></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Press</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Terms</a></li>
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
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="GitHub">◑</a>
            <a href="https://www.linkedin.com/company/edvay-edtech/" aria-label="LinkedIn">in</a>
            <a href="https://www.instagram.com/edvay.limited/" aria-label="Instagram">▶</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
