'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import { Users, Translate, Globe, BookOpen, Brain, Trophy, Rocket, ShieldCheck } from '@phosphor-icons/react';
import AnimatedBear from '@/components/mascots/AnimatedBear';

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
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

export default function About() {
  const stats = [
    {
      icon: <Users size={32} weight="duotone" className="text-emerald-500" style={{ color: '#58CC02' }} />,
      number: '50k+',
      label: 'active learners',
      desc: 'students around the globe choosing Edvay to supercharge their learning.',
    },
    {
      icon: <Translate size={32} weight="duotone" className="text-sky-500" style={{ color: '#1CB0F6' }} />,
      number: '100+',
      label: 'languages supported',
      desc: 'learning paths localized to match voice input/output in over 100 languages.',
    },
    {
      icon: <Globe size={32} weight="duotone" className="text-orange-500" style={{ color: '#FF9600' }} />,
      number: '190+',
      label: 'countries represented',
      desc: 'connecting a truly global community of curious learners and creators.',
    },
    {
      icon: <BookOpen size={32} weight="duotone" className="text-rose-500" style={{ color: '#FF4B4B' }} />,
      number: '500+',
      label: 'courses available',
      desc: 'comprehensive courses spanning engineering, sciences, design, and history.',
    },
  ];

  const pillars = [
    {
      icon: <Brain size={24} weight="bold" style={{ color: '#58CC02' }} />,
      title: 'Hyper-Personalization',
      desc: 'No two brains learn the same way. Our AI-driven engine dynamically adjusts explanations, pacing, and feedback to align with your unique speed and cognitive style.',
    },
    {
      icon: <Trophy size={24} weight="bold" style={{ color: '#FF9600' }} />,
      title: 'Gamified Experience',
      desc: 'We believe learning should be a rewarding adventure. Accumulate XP, advance through modular levels, and compete in friendly challenges that keep you motivated.',
    },
    {
      icon: <Rocket size={24} weight="bold" style={{ color: '#1CB0F6' }} />,
      title: 'Active Learning',
      desc: 'Passive watching is outdated. Master concepts through interactive coding sandboxes, collaborative labs, live quizzes, and real-time concept mapping.',
    },
    {
      icon: <ShieldCheck size={24} weight="bold" style={{ color: '#CE82FF' }} />,
      title: 'Universal Access',
      desc: 'High-quality education is a fundamental human right. We break down geographical and financial barriers, making world-class private AI tutoring accessible everywhere.',
    },
  ];

  return (
    <main id="main-content" style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', paddingTop: '100px', backgroundColor: '#FFFFFF' }}>
      {/* Background Orbs & Grid lines */}
      <div className="hero-bg-orbs">
        <div className="hero-orb hero-orb-1" style={{ top: '-10%', right: '-10%' }} />
        <div className="hero-orb hero-orb-2" style={{ bottom: '-10%', left: '-10%' }} />
        <div className="hero-orb hero-orb-3" style={{ top: '40%', left: '45%', opacity: 0.15 }} />
      </div>
      <div className="hero-grid" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        
        {/* HERO SECTION */}
        <motion.section 
          style={{ textAlign: 'center', padding: '4rem 0 2rem', maxWidth: '800px', margin: '0 auto' }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            style={{ 
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', 
              fontWeight: 800, 
              letterSpacing: '-0.02em', 
              marginBottom: '1.5rem', 
              color: 'var(--color-text-primary)' 
            }}
            variants={itemVariants}
          >
            our mission is to make learning{' '}
            <span className="gradient-text">the fun way!</span>
          </motion.h1>

          <motion.p 
            style={{ 
              fontSize: '1.25rem', 
              lineHeight: 1.6, 
              color: 'var(--color-text-secondary)',
              maxWidth: '650px',
              margin: '0 auto 3rem auto'
            }}
            variants={itemVariants}
          >
            reimagining education through artificial intelligence. we build smart, interactive tools that adapt to you, making world-class private tutoring accessible to everyone.
          </motion.p>
        </motion.section>

        {/* MASCOT & STORY SECTION */}
        <section style={{ padding: '2rem 0 4rem' }}>
          <div className="glass-card" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', padding: '3.5rem var(--container-padding)', alignItems: 'center' }}>
            <style jsx>{`
              @media (min-width: 900px) {
                .story-grid {
                  grid-template-columns: 320px 1fr !important;
                }
              }
            `}</style>
            <div className="story-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', alignItems: 'center' }}>
              
              {/* Mascot side */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <AnimatedBear size={240} />
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: 600, marginTop: '0.5rem', textTransform: 'lowercase' }}>
                  hover or click Barnaby! 🐻
                </span>
              </div>

              {/* Story Side */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>
                  why we built <span className="gradient-text">Edvay</span>
                </h2>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.05rem', lineHeight: 1.7 }}>
                  Traditional education is designed around the average student—but nobody is truly average. Every individual possesses different speeds of comprehension, background knowledge, and core strengths. In a one-size-fits-all classroom, learners often get left behind or grow bored.
                </p>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.05rem', lineHeight: 1.7 }}>
                  We started Edvay to break this mold. By fusing advanced artificial intelligence with modern pedagogical design, we created a platform that learns you. Edvay simulates the interaction of having a dedicated, hyper-observant private tutor who knows exactly when to simplify, when to challenge, and how to keep you completely engaged.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* PILLARS SECTION */}
        <section style={{ padding: '4rem 0' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--color-text-primary)' }}>
              our core pillars
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem', fontSize: '1.1rem' }}>
              the foundation of our approach to modern learning
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {pillars.map((pillar, idx) => (
              <div 
                key={idx} 
                className="glass-card" 
                style={{ 
                  padding: '2.25rem', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '1rem',
                  transition: 'transform 0.3s ease, border-color 0.3s ease',
                  borderWidth: '2px'
                }}
              >
                <div style={{ 
                  width: '44px', 
                  height: '44px', 
                  borderRadius: '12px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  background: 'rgba(0, 0, 0, 0.03)'
                }}>
                  {pillar.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-primary)', textTransform: 'lowercase' }}>
                  {pillar.title}
                </h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* STATS SECTION */}
        <section style={{ padding: '4rem 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className="glass-card" 
                style={{ 
                  padding: '2rem', 
                  textAlign: 'center', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  gap: '0.75rem' 
                }}
              >
                {stat.icon}
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-text-primary)' }}>
                  {stat.number}
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text-secondary)', textTransform: 'lowercase' }}>
                  {stat.label}
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.5, marginTop: '0.25rem' }}>
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA PRE-FOOTER */}
        <section style={{ padding: '5rem 0 8rem', textAlign: 'center' }}>
          <div className="glass-card" style={{ padding: '4rem var(--container-padding)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', maxWidth: '900px', margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: 'var(--color-text-primary)' }}>
              ready to master new skills?
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', maxWidth: '500px', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
              join thousands of students and build your personalized learning path today.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link href="/signup" className="btn-primary btn-large">
                get started free
              </Link>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
