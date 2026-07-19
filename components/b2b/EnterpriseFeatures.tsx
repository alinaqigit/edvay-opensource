'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { UserCircle, ShieldCheck, Plugs, ChartBar, Buildings, GraduationCap } from '@phosphor-icons/react';

import imgAvatars from '@/assets/feat_avatars_1784045580865.webp';
import imgSoc2 from '@/assets/feat_soc2_1784045601025.webp';
import imgLms from '@/assets/feat_lms_1784045627818.webp';
import imgAnalytics from '@/assets/feat_analytics_1784045655663.webp';

const bentoCells = [
  {
    title: 'private AI avatars',
    desc: 'Deploy custom AI teachers fine-tuned on your internal curriculum, available 24/7 for every learner.',
    className: 'bento-wide',
    bgImg: imgAvatars,
  },
  {
    title: 'SOC2 ready',
    desc: 'Enterprise-grade security and compliance built in from day one.',
    className: 'bento-square',
    bgImg: imgSoc2,
  },
  {
    title: 'LMS integration',
    desc: 'Connects directly with Canvas, Blackboard, and Google Workspace.',
    className: 'bento-square',
    bgImg: imgLms,
  },
  {
    title: 'real-time analytics',
    desc: 'Monitor engagement, learning outcomes, and AI usage across your entire organization.',
    className: 'bento-wide',
    bgImg: imgAnalytics,
  },
];

const audienceItems = [
  { Icon: GraduationCap, label: 'Schools & Universities' },
  { Icon: Buildings, label: 'Governments & NGOs' },
  { Icon: UserCircle, label: 'Corporate Learning' },
  { Icon: Plugs, label: 'EdTech Platforms' },
];

export default function EnterpriseFeatures() {
  return (
    <section id="features" className="ent-features section-spacing">
      <div className="container">
        {/* Section header */}
        <div className="ent-features-header">
          <h2 className="ent-features-title">
            everything you need to{' '}
            <span className="gradient-text">scale learning.</span>
          </h2>
          <p className="ent-features-desc">
            No more fragmented tools. Edvay Enterprise provides a unified
            infrastructure for modern education.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="ent-bento-grid">
          {bentoCells.map((cell, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`ent-bento-cell glass-card ${cell.className}`}
            >
              <div className="ent-bento-bg">
                <img src={(cell.bgImg as any).src || cell.bgImg} alt="" aria-hidden="true" loading="lazy" width={800} height={600} />
                <div className="ent-bento-overlay" />
              </div>
              <div className="ent-bento-content">
                <h3 className="ent-bento-cell-title">{cell.title}</h3>
                <p className="ent-bento-cell-desc">{cell.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Audience row */}
        <div className="ent-audience-row">
          <p className="ent-audience-label">Built for</p>
          <div className="ent-audience-items">
            {audienceItems.map((item, i) => (
              <motion.div
                key={i}
                className="ent-audience-chip"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
              >
                <item.Icon size={20} weight="duotone" />
                <span>{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
