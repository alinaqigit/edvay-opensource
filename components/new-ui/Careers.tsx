"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react';

interface Role {
  id: string;
  title: string;
  mode: string;
  type: string;
}

const ROLES: Role[] = [
  {
    id: 'cloud-internship',
    title: 'Cloud Engineering Intern',
    mode: 'Onsite, Remote',
    type: 'Internship',
  },
  {
    id: 'ai-internship',
    title: 'AI Research Intern',
    mode: 'Onsite, Remote',
    type: 'Internship',
  },
  {
    id: 'animation-3ddesign-internship',
    title: 'Animations and 3D designing',
    mode: 'Onsite, Remote',
    type: 'Internship',
  },
  {
    id: 'product-manager',
    title: 'Product Manager',
    mode: 'Hybrid',
    type: 'Full-time',
  },
];

export default function Careers() {
  return (
    <div className="careers-page">
      <div className="careers-container">

        {/* Anti-center bias: Left-aligned hero */}
        <div className="careers-hero">
          <motion.h1
            className="careers-title"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className='span'>Shape the future of</span> education.
          </motion.h1>
          <motion.p
            className="careers-subtitle"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            We are a team of engineers, designers, and educators building the next generation of learning tools. Join us in making education accessible and engaging for everyone.
          </motion.p>
        </div>

        <motion.div
          className="careers-roles"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="careers-roles-header">Open Roles</h2>
          <div className="careers-list">
            {ROLES.map((role) => (
              <div key={role.id} className="career-list-item">
                <div className="career-list-info">
                  <h3 className="career-list-title">{role.title}</h3>
                  <div className="career-list-meta">
                    <span>{role.mode}</span>
                    <span>{role.type}</span>
                  </div>
                </div>

                <Link href={`/careers/apply?role=${role.id}`}
                  className="btn-primary-dark"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply Now <ArrowRight weight="bold" size={16} style={{ marginLeft: '8px' }} />
                </Link>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
