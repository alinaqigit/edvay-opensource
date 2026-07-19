'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import EdvayLogo from '@/components/shared/EdvayLogoMemo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const navRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isB2B = pathname === '/b2b' || pathname === '/land';
  const isLand = pathname === '/land';

  const [bannerHeight, setBannerHeight] = useState(80);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      const height = bannerRef.current ? bannerRef.current.offsetHeight : 0;
      setBannerHeight(height);
      document.documentElement.style.setProperty('--b2b-banner-height', `${height}px`);
    };
    updateHeight();
    const timer = setTimeout(updateHeight, 100);

    window.addEventListener('resize', updateHeight);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateHeight);
    };
  }, [bannerVisible, pathname]);

  useEffect(() => {
    let frameId: number | null = null;

    const handleScroll = () => {
      if (frameId !== null) return;

      frameId = requestAnimationFrame(() => {
        const nextScrollY = window.scrollY;
        const nextScrolled = nextScrollY > 40;

        setScrolled(current => current === nextScrolled ? current : nextScrolled);
        if (isB2B && bannerVisible && !isLand) {
          setScrollY(nextScrollY);
        }
        frameId = null;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [bannerVisible, isB2B, isLand]);

  return (
    <header>
      {isB2B && bannerVisible && !isLand && (
        <div className="b2b-top-banner" ref={bannerRef}>
          {/* Decorative Background Shapes */}
          <div className="banner-bg-shape shape-left-1" />
          <div className="banner-bg-shape shape-left-2" />
          <div className="banner-bg-shape shape-right-1" />
          <div className="banner-bg-shape shape-right-2" />

          <div className="banner-container">
            <div className="marquee-wrapper">
              <div className="marquee-content">
                <div className="banner-text">
                  <strong>welcome to the new edvay for enterprise!</strong> we\'re committed to supporting organizations with intelligent learning environments and enterprise-grade infrastructure.
                </div>
                <div className="banner-text" aria-hidden="true">
                  <strong>welcome to the new edvay for enterprise!</strong> we\'re committed to supporting organizations with intelligent learning environments and enterprise-grade infrastructure.
                </div>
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
        aria-label="Main navigation"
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
              {!isLand && <span className="b2b-nav-subtitle" style={{ color: 'var(--color-text-secondary)', fontWeight: 600, marginLeft: '4px', fontSize: '1.2rem', letterSpacing: '-0.01em' }}>for Enterprises and Institutions</span>}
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
                <Link
                  href="/signup"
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
    </header>
  );
}
