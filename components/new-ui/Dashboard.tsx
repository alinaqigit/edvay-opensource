"use client";
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface DashboardFeature {
  title: string;
  icon: string;
  color: string;
  borderColor: string;
}

const dashboardFeatures: DashboardFeature[] = [
  {
    title: 'Visual Analytics',
    icon: '📊',
    color: '#E8F5E9',
    borderColor: '#C8E6C9'
  },
  {
    title: 'Keep Your Streak',
    icon: '🔥',
    color: '#FFEBEE',
    borderColor: '#FFCDD2'
  },
  {
    title: 'Collect Badges',
    icon: '🏅',
    color: '#FFF8E1',
    borderColor: '#FFECB3'
  },
  {
    title: 'Smart Reminders',
    icon: '⏰',
    color: '#E3F2FD',
    borderColor: '#BBDEFB'
  },
];

export default function Dashboard() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="dashboard"
      className="dashboard-section section-spacing"
      ref={sectionRef}
    >
      <div className="container">
        <div className="dashboard-content">
          {/* Left: Gamified Widgets Cluster */}
          <div className="dashboard-visual">
            <div className="dashboard-widgets-container">
              {/* Mascot in the center (Removed as per user request) */}

              {/* Widget 1: Streak */}
              <motion.div
                className="floating-widget widget-streak"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                animate={{ y: [0, -15, 0] }}
                transition={{
                  default: { type: "spring", bounce: 0.4, duration: 0.8, delay: 0.1 },
                  y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }}
              >
                <div className="widget-streak-text">
                  <h4>30 Day Streak!</h4>
                  <p>You're on fire</p>
                </div>
              </motion.div>

              {/* Widget 2: Chart */}
              <motion.div
                className="floating-widget widget-chart"
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                animate={{ y: [0, 12, 0] }}
                transition={{
                  default: { type: "spring", bounce: 0.4, duration: 0.8, delay: 0.2 },
                  y: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
                }}
              >
                <div className="chart-bars">
                  <div className="chart-bar" style={{ height: '30px', backgroundColor: '#FF4B4B' }}></div>
                  <div className="chart-bar" style={{ height: '45px', backgroundColor: '#FF9600' }}></div>
                  <div className="chart-bar" style={{ height: '20px', backgroundColor: '#1CB0F6' }}></div>
                  <div className="chart-bar" style={{ height: '60px', backgroundColor: '#58CC02' }}></div>
                  <div className="chart-bar" style={{ height: '40px', backgroundColor: '#CE82FF' }}></div>
                </div>
              </motion.div>

              {/* Widget 3: Badge */}
              <motion.div
                className="floating-widget widget-badge"
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                animate={{ y: [0, -10, 0] }}
                transition={{
                  default: { type: "spring", bounce: 0.6, duration: 0.8, delay: 0.3 },
                  y: { duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 1 }
                }}
              >
              </motion.div>
            </div>
          </div>

          {/* Right: Text + Bento Grid */}
          <div className="dashboard-text">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              your progress,{' '}
              <span className="gradient-text">visualized</span>
            </motion.h2>

            <div className="dashboard-bento-grid">
              {dashboardFeatures.map((feat, i) => (
                <motion.div
                  key={feat.title}
                  className="bento-card"
                  style={{ backgroundColor: feat.color, borderBottomColor: feat.borderColor }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <div className="bento-icon">
                    {feat.icon}
                  </div>
                  <h4 className="bento-title">{feat.title}</h4>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
