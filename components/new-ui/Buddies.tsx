"use client";
import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedBear from './AnimatedBear';

gsap.registerPlugin(ScrollTrigger);

interface Interactive3DAvatarProps {
  src: string;
  alt: string;
  delay: number;
  baseScale?: number;
  glowColor: string;
}

// High-end interactive 3D avatar with Duolingo-style physics
function Interactive3DAvatar({ src, alt, delay, baseScale = 1, glowColor }: Interactive3DAvatarProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Motion values for cursor tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring physics for that premium bouncy feel
  const springConfig = { damping: 20, stiffness: 120, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // 3D Transforms based on mouse position
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-15, 15]);
  const translateX = useTransform(smoothX, [-0.5, 0.5], [-30, 30]);
  const translateY = useTransform(smoothY, [-0.5, 0.5], [-30, 30]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Normalized distance from center (-0.5 to 0.5 roughly)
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
        maxWidth: '320px',
        margin: '0 auto',
        zIndex: 10,
        cursor: 'pointer'
      }}
      initial={{ opacity: 0, y: 60, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, scale: baseScale }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Background glow reacting to hover */}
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
        // Constant ambient floating animation
        animate={{
          y: ["-4%", "4%", "-4%"],
        }}
        transition={{
          duration: 5,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop"
        }}
        whileHover={{
          scale: 1.05,
          transition: { type: 'spring', stiffness: 300, damping: 15 }
        }}
        whileTap={{ scale: 0.95 }}
      >
        <img
          src={src}
          alt={alt}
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

interface BuddyItem {
  name: string;
  role: string;
  color: string;
  desc: string;
  image?: string;
  useComponent?: boolean;
}

const buddyDetails: BuddyItem[] = [
  {
    name: 'Sage the Owl',
    role: 'Your Wise Guide',
    color: '#58CC02',
    desc: 'Patient mentor who breaks down complex topics into bite-sized interactive lessons.',
    image: '/images/3d-owl.png'
  },
  {
    name: 'Barnaby the Bear',
    role: 'Interactive Mascot',
    color: '#FF8247',
    desc: 'Your interactive SVG friend! Built entirely with inline code, spring physics, and zero external image assets.',
    useComponent: true
  },
  {
    name: 'Byte the Cat',
    role: 'Tech Whiz',
    color: '#CE82FF',
    desc: 'Your coding companion who turns algorithms and logic into a playful game.',
    image: '/images/3d-cat.png'
  }
];

export default function Buddies() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="buddies"
      className="buddies-section section-spacing"
      ref={sectionRef}
      style={{ overflow: 'visible' }}
    >
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Meet your 3D{' '}
            <span className="gradient-text-lime">Study Buddies</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            style={{ margin: '0 auto' }}
          >
            Hover and interact with our high-end 3D avatars. Each one brings a unique 
            learning style and personality to guide you through your journey.
          </motion.p>
        </div>

        {/* 3D Avatars Showcase */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '3rem',
          alignItems: 'center',
          perspective: '1000px'
        }}>
          {buddyDetails.map((buddy, i) => (
            <div key={buddy.name} style={{ textAlign: 'center' }}>
              {buddy.useComponent ? (
                <div style={{ position: 'relative', zIndex: 10 }}>
                  <AnimatedBear />
                </div>
              ) : (
                <Interactive3DAvatar 
                  src={buddy.image || ''} 
                  alt={buddy.name} 
                  delay={i * 0.15} 
                  glowColor={buddy.color}
                />
              )}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 + (i * 0.1) }}
                style={{ marginTop: '1.5rem' }}
              >
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.25rem' }}>
                  {buddy.name}
                </h3>
                <span style={{ 
                  display: 'inline-block', 
                  color: buddy.color, 
                  fontSize: '0.85rem', 
                  fontWeight: 600, 
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  marginBottom: '1rem' 
                }}>
                  {buddy.role}
                </span>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  {buddy.desc}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
