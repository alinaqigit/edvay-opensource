"use client";
import React, { useEffect, useRef, useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import EdvayLogo from './EdvayLogo';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const navRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const location = { pathname };
  const isB2B = location.pathname === '/b2b' || location.pathname === '/land';
  const isLand = location.pathname === '/land';

  const [bannerHeight, setBannerHeight] = useState(80);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      if (bannerRef.current) {
        setBannerHeight(bannerRef.current.offsetHeight);
      }
    };
    updateHeight();
    const timer = setTimeout(updateHeight, 100);

    window.addEventListener('resize', updateHeight);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateHeight);
    };
  }, [bannerVisible, location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {isB2B && bannerVisible && !isLand && (
        <div className="b2b-top-banner" ref={bannerRef}>
          {/* Decorative Background Shapes */}
          <div className="banner-bg-shape shape-left-1" />
          <div className="banner-bg-shape shape-left-2" />
          <div className="banner-bg-shape shape-right-1" />
          <div className="banner-bg-shape shape-right-2" />

          <div className="banner-container">
            <div className="banner-left">
              {/* Globe & Apple SVG Icon */}
              <svg className="banner-icon-globe" width="48" height="48" viewBox="0 0 64 64" fill="none">
                {/* Globe Stand */}
                <path d="M16 48 C16 56, 48 56, 48 48" stroke="#FFB03B" strokeWidth="4" strokeLinecap="round" fill="none" />
                <path d="M32 46 L32 58" stroke="#FFB03B" strokeWidth="4" strokeLinecap="round" />
                <path d="M22 58 L42 58" stroke="#FFB03B" strokeWidth="6" strokeLinecap="round" />
                {/* Ring / Axis */}
                <path d="M12 32 A20 20 0 0 1 52 32" stroke="#FFB03B" strokeWidth="4" strokeLinecap="round" fill="none" />
                {/* Globe Body */}
                <circle cx="32" cy="28" r="16" fill="#4ABBF2" stroke="#3C3C3C" strokeWidth="3" />
                {/* Continents */}
                <path d="M24 24 Q26 20 30 22 T36 28 T28 36 Z" fill="#68D94A" />
                <path d="M38 20 Q42 18 44 22 T40 32 T36 28 Z" fill="#68D94A" />
                <circle cx="32" cy="28" r="16" stroke="#3C3C3C" strokeWidth="3" fill="none" />
                {/* Apple at Bottom Right */}
                <circle cx="46" cy="40" r="8" fill="#FF7373" stroke="#3C3C3C" strokeWidth="2.5" />
                {/* Apple Stem / Leaf */}
                <path d="M46 32 C47 30 45 28 44 28" stroke="#68D94A" strokeWidth="2" strokeLinecap="round" fill="none" />
              </svg>

              <div className="banner-text">
                  <strong>welcome to the new edvay for enterprise!</strong> we're committed to supporting organizations with intelligent learning environments and enterprise-grade infrastructure.
              </div>
            </div>

            <div className="banner-right">
              <a href="#features" className="banner-link">learn more &gt;</a>
              <button className="banner-close" onClick={() => setBannerVisible(false)}>×</button>
            </div>
          </div>
        </div>
      )}
      <motion.nav
        ref={navRef}
        className={`navbar ${scrolled ? 'scrolled' : ''} ${isB2B ? 'b2b-navbar-white' : ''}`}
        style={{ top: isB2B && bannerVisible && !isLand ? `${Math.max(0, bannerHeight - scrollY)}px` : '0' }}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1.6 }}
      >
        <div className="navbar-inner">
          {isB2B ? (
            <Link href={isLand ? "/land" : "/b2b"} className="navbar-logo" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
              <EdvayLogo height={84} />
              {!isLand && <span style={{ color: 'var(--color-text-secondary)', fontWeight: 600, marginLeft: '4px', fontSize: '1.2rem', letterSpacing: '-0.01em' }}>for Enterprises and Institutions</span>}
            </Link>
          ) : (
            <Link href="/" className="navbar-logo">
              <EdvayLogo height={84} />
            </Link>
          )}

          <ul
            className={`navbar-links ${isB2B ? `b2b-nav-links` : ''}`}
            style={{ marginLeft: 'auto', gap: '3.5rem', alignItems: 'center' }}
          >
            {(!isB2B || isLand) && (
              <>
                <li>
                  <Link href="/chat" style={{ color: 'var(--color-accent-magenta)', fontWeight: 700, fontSize: '1.05rem', transition: 'opacity 0.2s', textDecoration: 'none' }}>
                    Edvay LLM
                  </Link>
                </li>
                <li>
                  <a href="#edvay-avatar" style={{ position: 'relative', color: '#FF7E36', fontWeight: 700, fontSize: '1.05rem', transition: 'opacity 0.2s', display: 'inline-block', textDecoration: 'none', marginRight: '2rem' }}>
                    <span>Edvay Avatar</span>
                    <motion.span
                      style={{
                        position: 'absolute',
                        top: '-0.38rem',
                        right: '-0.85rem',
                        display: 'inline-block',
                        fontSize: '0.30rem',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                        padding: '0.12rem 0.45rem',
                        borderRadius: '999px',
                        background: '#FFB17A',
                        color: '#121212',
                        boxShadow: '0 0 10px rgba(255, 177, 122, 0.5)',
                        lineHeight: 1.2,
                        whiteSpace: 'nowrap',
                      }}
                      animate={{
                        y: [0, -2.5, 0],
                        scale: [1, 1.07, 1],
                        rotate: [12, 16, 12],
                        boxShadow: [
                          '0 0 6px rgba(255, 177, 122, 0.4)',
                          '0 0 14px rgba(255, 177, 122, 0.85)',
                          '0 0 6px rgba(255, 177, 122, 0.4)',
                        ],
                      }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      coming soon
                    </motion.span>
                  </a>
                </li>
              </>
            )}
          </ul>

          {(!isB2B || isLand) ? (
            <div className="navbar-cta" style={{ marginLeft: '3rem', display: 'flex', alignItems: 'center' }}>
              <motion.div
                whileHover={{ scale: 1.05, filter: 'brightness(1.08)' }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/signup"
                  className="btn-primary"
                  style={{
                    background: '#58CC02',
                    borderBottom: '4px solid #46A302',
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    padding: '0.65rem 1.6rem',
                    borderRadius: '100px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 14px rgba(88, 204, 2, 0.35)',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  GET STARTED
                </Link>
              </motion.div>
            </div>
          ) : (
            <div className="navbar-cta" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
              <motion.div
                whileHover={{ scale: 1.05, filter: 'brightness(1.08)' }}
                whileTap={{ scale: 0.95 }}
              >
                <a
                  href="#contact-top"
                  className="btn-primary"
                  style={{
                    background: '#58CC02',
                    borderBottom: '4px solid #46A302',
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    padding: '0.65rem 1.6rem',
                    borderRadius: '100px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 14px rgba(88, 204, 2, 0.35)',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  CONTACT SALES
                </a>
              </motion.div>
            </div>
          )}

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </motion.nav>
    </>
  );
}
