"use client";
import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HowStep {
  step: string;
  title: string;
  desc: string;
  icon: string;
  color: string;
}

const steps: HowStep[] = [
  {
    step: '01',
    title: 'Choose Your Path',
    desc: 'Pick from 500+ courses across coding, design, data science, business, and more.',
    icon: '🎯',
    color: '#58CC02',
  },
  {
    step: '02',
    title: 'Learn Your Way',
    desc: 'AI adjusts lesson difficulty, pacing, and format based on how you learn best.',
    icon: '🧩',
    color: '#1CB0F6',
  },
  {
    step: '03',
    title: 'Practice and Build',
    desc: 'Apply skills with real projects, coding challenges, and peer-reviewed assignments.',
    icon: '🔨',
    color: '#FF9600',
  },
  {
    step: '04',
    title: 'Get Certified',
    desc: 'Earn verified certificates recognized by top employers and universities worldwide.',
    icon: '🏅',
    color: '#FF4B4B',
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.how-card');
    if (cards && cards.length > 0) {
      gsap.fromTo(
        cards,
        { y: 60, opacity: 0, rotateX: 5 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }

    /* Connecting line animation */
    const line = sectionRef.current?.querySelector('.how-connector');
    if (line) {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      );
    }
  }, []);

  return (
    <section id="how" className="how-section section-spacing" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Four steps to{' '}
            <span className="gradient-text">mastery</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            From signup to certification in a seamless, engaging journey.
          </motion.p>
        </div>

        <div className="how-cards">
          {steps.map((s) => (
            <motion.div
              key={s.step}
              className="how-card"
              whileHover={{
                y: -8,
                transition: { type: 'spring', stiffness: 300, damping: 15 },
              }}
            >
              <div className="how-step">{s.step}</div>
              <div
                className="how-card-icon"
                style={{ background: `${s.color}18` }}
              >
                {s.icon}
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
