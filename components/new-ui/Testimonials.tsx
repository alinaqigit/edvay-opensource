"use client";
import React from 'react';
import { motion } from 'framer-motion';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  color: string;
}

const testimonials: Testimonial[] = [
  {
    quote: '\u201CEdvay completely changed how I study. The AI paths saved me months of aimless searching for the right courses.\u201D',
    name: 'Sarah Kim',
    role: 'Software Engineer, Google',
    avatar: 'SK',
    color: '#58CC02',
  },
  {
    quote: '\u201CThe gamification is addictive in the best way. My 90-day streak is my proudest achievement this year.\u201D',
    name: 'James Rodriguez',
    role: 'Data Scientist, Meta',
    avatar: 'JR',
    color: '#1CB0F6',
  },
  {
    quote: '\u201CAs an educator, I recommend Edvay to all my students. The interactive lessons are second to none.\u201D',
    name: 'Prof. Aisha Patel',
    role: 'Computer Science, Stanford',
    avatar: 'AP',
    color: '#FF9600',
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="testimonials-section section-spacing"
    >
      <div className="container">
        <div className="section-header">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Loved by{' '}
            <span className="gradient-text">millions</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            Hear from learners who transformed their careers with our platform.
          </motion.p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="testimonial-card"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
            >
              <div className="testimonial-stars">
                {Array.from({ length: 5 }).map((_, j) => (
                  <span key={j}>★</span>
                ))}
              </div>
              <p className="testimonial-quote">{t.quote}</p>
              <div className="testimonial-author">
                <div
                  className="testimonial-avatar"
                  style={{ background: `${t.color}20`, color: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
