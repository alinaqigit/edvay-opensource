'use client';

import { useRef } from 'react';
import { motion, Variants } from 'framer-motion';
import Ani12 from '@/components/mascots/Ani12';

const sectionVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function WhatsComing() {
  const ref = useRef(null);

  return (
    <section className="whats-coming-section section-spacing" ref={ref} style={{ paddingBottom: 0 }}>
      <div className="container">
        <motion.div
          className="coming-content"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* Section Header — clean, no eyebrow */}
          <motion.div className="section-header coming-header" variants={cardVariants}>
            <h2>
              What's <span className="gradient-text">coming next</span>
            </h2>
            <p className="coming-subtitle">
              At launch, students get full, instant access to our core <strong>Edvay LLM</strong> engine. Next up, we are expanding into a complete 3D &amp; 2D interactive ecosystem featuring AI learning avatars tailored for every customer.
            </p>
          </motion.div>

          {/* Dotted Arrow — professional downward connector */}
          <motion.div 
            className="coming-arrow-decor"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <svg width="120" height="80" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Main curved dotted line */}
              <motion.path 
                d="M 60 2 C 60 30, 40 50, 8 65" 
                stroke="#000000"
                strokeWidth="2" 
                strokeDasharray="5 5" 
                strokeLinecap="round" 
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
              />
              {/* Arrowhead chevron */}
              <motion.path
                d="M 16 48 L 6 66 L 24 64"
                stroke="#000000" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                fill="none"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 1.4 }}
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>

      <div style={{ width: '100%' }}>
        <Ani12 />
      </div>
    </section>
  );
}
