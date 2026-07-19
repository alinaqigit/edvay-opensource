"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function B2BTrustStrip() {
  return (
    <section className="b2b-trust-strip">
      <div className="container">
        <div className="b2b-trust-content">
          <h3>Aligned with Common Core & IB Standards</h3>
          <div className="b2b-trust-icons">
            <motion.div 
              className="trust-icon-pill"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span style={{ color: 'var(--color-b2b-blue)', fontSize: '1.2rem' }}>★</span>
              Common Core
            </motion.div>
            <motion.div 
              className="trust-icon-pill"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <span style={{ color: 'var(--color-b2b-green)', fontSize: '1.2rem' }}>◆</span>
              IB Program
            </motion.div>
            <motion.div 
              className="trust-icon-pill"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span style={{ color: '#FF9600', fontSize: '1.2rem' }}>▲</span>
              COPPA Compliant
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
