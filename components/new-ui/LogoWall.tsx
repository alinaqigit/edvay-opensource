"use client";
import React from 'react';

interface LogoItem {
  name: string;
  icon: string;
}

const logos: LogoItem[] = [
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

export default function LogoWall() {
  /* Double the array so the marquee loops seamlessly */
  const doubled = [...logos, ...logos];

  return (
    <section className="logo-wall">
      <div className="container">
        <p className="logo-wall-label">Trusted by learners at leading institutions</p>
      </div>
      <div className="logo-wall-overflow">
        <div className="logo-wall-track">
          {doubled.map((logo, i) => (
            <div key={`${logo.name}-${i}`} className="logo-wall-item">
              <span style={{ fontSize: '1.4rem' }}>{logo.icon}</span>
              {logo.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
