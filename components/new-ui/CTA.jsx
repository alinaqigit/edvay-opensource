"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Ani4 from './Ani4';
export default function CTA() {

  return (
    <section id="cta" className="cta-gamified">
      <div className="cta-gamified-content container">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="cta-gamified-title"
        >
          master any skill with<br />edvay
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          style={{ position: 'relative', zIndex: 10 }}
        >
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary btn-large" style={{ backgroundColor: '#58CC02', borderBottomColor: '#46A302' }}>
              get started
            </button>
            <button className="btn-secondary btn-large">
              contact sales
            </button>
          </div>
        </motion.div>
      </div>

      <div className="cta-gamified-landscape">
        {/* Central Device Frame */}
        <div className="cta-device-frame">
          <div className="device-screen">
             <div className="device-character" style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <Ani4 />
             </div>
          </div>
        </div>
      </div>

      {/* The green landscape wave connecting to footer */}
      <div className="cta-wave-container">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="cta-wave">
          <path 
            fill="#58CC02" 
            fillOpacity="1" 
            d="M0,192L48,197.3C96,203,192,213,288,197.3C384,181,480,139,576,149.3C672,160,768,224,864,245.3C960,267,1056,245,1152,218.7C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z">
          </path>
        </svg>
      </div>
    </section>
  );
}

