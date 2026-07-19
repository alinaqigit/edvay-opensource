'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, Variants } from 'framer-motion';
import { Target, Brain, Wrench, Trophy, ChartBar, Fire, Shield, Clock } from '@phosphor-icons/react';
import AnimatedBear from '@/components/mascots/AnimatedBear';
import '@/styles/b2b.css';

// Double the array for seamless marquee scroll
const logos = [
  { name: 'Google', icon: '🔍' },
  { name: 'Stanford', icon: '🏛️' },
  { name: 'MIT', icon: '🎓' },
  { name: 'Microsoft', icon: '💻' },
  { name: 'Harvard', icon: '📚' },
  { name: 'NASA', icon: '🚀' },
  { name: 'Tesla', icon: '⚡' },
  { name: 'Oxford', icon: '🏰' },
  { name: 'Apple', icon: '🍎' },
  { name: 'Yale', icon: '🦁' },
];
const doubledLogos = [...logos, ...logos];

// 3D Avatar component matching buddies layout
interface Interactive3DAvatarProps {
  src: string;
  alt: string;
  delay: number;
  baseScale?: number;
  glowColor: string;
}

function Interactive3DAvatar({ src, alt, delay, baseScale = 1, glowColor }: Interactive3DAvatarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 120, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-15, 15]);
  const translateX = useTransform(smoothX, [-0.5, 0.5], [-30, 30]);
  const translateY = useTransform(smoothY, [-0.5, 0.5], [-30, 30]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) / window.innerWidth);
    mouseY.set((e.clientY - centerY) / window.innerHeight);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 1200,
        position: 'relative',
        width: '100%',
        maxWidth: '280px',
        margin: '0 auto',
        zIndex: 10,
        cursor: 'pointer'
      }}
      initial={{ opacity: 0, y: 60, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, scale: baseScale }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const }}
    >
      <motion.div 
        style={{
          position: 'absolute',
          inset: '10%',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${glowColor}60, transparent 70%)`,
          filter: 'blur(30px)',
          x: translateX,
          y: translateY,
          opacity: 0.4,
          zIndex: -1
        }}
      />
      <motion.div
        style={{
          rotateX,
          rotateY,
          x: translateX,
          y: translateY,
          transformStyle: 'preserve-3d'
        }}
        animate={{ y: ["-4%", "4%", "-4%"] }}
        transition={{ duration: 5, ease: "easeInOut", repeat: Infinity, repeatType: "loop" }}
        whileHover={{ scale: 1.05, transition: { type: 'spring', stiffness: 300, damping: 15 } }}
        whileTap={{ scale: 0.95 }}
      >
        <img
          src={src}
          alt={alt}
          width={640}
          height={640}
          loading="lazy"
          decoding="async"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            mixBlendMode: 'multiply',
            filter: `drop-shadow(0px 30px 50px ${glowColor}30)`
          }}
        />
      </motion.div>
    </motion.div>
  );
}

// B2B SVG Mockups
function LearningPathMockup() {
  return (
    <div className="b2b-dashboard-mock" style={{ minHeight: '340px', justifyContent: 'center' }}>
      <div className="mock-header">
        <span className="mock-title">ai learning path</span>
        <span className="mock-status-pill">active</span>
      </div>
      <div className="student-path-nodes" style={{ margin: 'auto 0' }}>
        <div className="student-node completed" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <div style={{ width: '4px', height: '24px', background: 'var(--color-b2b-mint-shadow)' }}></div>
        <div className="student-node active" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-b2b-sky-blue)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
        </div>
        <div style={{ width: '4px', height: '24px', background: 'var(--color-b2b-border)' }}></div>
        <div className="student-node locked" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-b2b-border)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
        </div>
      </div>
      <div style={{ textAlign: 'center', fontWeight: '800', fontSize: '0.95rem', fontFamily: 'var(--font-b2b-heading)', color: 'var(--color-b2b-slate)' }}>path completion: 60%</div>
    </div>
  );
}

function StreakLeaderboardMockup() {
  return (
    <div className="b2b-dashboard-mock" style={{ minHeight: '340px', gap: '1rem', justifyContent: 'center' }}>
      <div className="mock-header">
        <span className="mock-title">gamified progress</span>
        <span className="mock-status-pill" style={{ color: 'var(--color-b2b-coral)' }}>on fire</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: '0.5rem 0' }}>
        <svg width="44" height="44" viewBox="0 0 100 100">
          <path d="M50 90 C 20 90, 15 50, 45 20 C 40 40, 55 50, 60 40 C 75 55, 80 90, 50 90 Z" fill="var(--color-b2b-coral)" />
          <path d="M50 85 C 30 85, 30 60, 45 40 C 45 50, 55 60, 55 50 C 65 65, 65 85, 50 85 Z" fill="#FF9600" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-b2b-heading)', color: 'var(--color-b2b-slate)', lineHeight: '1.1' }}>30 days</span>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#888' }}>personal record!</span>
        </div>
      </div>
      <div style={{ borderTop: '2px solid var(--color-b2b-polar)', paddingTop: '0.75rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 12px', background: 'var(--color-b2b-polar)', borderRadius: '12px', fontSize: '0.85rem', fontWeight: 700 }}>
            <span>1. you (xp beast)</span>
            <span style={{ color: 'var(--color-b2b-mint)', fontWeight: 800 }}>1,420 xp</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 12px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: 700, opacity: 0.7 }}>
            <span>2. byte the cat</span>
            <span>1,200 xp</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LessonQuizMockup() {
  return (
    <div className="b2b-dashboard-mock" style={{ gap: '1.25rem' }}>
      <div className="mock-header">
        <span className="mock-title">lesson 3: loops</span>
        <span className="mock-status-pill">question 4</span>
      </div>
      <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-b2b-slate)', fontFamily: 'var(--font-b2b-heading)' }}>what does a "for loop" do?</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%' }}>
        <div style={{ padding: '12px 16px', border: '2px solid var(--color-b2b-border)', borderRadius: '16px', fontSize: '0.9rem', fontWeight: 700, background: 'var(--color-b2b-white)', fontFamily: 'var(--font-b2b-body)' }}>
          a) stops a program
        </div>
        <div style={{ padding: '12px 16px', border: '2px solid var(--color-b2b-sky-blue)', background: 'rgba(28, 176, 246, 0.08)', borderRadius: '16px', fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-b2b-sky-blue)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-b2b-body)' }}>
          <span>b) repeats a block of code</span>
          <span style={{ fontWeight: 800 }}>✓</span>
        </div>
        <div style={{ padding: '12px 16px', border: '2px solid var(--color-b2b-border)', borderRadius: '16px', fontSize: '0.9rem', fontWeight: 700, background: 'var(--color-b2b-white)', fontFamily: 'var(--font-b2b-body)' }}>
          c) declares a variable
        </div>
      </div>
      <button className="b2b-btn-mint" style={{ width: '100%', padding: '0.75rem 1.5rem', fontSize: '1rem', borderRadius: '16px' }}>check answer</button>
    </div>
  );
}

function MentorshipMockup() {
  return (
    <div className="b2b-dashboard-mock" style={{ minHeight: '340px', gap: '1.25rem', justifyContent: 'center' }}>
      <div className="mock-header">
        <span className="mock-title">1-on-1 mentor session</span>
        <span className="mock-status-pill" style={{ color: 'var(--color-b2b-mint)' }}>online</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--color-b2b-polar)', padding: '0.75rem', borderRadius: '20px' }}>
        <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'var(--color-b2b-purple)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-b2b-heading)', fontWeight: 800, fontSize: '1.25rem' }}>
          s
        </div>
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--color-b2b-slate)', fontFamily: 'var(--font-b2b-heading)' }}>sage the owl</div>
          <div style={{ fontSize: '0.75rem', color: '#777', fontWeight: 700 }}>senior code mentor</div>
        </div>
      </div>
      <div style={{ background: 'rgba(206, 130, 255, 0.08)', border: '2px dashed var(--color-b2b-purple)', padding: '1rem', borderRadius: '16px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-b2b-slate)', lineHeight: '1.45', textAlign: 'left' }}>
        "great job on that binary search tree implementation! your time complexity optimization looks perfect."
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', fontWeight: 700 }}>
        <span style={{ color: '#888' }}>next review: today 4:00 pm</span>
        <span style={{ color: 'var(--color-b2b-purple)' }}>★ 5.0 rated</span>
      </div>
    </div>
  );
}

function GlobalCommunityMockup() {
  return (
    <div className="b2b-dashboard-mock" style={{ minHeight: '340px', gap: '1rem', justifyContent: 'center' }}>
      <div className="mock-header">
        <span className="mock-title">global study groups</span>
        <span className="mock-status-pill">190+ countries</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%', margin: '0.5rem 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '8px 12px', border: '2px solid var(--color-b2b-polar)', borderRadius: '14px', textAlign: 'left' }}>
          <span style={{ fontSize: '1.5rem' }}>🇯🇵</span>
          <div style={{ flexGrow: 1 }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 800 }}>tokyo python hub</div>
            <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 600 }}>12 active now</div>
          </div>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-b2b-mint)' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '8px 12px', border: '2px solid var(--color-b2b-polar)', borderRadius: '14px', textAlign: 'left' }}>
          <span style={{ fontSize: '1.5rem' }}>🇧🇷</span>
          <div style={{ flexGrow: 1 }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 800 }}>rio dev group</div>
            <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 600 }}>8 active now</div>
          </div>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-b2b-mint)' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '8px 12px', border: '2px solid var(--color-b2b-polar)', borderRadius: '14px', textAlign: 'left' }}>
          <span style={{ fontSize: '1.5rem' }}>🇬🇧</span>
          <div style={{ flexGrow: 1 }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 800 }}>london data guild</div>
            <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 600 }}>15 active now</div>
          </div>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-b2b-mint)' }} />
        </div>
      </div>
    </div>
  );
}

export default function LandPage() {
  const rowVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main id="main-content" className="b2b-page">
      
      {/* 1. HERO SECTION */}
      <section className="b2b-hero" style={{ position: 'relative' }}>
        {/* Floating Background Icons */}
        <motion.div 
          style={{ position: 'absolute', top: '12%', left: '4%', color: 'white', opacity: 0.2 }}
          animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
            <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/>
          </svg>
        </motion.div>
        <motion.div 
          style={{ position: 'absolute', bottom: '18%', left: '6%', color: 'white', opacity: 0.2 }}
          animate={{ y: [0, 12, 0], rotate: [-8, 8, -8] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
          </svg>
        </motion.div>
        <motion.div 
          style={{ position: 'absolute', top: '20%', right: '7%', color: 'white', opacity: 0.2 }}
          animate={{ y: [0, -18, 0], rotate: [0, -20, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
            <path d="m15 5 4 4"/>
          </svg>
        </motion.div>
        <motion.div 
          style={{ position: 'absolute', bottom: '15%', right: '8%', color: 'white', opacity: 0.2 }}
          animate={{ y: [0, 15, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        >
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2v3M12 5c-1.5 0-3-1-4.5-1A4.5 4.5 0 0 0 3 8.5c0 4 3.5 9.5 9 12.5 5.5-3 9-8.5 9-12.5A4.5 4.5 0 0 0 16.5 4c-1.5 0-3 1-4.5 1Z"/>
          </svg>
        </motion.div>

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="b2b-hero-content" style={{ gridTemplateColumns: '1fr', textAlign: 'center', maxWidth: '850px', margin: '0 auto' }}>
            <motion.div 
              className="b2b-hero-text"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
            >
              {/* Hero STACK DISCIPLINE: 4 elements max */}
              {/* 1. Eyebrow */}
              <div style={{ 
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem', 
                padding: '0.4rem 1.2rem', borderRadius: '100px', 
                backgroundColor: 'rgba(255, 255, 255, 0.15)', border: '1px solid rgba(255, 255, 255, 0.25)', 
                fontSize: '0.85rem', fontWeight: 800, color: 'white', textTransform: 'lowercase',
                marginBottom: '1.5rem', letterSpacing: '0.03em', fontFamily: 'var(--font-b2b-heading)'
              }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'white' }} />
                new: ai learning paths
              </div>

              {/* 2. Headline */}
              <h1>master any skill, <span style={{ color: '#FFB03B' }}>the fun way!</span></h1>

              {/* 3. Subtext (Max 20 words) */}
              <p style={{ margin: '0 auto 2rem auto', maxWidth: '600px' }}>interactive courses, AI-powered paths, and a gamified experience. learning has never been this rewarding.</p>

              {/* 4. Action buttons */}
              <div className="b2b-hero-actions" style={{ display: 'flex', gap: '1.25rem', marginTop: '2rem', justifyContent: 'center' }}>
                <a 
                  href="#cta" 
                  className="b2b-btn-mint"
                >
                  get started free
                </a>
                <a 
                  href="#how" 
                  className="b2b-btn-coral"
                  style={{ backgroundColor: 'white', color: 'var(--color-b2b-slate)', borderBottomColor: 'var(--color-b2b-border)' }}
                >
                  watch demo
                </a>
              </div>

              {/* Stats strip below hero stack */}
              <div className="hero-stats" style={{ display: 'flex', gap: '2.5rem', marginTop: '3.5rem', borderTop: '2px solid rgba(255, 255, 255, 0.2)', paddingTop: '2rem', justifyContent: 'center' }}>
                <div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-b2b-heading)' }}>1-Word</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, opacity: 0.8 }}>Topic Searching.</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-b2b-heading)' }}>1:1</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, opacity: 0.8 }}>Matches How You Learn</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-b2b-heading)' }}>100%</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, opacity: 0.8 }}>Answers Made Just for You</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. LOGO WALL */}
      <section className="logo-wall" style={{ borderBottom: '2px solid var(--color-b2b-border)', background: 'var(--color-b2b-white)', padding: '3.5rem 0' }}>
        <div className="container">
          <p className="logo-wall-label" style={{ fontFamily: 'var(--font-b2b-heading)', fontSize: '0.95rem', fontWeight: 800, color: '#888', textTransform: 'lowercase', marginBottom: '2rem' }}>
            trusted by learners at leading institutions
          </p>
        </div>
        <div className="logo-wall-overflow">
          <div className="logo-wall-track" style={{ gap: '3.5rem' }}>
            {doubledLogos.map((logo, i) => (
              <div key={`${logo.name}-${i}`} className="logo-wall-item" style={{ fontFamily: 'var(--font-b2b-heading)', fontWeight: 800, textTransform: 'lowercase', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#666', opacity: 0.8 }}>
                <span style={{ fontSize: '1.5rem' }}>{logo.icon}</span>
                {logo.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURES LIST (Zigzag Alternate structure from schools, broken after 2 rows) */}
      <section className="b2b-features-list" id="features">
        <div className="container">
          
          {/* Feature 1: AI Learning Paths (Text Left, Visual Right) */}
          <motion.div 
            className="b2b-feature-row"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={rowVariants}
            style={{ marginBottom: '8rem' }}
          >
            <div className="b2b-feature-text">
              <h2>ai learning paths</h2>
              <p>
                personalized curricula generated by AI that adapt to your pace, strengths, and learning style in real time.
              </p>
            </div>
            <div className="b2b-feature-visual">
              <div className="b2b-animate-bounce">
                <LearningPathMockup />
              </div>
            </div>
          </motion.div>

          {/* Feature 2: Gamified Progress (Visual Left, Text Right) */}
          <motion.div 
            className="b2b-feature-row reversed"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={rowVariants}
            style={{ marginBottom: '8rem' }}
          >
            <div className="b2b-feature-text">
              <h2>gamified progress</h2>
              <p>
                earn XP, unlock achievements, and compete on leaderboards. learning has never been this rewarding.
              </p>
            </div>
            <div className="b2b-feature-visual">
              <div className="b2b-animate-bounce">
                <StreakLeaderboardMockup />
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Feature 3: Interactive Lessons - FULL WIDTH BREAK (avoids consecutive zigzag rule violation) */}
      <section className="b2b-features-list" style={{ padding: '6rem 0', borderTop: '2px solid var(--color-b2b-border)', borderBottom: '2px solid var(--color-b2b-border)', backgroundColor: 'var(--color-b2b-polar)' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ marginBottom: '4rem' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800 }}>interactive lessons</h2>
            <p style={{ maxWidth: '600px', margin: '1rem auto 0', fontSize: '1.1rem', color: '#666' }}>
              go beyond videos with hands-on exercises, live quizzes, coding sandboxes, and collaborative projects.
            </p>
          </div>
          <div style={{ width: '100%', maxWidth: '480px' }}>
            <div className="b2b-animate-bounce">
              <LessonQuizMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Resume features list */}
      <section className="b2b-features-list">
        <div className="container">

          {/* Feature 4: Expert Mentorship (Text Left, Visual Right) */}
          <motion.div 
            className="b2b-feature-row"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={rowVariants}
            style={{ margin: '8rem 0' }}
          >
            <div className="b2b-feature-text">
              <h2>expert mentorship</h2>
              <p>
                connect with industry professionals for 1-on-1 guidance, code reviews, and career coaching sessions.
              </p>
            </div>
            <div className="b2b-feature-visual">
              <div className="b2b-animate-bounce">
                <MentorshipMockup />
              </div>
            </div>
          </motion.div>

          {/* Feature 5: Global Community (Visual Left, Text Right) */}
          <motion.div 
            className="b2b-feature-row reversed"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={rowVariants}
            style={{ marginBottom: '4rem' }}
          >
            <div className="b2b-feature-text">
              <h2>global community</h2>
              <p>
                join study groups, participate in hackathons, and collaborate with learners from 190+ countries worldwide.
              </p>
            </div>
            <div className="b2b-feature-visual">
              <div className="b2b-animate-bounce">
                <GlobalCommunityMockup />
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 4. STUDY BUDDIES SECTION */}
      <section className="b2b-features-list" id="buddies" style={{ borderTop: '2px solid var(--color-b2b-border)', padding: '7rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800 }}>meet your study buddies</h2>
            <p style={{ maxWidth: '600px', margin: '1rem auto 0', fontSize: '1.1rem', color: '#666' }}>
              hover and interact with our high-end avatars. each one brings a unique learning style and personality.
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '3rem',
            alignItems: 'start'
          }}>
            {/* Owl */}
            <div className="b2b-card" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Interactive3DAvatar 
                src="/images/3d-owl.webp" 
                alt="sage the owl" 
                delay={0} 
                glowColor="var(--color-b2b-mint)"
              />
              <h3 style={{ fontSize: '1.35rem', marginTop: '1rem' }}>sage the owl</h3>
              <span style={{ color: 'var(--color-b2b-mint)', fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>your wise guide</span>
              <p style={{ fontSize: '0.95rem', margin: 0 }}>patient mentor who breaks down complex topics into bite-sized interactive lessons.</p>
            </div>

            {/* Bear (Interactive Component) */}
            <div className="b2b-card" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1rem', minHeight: '430px' }}>
              <div style={{ height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AnimatedBear size={180} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginTop: '1.25rem' }}>barnaby the bear</h3>
              <span style={{ color: '#FF9600', fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>interactive companion</span>
              <p style={{ fontSize: '0.95rem', margin: 0 }}>built entirely with vector physics to cheer you on as you pass assignments.</p>
            </div>

            {/* Cat */}
            <div className="b2b-card" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Interactive3DAvatar 
                src="/images/3d-cat.webp"
                alt="byte the cat" 
                delay={0.15} 
                glowColor="var(--color-b2b-purple)"
              />
              <h3 style={{ fontSize: '1.35rem', marginTop: '1rem' }}>byte the cat</h3>
              <span style={{ color: 'var(--color-b2b-purple)', fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>tech whiz</span>
              <p style={{ fontSize: '0.95rem', margin: 0 }}>your coding companion who turns algorithms and logic into a playful game.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS SECTION */}
      <section className="b2b-features-list" id="how" style={{ backgroundColor: 'var(--color-b2b-polar)', borderTop: '2px solid var(--color-b2b-border)', padding: '7rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
            <h2>four steps to mastery</h2>
            <p style={{ maxWidth: '600px', margin: '1rem auto 0' }}>from signup to certification in a seamless, engaging journey.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
            {/* Step 1 */}
            <motion.div className="b2b-card" whileHover={{ y: -8 }} style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-b2b-heading)', opacity: 0.15 }}>01</div>
              <div style={{ width: '48px', height: '48px', borderRadius: '16px', backgroundColor: 'rgba(88, 204, 2, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-b2b-mint)' }}>
                <Target size={24} weight="bold" />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginTop: '1rem' }}>choose your path</h3>
              <p style={{ fontSize: '0.95rem', margin: 0 }}>pick from 500+ courses across coding, design, data science, and business.</p>
            </motion.div>
            
            {/* Step 2 */}
            <motion.div className="b2b-card" whileHover={{ y: -8 }} style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-b2b-heading)', opacity: 0.15 }}>02</div>
              <div style={{ width: '48px', height: '48px', borderRadius: '16px', backgroundColor: 'rgba(28, 176, 246, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-b2b-sky-blue)' }}>
                <Brain size={24} weight="bold" />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginTop: '1rem' }}>learn your way</h3>
              <p style={{ fontSize: '0.95rem', margin: 0 }}>AI adjusts lesson difficulty, pacing, and format based on how you learn best.</p>
            </motion.div>

            {/* Step 3 */}
            <motion.div className="b2b-card" whileHover={{ y: -8 }} style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-b2b-heading)', opacity: 0.15 }}>03</div>
              <div style={{ width: '48px', height: '48px', borderRadius: '16px', backgroundColor: 'rgba(255, 150, 0, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FF9600' }}>
                <Wrench size={24} weight="bold" />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginTop: '1rem' }}>practice and build</h3>
              <p style={{ fontSize: '0.95rem', margin: 0 }}>apply skills with real projects, coding challenges, and peer reviews.</p>
            </motion.div>

            {/* Step 4 */}
            <motion.div className="b2b-card" whileHover={{ y: -8 }} style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-b2b-heading)', opacity: 0.15 }}>04</div>
              <div style={{ width: '48px', height: '48px', borderRadius: '16px', backgroundColor: 'rgba(255, 75, 75, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-b2b-coral)' }}>
                <Trophy size={24} weight="bold" />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginTop: '1rem' }}>get certified</h3>
              <p style={{ fontSize: '0.95rem', margin: 0 }}>earn verified certificates recognized by leading employers worldwide.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. DASHBOARD PREVIEW SECTION */}
      <section className="b2b-features-list" id="dashboard" style={{ borderTop: '2px solid var(--color-b2b-border)', padding: '7rem 0' }}>
        <div className="container">
          <div className="b2b-feature-row">
            
            {/* Left: Widgets Cluster */}
            <div className="b2b-feature-visual" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', maxWidth: '440px', margin: '0 auto' }}>
              {/* Widget 1: Streak */}
              <motion.div 
                className="b2b-card" 
                style={{ padding: '1.25rem 1.75rem', display: 'flex', alignItems: 'center', gap: '1.25rem', borderTop: '4px solid var(--color-b2b-coral)', width: '100%' }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span style={{ fontSize: '2rem' }}>🔥</span>
                <div style={{ textAlign: 'left' }}>
                  <h4 style={{ fontFamily: 'var(--font-b2b-heading)', fontWeight: 800, textTransform: 'lowercase', margin: 0, fontSize: '1.1rem' }}>30 day streak!</h4>
                  <p style={{ fontSize: '0.85rem', margin: 0, opacity: 0.7 }}>you're on fire</p>
                </div>
              </motion.div>

              {/* Widget 2: Chart */}
              <motion.div 
                className="b2b-card" 
                style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid var(--color-b2b-sky-blue)', width: 'fit-content', alignSelf: 'center' }}
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <div style={{ display: 'flex', alignItems: 'end', gap: '10px', height: '60px', width: '130px', justifyContent: 'center' }}>
                  <div style={{ width: '10px', height: '30px', backgroundColor: 'var(--color-b2b-coral)', borderRadius: '6px' }} />
                  <div style={{ width: '10px', height: '45px', backgroundColor: '#FF9600', borderRadius: '6px' }} />
                  <div style={{ width: '10px', height: '20px', backgroundColor: 'var(--color-b2b-sky-blue)', borderRadius: '6px' }} />
                  <div style={{ width: '10px', height: '60px', backgroundColor: 'var(--color-b2b-mint)', borderRadius: '6px' }} />
                  <div style={{ width: '10px', height: '40px', backgroundColor: 'var(--color-b2b-purple)', borderRadius: '6px' }} />
                </div>
              </motion.div>

              {/* Widget 3: Badge */}
              <motion.div 
                className="b2b-card" 
                style={{ padding: '1.25rem 1.75rem', display: 'flex', alignItems: 'center', gap: '1.25rem', borderTop: '4px solid var(--color-b2b-mint)', width: '100%' }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <span style={{ fontSize: '2rem' }}>🏅</span>
                <div style={{ textAlign: 'left' }}>
                  <h4 style={{ fontFamily: 'var(--font-b2b-heading)', fontWeight: 800, textTransform: 'lowercase', margin: 0, fontSize: '1.1rem' }}>master badge</h4>
                  <p style={{ fontSize: '0.85rem', margin: 0, opacity: 0.7 }}>unlocked today</p>
                </div>
              </motion.div>
            </div>

            {/* Right: Text + Bento */}
            <div className="b2b-feature-text" style={{ textAlign: 'left' }}>
              <h2>your progress, visualized</h2>
              <p style={{ marginBottom: '2.5rem' }}>
                stay motivated with gamified trackers. monitor stats, streak records, badges, and learning reports inside your account.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                <div className="b2b-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', borderBottom: '4px solid var(--color-b2b-border)' }}>
                  <div style={{ color: 'var(--color-b2b-mint)' }}><ChartBar size={24} weight="bold" /></div>
                  <h4 style={{ fontFamily: 'var(--font-b2b-heading)', fontWeight: 800, textTransform: 'lowercase', margin: 0, fontSize: '1.05rem' }}>visual analytics</h4>
                </div>
                <div className="b2b-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', borderBottom: '4px solid var(--color-b2b-border)' }}>
                  <div style={{ color: 'var(--color-b2b-coral)' }}><Fire size={24} weight="bold" /></div>
                  <h4 style={{ fontFamily: 'var(--font-b2b-heading)', fontWeight: 800, textTransform: 'lowercase', margin: 0, fontSize: '1.05rem' }}>keep your streak</h4>
                </div>
                <div className="b2b-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', borderBottom: '4px solid var(--color-b2b-border)' }}>
                  <div style={{ color: 'var(--color-b2b-purple)' }}><Shield size={24} weight="bold" /></div>
                  <h4 style={{ fontFamily: 'var(--font-b2b-heading)', fontWeight: 800, textTransform: 'lowercase', margin: 0, fontSize: '1.05rem' }}>collect badges</h4>
                </div>
                <div className="b2b-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', borderBottom: '4px solid var(--color-b2b-border)' }}>
                  <div style={{ color: 'var(--color-b2b-sky-blue)' }}><Clock size={24} weight="bold" /></div>
                  <h4 style={{ fontFamily: 'var(--font-b2b-heading)', fontWeight: 800, textTransform: 'lowercase', margin: 0, fontSize: '1.05rem' }}>smart reminders</h4>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION */}
      <section className="b2b-testimonials" id="testimonials">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2>loved by millions</h2>
          </div>
          
          <div className="b2b-testimonials-grid">
            <motion.div 
              className="b2b-testimonial-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
            >
              <p className="b2b-quote">"edvay completely changed how I study. the AI paths saved me months of aimless searching for the right courses."</p>
              <div className="b2b-author-wrapper">
                <div className="b2b-avatar-img" style={{ backgroundColor: 'var(--color-b2b-sky-blue)' }}>s</div>
                <div className="b2b-author-info">
                  <strong>sarah kim</strong>
                  <span>software engineer, google</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="b2b-testimonial-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.15 }}
            >
              <p className="b2b-quote">"the gamification is addictive in the best way. my 30-day streak is my proudest achievement this year."</p>
              <div className="b2b-author-wrapper">
                <div className="b2b-avatar-img" style={{ backgroundColor: 'var(--color-b2b-mint)' }}>j</div>
                <div className="b2b-author-info">
                  <strong>james rodriguez</strong>
                  <span>data scientist, meta</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="b2b-testimonial-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.3 }}
            >
              <p className="b2b-quote">"as an educator, I recommend edvay to all my students. the interactive lessons are second to none."</p>
              <div className="b2b-author-wrapper">
                <div className="b2b-avatar-img" style={{ backgroundColor: 'var(--color-b2b-coral)' }}>a</div>
                <div className="b2b-author-info">
                  <strong>prof. aisha patel</strong>
                  <span>computer science, stanford</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====== DUOLINGO-STYLE FOOTER ====== */}

      {/* ZONE 1: Pre-Footer CTA with Floating Icons */}
      <section className="land-footer-cta" id="cta">
        {/* Floating Gamification Icons */}
        <div className="land-footer-icons-field">
          {/* Icon 1: Coin Stack */}
          <motion.div
            className="land-footer-floating-icon"
            style={{ top: '8%', left: '8%' }}
            animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg width="64" height="64" viewBox="0 0 100 100">
              <ellipse cx="50" cy="65" rx="32" ry="10" fill="#E5A100" />
              <ellipse cx="50" cy="60" rx="32" ry="10" fill="#FFC800" />
              <ellipse cx="50" cy="55" rx="32" ry="10" fill="#E5A100" />
              <ellipse cx="50" cy="50" rx="32" ry="10" fill="#FFDE00" />
              <ellipse cx="50" cy="45" rx="32" ry="10" fill="#E5A100" />
              <ellipse cx="50" cy="40" rx="32" ry="10" fill="#FFC800" />
            </svg>
          </motion.div>

          {/* Icon 2: Gem Diamond */}
          <motion.div
            className="land-footer-floating-icon"
            style={{ top: '12%', right: '10%' }}
            animate={{ y: [0, -18, 0], rotate: [-5, 10, -5] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          >
            <svg width="56" height="56" viewBox="0 0 100 100">
              <polygon points="50,10 85,40 50,90 15,40" fill="#1CB0F6" />
              <polygon points="50,10 85,40 50,45 15,40" fill="#49C0F8" opacity="0.7" />
              <polygon points="50,45 85,40 50,90" fill="#0E8AC4" opacity="0.5" />
            </svg>
          </motion.div>

          {/* Icon 3: Heart */}
          <motion.div
            className="land-footer-floating-icon"
            style={{ bottom: '22%', left: '5%' }}
            animate={{ y: [0, 12, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          >
            <svg width="52" height="52" viewBox="0 0 100 100">
              <path d="M50 85 L20 55 A20 20 0 0 1 50 25 A20 20 0 0 1 80 55 Z" fill="#FF4B4B" />
              <path d="M50 75 L28 52 A15 15 0 0 1 50 32 A15 15 0 0 1 72 52 Z" fill="#FF6B6B" opacity="0.4" />
            </svg>
          </motion.div>

          {/* Icon 4: Fire Streak */}
          <motion.div
            className="land-footer-floating-icon"
            style={{ bottom: '18%', right: '7%' }}
            animate={{ y: [0, -16, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          >
            <svg width="52" height="60" viewBox="0 0 100 120">
              <path d="M50 110 C 15 110, 10 60, 42 25 C 38 50, 52 60, 58 48 C 78 68, 85 110, 50 110 Z" fill="#FF9600" />
              <path d="M50 105 C 25 105, 25 70, 42 40 C 42 55, 55 65, 55 55 C 70 75, 72 105, 50 105 Z" fill="#FFC800" />
              <path d="M50 100 C 35 100, 35 80, 45 60 C 45 70, 55 75, 55 68 C 62 82, 62 100, 50 100 Z" fill="#FFDE00" />
            </svg>
          </motion.div>

          {/* Icon 5: Trophy */}
          <motion.div
            className="land-footer-floating-icon"
            style={{ top: '35%', left: '3%' }}
            animate={{ y: [0, 10, 0], rotate: [-5, 5, -5] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <svg width="50" height="50" viewBox="0 0 100 100">
              <rect x="35" y="70" width="30" height="8" rx="2" fill="#E5A100" />
              <rect x="30" y="78" width="40" height="6" rx="2" fill="#FFC800" />
              <rect x="42" y="60" width="16" height="14" rx="2" fill="#E5A100" />
              <path d="M30 20 h40 v25 q0 20 -20 25 q-20 -5 -20 -25 Z" fill="#FFC800" />
              <path d="M30 20 h40 v25 q0 20 -20 25 q-20 -5 -20 -25 Z" fill="#FFDE00" opacity="0.5" />
              <path d="M30 25 Q15 30, 18 50 Q20 55, 30 48" fill="#FFC800" />
              <path d="M70 25 Q85 30, 82 50 Q80 55, 70 48" fill="#FFC800" />
            </svg>
          </motion.div>

          {/* Icon 6: Star */}
          <motion.div
            className="land-footer-floating-icon"
            style={{ top: '5%', left: '40%' }}
            animate={{ y: [0, -10, 0], rotate: [0, 15, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          >
            <svg width="44" height="44" viewBox="0 0 100 100">
              <polygon points="50,8 62,38 95,38 68,58 78,90 50,70 22,90 32,58 5,38 38,38" fill="#FFC800" />
              <polygon points="50,18 58,38 80,38 62,52 70,78 50,62 30,78 38,52 20,38 42,38" fill="#FFDE00" opacity="0.6" />
            </svg>
          </motion.div>

          {/* Icon 7: Clock/Timer */}
          <motion.div
            className="land-footer-floating-icon"
            style={{ top: '40%', right: '4%' }}
            animate={{ y: [0, -12, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
          >
            <svg width="48" height="48" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="#CE82FF" />
              <circle cx="50" cy="50" r="34" fill="#DDA0FF" />
              <circle cx="50" cy="50" r="30" fill="white" />
              <line x1="50" y1="50" x2="50" y2="28" stroke="#CE82FF" strokeWidth="4" strokeLinecap="round" />
              <line x1="50" y1="50" x2="65" y2="50" stroke="#CE82FF" strokeWidth="3" strokeLinecap="round" />
              <circle cx="50" cy="50" r="3" fill="#CE82FF" />
            </svg>
          </motion.div>

          {/* Icon 8: Checkmark Badge */}
          <motion.div
            className="land-footer-floating-icon"
            style={{ bottom: '8%', left: '35%' }}
            animate={{ y: [0, 8, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          >
            <svg width="46" height="46" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="#58CC02" />
              <circle cx="50" cy="50" r="32" fill="#6EE018" />
              <polyline points="30,52 45,66 72,36" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
        </div>

        {/* CTA Content */}
        <div className="container">
          <div className="land-footer-cta-inner">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
            >
              master any skill with edvay
            </motion.h2>

            {/* Phone Bezel with AnimatedBear */}
            <motion.div
              className="land-footer-phone-bezel"
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] as const }}
            >
              <div className="land-footer-phone-bezel-inner">
                <AnimatedBear size={150} externalState="cheer" />
              </div>
            </motion.div>

            <motion.a
              href="#"
              className="b2b-btn-mint land-cta-btn"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              get started
            </motion.a>
          </div>
        </div>
      </section>

      {/* ZONE 2: Rolling Green Hills SVG Transition */}
      <div className="land-footer-hills">
        {/* Hill Layer 1: Lightest green */}
        <div className="land-hill-layer land-hill-1">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,80 C180,20 360,100 540,60 C720,20 900,90 1080,50 C1200,30 1320,70 1440,40 L1440,120 L0,120 Z" fill="#89E219" />
          </svg>
        </div>

        {/* Hill Layer 2: Medium green */}
        <div className="land-hill-layer land-hill-2">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,60 C200,10 400,80 600,40 C800,0 1000,70 1200,30 C1320,10 1400,50 1440,25 L1440,100 L0,100 Z" fill="#6CC200" />
          </svg>
        </div>

        {/* Hill Layer 3: Darkest green (matches footer) */}
        <div className="land-hill-layer land-hill-3">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,50 C240,15 480,65 720,30 C960,0 1200,50 1440,20 L1440,80 L0,80 Z" fill="#58A700" />
          </svg>
        </div>
      </div>

      {/* ZONE 3: Solid Green Footer Bar */}
      <footer className="land-footer-bar">
        <div className="land-footer-bar-inner">
          
          {/* Multi-Column Links */}
          <div className="land-footer-columns">
            {/* Brand Column */}
            <div className="land-footer-brand">
              <h3>edvay</h3>
              <p>the fun, effective way to master any skill. learn. play. grow.</p>
              
              {/* App Store Badges */}
              <div className="land-footer-badges">
                <a href="#" className="land-footer-badge">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 21.99 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 21.99C7.79 22.03 6.8 20.68 5.96 19.47C4.25 16.99 2.97 12.5 4.7 9.44C5.56 7.92 7.13 6.96 8.82 6.94C10.1 6.92 11.31 7.82 12.12 7.82C12.93 7.82 14.38 6.74 15.91 6.9C16.54 6.92 18.33 7.15 19.45 8.83C19.36 8.89 17.12 10.19 17.14 12.94C17.17 16.22 20 17.24 20.03 17.25C20 17.31 19.56 18.87 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z"/>
                  </svg>
                  app store
                </a>
                <a href="#" className="land-footer-badge">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-1.903l2.028 1.178c.565.329.838.804.838 1.018s-.273.69-.838 1.018l-2.468 1.433-2.554-2.554 2.994-3.093zM5.864 3.463L16.8 9.795l-2.302 2.302-8.634-8.634z"/>
                  </svg>
                  google play
                </a>
              </div>
            </div>

            {/* Product Column */}
            <div className="land-footer-col">
              <h4>product</h4>
              <ul>
                <li><a href="#features">courses</a></li>
                <li><a href="#how">how it works</a></li>
                <li><a href="#">pricing</a></li>
                <li><a href="#">certifications</a></li>
                <li><a href="/b2b">for enterprise</a></li>
              </ul>
            </div>

            {/* Company Column */}
            <div className="land-footer-col">
              <h4>company</h4>
              <ul>
                <li><a href="#">about us</a></li>
                <li><a href="#">careers</a></li>
                <li><a href="#">blog</a></li>
                <li><a href="#">press</a></li>
                <li><a href="#">investors</a></li>
              </ul>
            </div>

            {/* Community Column */}
            <div className="land-footer-col">
              <h4>community</h4>
              <ul>
                <li><a href="#">forums</a></li>
                <li><a href="#">events</a></li>
                <li><a href="#">discord</a></li>
                <li><a href="#">ambassadors</a></li>
                <li><a href="#">refer a friend</a></li>
              </ul>
            </div>
          </div>

          {/* Social Icons */}
          <div className="land-footer-social">
            {/* Twitter/X */}
            <a href="#" aria-label="Twitter">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            {/* Instagram */}
            <a href="#" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
            {/* YouTube */}
            <a href="#" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
            {/* TikTok */}
            <a href="#" aria-label="TikTok">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
              </svg>
            </a>
          </div>

          {/* Copyright */}
          <div className="land-footer-copyright">
            © {new Date().getFullYear()} edvay inc. all rights reserved. · <a href="#" style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none' }}>privacy policy</a> · <a href="#" style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none' }}>terms of service</a>
          </div>

        </div>
      </footer>

    </main>
  );
}
