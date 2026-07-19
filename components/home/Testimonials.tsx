'use client';

import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

const testimonials = [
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
  const [isMobile, setIsMobile] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef(null);
  const isNearViewport = useInView(sectionRef, { margin: '200px 0px' });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!isMobile || !isNearViewport) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isMobile, isNearViewport]);

  // Duplicate for seamless loop effect on mobile
  const displayTestimonials = isMobile ? [...testimonials, ...testimonials, ...testimonials] : testimonials;

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="testimonials-section section-spacing"
      style={{ overflow: 'hidden' }}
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

        {isMobile ? (
          <div className="testimonials-carousel" style={{ position: 'relative', width: '100%', height: '320px', display: 'flex', justifyContent: 'center' }}>
            <AnimatePresence initial={false}>
              {displayTestimonials.map((t, i) => {
                const relativeIndex = i - currentIndex;
                
                // Show 1 card at a time
                if (relativeIndex !== 0) return null;

                return (
                  <motion.div
                    key={`${t.name}-${i}`}
                    className="testimonial-card"
                    initial={{ opacity: 0, x: 100, scale: 0.95 }}
                    animate={{ 
                      opacity: 1, 
                      x: 0, 
                      scale: 1,
                      position: 'absolute',
                      width: '85%',
                      maxWidth: '340px'
                    }}
                    exit={{ opacity: 0, x: -100, scale: 0.95 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    style={{ padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column' }}
                  >
                    <div className="testimonial-stars" style={{ fontSize: '1rem', marginBottom: '0.75rem', color: '#FFD700' }}>
                      {[...Array(5)].map((_, j) => (
                        <span key={j}>★</span>
                      ))}
                    </div>
                    <p className="testimonial-quote" style={{ fontSize: '0.95rem', marginBottom: 'auto', lineHeight: 1.5 }}>{t.quote}</p>
                    <div className="testimonial-author" style={{ gap: '0.75rem', marginTop: '1rem' }}>
                      <div
                        className="testimonial-avatar"
                        style={{ background: `${t.color}20`, color: t.color, width: '40px', height: '40px', fontSize: '1rem' }}
                      >
                        {t.avatar}
                      </div>
                      <div>
                        <div className="testimonial-name" style={{ fontSize: '1rem', fontWeight: 600 }}>{t.name}</div>
                        <div className="testimonial-role" style={{ fontSize: '0.8rem', opacity: 0.8 }}>{t.role}</div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        ) : (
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
                  {[...Array(5)].map((_, j) => (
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
        )}
      </div>
    </section>
  );
}
