'use client';

import { useRef } from 'react';
import { motion, Variants } from 'framer-motion';
import Link from 'next/link';

const heroVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 1.8 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <section className="hero" ref={heroRef}>
      {/* Background effects */}
      <div className="hero-bg-orbs">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>
      <div className="hero-grid" />

      <div className="container">
        <motion.div
          className="hero-content"
          variants={heroVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left: Text */}
          <div className="hero-text">


            <motion.h1 className="hero-title" variants={itemVariants}>
              master any skill,{' '}
              <span className="gradient-text">the fun way!</span>
            </motion.h1>

            <motion.p className="hero-subtitle" variants={itemVariants}>
              Interactive courses, AI-powered paths, and a gamified experience.
              Learning has never been this rewarding.
            </motion.p>

            <motion.div className="hero-actions" variants={itemVariants} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/signup" className="btn-primary btn-large" style={{ textDecoration: 'none' }}>get started free</Link>
              {/* <button className="btn-secondary btn-large">watch demo</button> */}
            </motion.div>


            <motion.div className="hero-stats" variants={itemVariants}>
              <div>
                <div className="hero-stat-number gradient-text">1-Word</div>
                <div className="hero-stat-label">Topic Searching.</div>
              </div>
              <div>
                <div className="hero-stat-number gradient-text">1:1</div>
                <div className="hero-stat-label">Matches How You Learn</div>
              </div>
              <div>
                <div className="hero-stat-number gradient-text">100%</div>
                <div className="hero-stat-label">Answers Made Just for You</div>
              </div>
            </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
