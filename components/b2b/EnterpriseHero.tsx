'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import heroImage from '@/assets/enterprise-hero.webp';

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
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function EnterpriseHero() {
  return (
    <section className="ent-hero">
      {/* Background image with overlay */}
      <div className="ent-hero-bg">
        <img src={(heroImage as any).src || heroImage} alt="" role="presentation" aria-hidden="true" fetchPriority="high" width={1920} height={1080} />
        <div className="ent-hero-overlay" />
      </div>

      <div className="container">
        <motion.div
          className="ent-hero-content"
          variants={heroVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 className="ent-hero-title" variants={itemVariants}>
            AI infrastructure for{' '}
            <span className="gradient-text">institutions.</span>
          </motion.h1>

          <motion.p className="ent-hero-subtitle" variants={itemVariants}>
            Transform your ecosystem with personalized AI teachers,
            secure learning environments, and enterprise-grade deployment.
          </motion.p>

          <motion.div className="ent-hero-actions" variants={itemVariants}>
            <a href="#contact-top" className="btn-primary btn-large">contact sales</a>
            <a href="#features" className="btn-secondary btn-large">explore platform</a>
          </motion.div>

          <motion.div className="ent-hero-stats" variants={itemVariants}>
            <div>
              <div className="ent-stat-number gradient-text">Private</div>
              <div className="ent-stat-label">AI Deployment</div>
            </div>
            <div>
              <div className="ent-stat-number gradient-text">SOC2</div>
              <div className="ent-stat-label">Compliant Infrastructure</div>
            </div>
            <div>
              <div className="ent-stat-number gradient-text">100%</div>
              <div className="ent-stat-label">Customizable Platform</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
