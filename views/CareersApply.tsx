'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle, ArrowRight, ArrowLeft } from '@phosphor-icons/react';
import '@/styles/careers.css';

export default function CareersApply() {
  const searchParams = useSearchParams();
  const roleFromUrl = searchParams.get('role');
  const isClosed = true;

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mode: 'Remote',
    skills: '',
    howYouKnowUs: '',
    craziestThing: '',
    whyApplying: '',
    whyPerfect: '',
    projectsLinks: '',
    anythingElse: '',
    driveLink: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setStep(2);
  const prevStep = () => setStep(1);

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      const response = await fetch('/api/careers/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          role: roleFromUrl || 'open-role',
          ...formData,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit application.');
      }

      setIsSubmitted(true);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const isStep1Valid = formData.name.trim() && formData.email.includes('@') && formData.skills.trim() && formData.howYouKnowUs.trim() && formData.craziestThing.trim();
  const isStep2Valid = formData.whyApplying.trim() && formData.whyPerfect.trim() && formData.projectsLinks.trim() && formData.driveLink.trim();

  const getRoleDisplayName = (id: string | null | undefined) => {
    if (!id) return 'Open Role';
    return id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const slideVariants = {
    enter: (direction: number) => ({
      y: direction > 0 ? 20 : -20,
      opacity: 0
    }),
    center: {
      y: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      y: direction < 0 ? 20 : -20,
      opacity: 0
    })
  };

  if (isSubmitted) {
    return (
      <main id="main-content" className="careers-apply-page">
        <div className="apply-container" style={{ display: 'flex', justifyContent: 'center' }}>
          <motion.div
            className="success-message"
            style={{ textAlign: 'center' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
            >
              <CheckCircle weight="fill" size={80} className="success-icon" />
            </motion.div>
            <motion.h2
              className="success-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Application Received
            </motion.h2>
            <motion.p
              className="success-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Thank you for applying to Edvay. We have received your application for the <strong>{getRoleDisplayName(roleFromUrl)}</strong> position and will be in touch soon.
            </motion.p>
            <motion.button
              className="btn-primary-dark"
              onClick={() => window.close()}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Close Tab
            </motion.button>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="careers-apply-page">
      <div className="apply-container">

        {/* Left Column: Context & Progress */}
        <div className="apply-context-col">
          <Link href="/careers" className="btn-secondary-dark" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '48px', border: 'none', padding: '0' }}>
            <ArrowLeft weight="bold" /> Back to roles
          </Link>

          <h1 className="apply-context-title">Apply for {getRoleDisplayName(roleFromUrl)}</h1>
          <p className="apply-context-role">We're excited to learn more about you.</p>

          <div className="apply-progress-steps">
            <div className={`progress-step ${step === 1 ? 'active' : 'completed'}`}>
              <div className="progress-indicator">
                {step > 1 ? <CheckCircle weight="fill" size={24} /> : '1'}
              </div>
              <span>Personal Information</span>
            </div>
            <div className={`progress-step ${step === 2 ? 'active' : ''}`}>
              <div className="progress-indicator">2</div>
              <span>Tell Us About You</span>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="apply-form-col">
          {isClosed && (
            <div style={{
              padding: '16px',
              backgroundColor: '#F3F4F6',
              border: '1px solid #E5E7EB',
              borderRadius: '6px',
              color: '#4B5563',
              marginBottom: '32px',
              fontSize: '0.95rem',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <span style={{ display: 'inline-block', width: '8px', height: '8px', backgroundColor: '#9CA3AF', borderRadius: '50%' }}></span>
              Applications for this position are now closed.
            </div>
          )}
          <AnimatePresence mode="wait" custom={step === 1 ? -1 : 1}>
            {step === 1 && (
              <motion.div
                key="step1"
                custom={1}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
              >
                <h2 className="apply-step-title">Personal Information</h2>

                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input type="text" name="name" className="form-input" placeholder="e.g. Asim Munir" value={formData.name} onChange={handleInputChange} required disabled={isClosed} />
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input type="email" name="email" className="form-input" placeholder="asimmunir01@gmail.com" value={formData.email} onChange={handleInputChange} required disabled={isClosed} />
                </div>

                <div className="form-group">
                  <label className="form-label">Preferred Mode</label>
                  <select name="mode" className="form-select" value={formData.mode} onChange={handleInputChange} disabled={isClosed}>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="On-site">On-site</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Key Skills</label>
                  <input type="text" name="skills" className="form-input" placeholder="e.g. React.js, AWS, Agentic Architectures..." value={formData.skills} onChange={handleInputChange} required disabled={isClosed} />
                </div>

                <div className="form-group">
                  <label className="form-label">How do you know Edvay?</label>
                  <input type="text" name="howYouKnowUs" className="form-input" placeholder="LinkedIn, Referral - Name Referral, etc." value={formData.howYouKnowUs} onChange={handleInputChange} required disabled={isClosed} />
                </div>

                <div className="form-group">
                  <label className="form-label">The craziest thing you have done in life?</label>
                  <textarea name="craziestThing" className="form-textarea" placeholder="Tell us a story..." value={formData.craziestThing} onChange={handleInputChange} required disabled={isClosed}></textarea>
                </div>

                <div className="apply-actions">
                  <button type="button" className="btn-primary-dark" onClick={nextStep} disabled={isClosed || !isStep1Valid}>
                    Closed
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                custom={-1}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
              >
                <h2 className="apply-step-title">Tell Us About You</h2>

                <div className="form-group">
                  <label className="form-label">Why are you applying for this role?</label>
                  <textarea name="whyApplying" className="form-textarea" placeholder="I am excited about..." value={formData.whyApplying} onChange={handleInputChange} required disabled={isClosed}></textarea>
                </div>

                <div className="form-group">
                  <label className="form-label">Why are you perfect for this role?</label>
                  <textarea name="whyPerfect" className="form-textarea" placeholder="My experience in..." value={formData.whyPerfect} onChange={handleInputChange} required disabled={isClosed}></textarea>
                </div>

                <div className="form-group">
                  <label className="form-label">Show us something you built</label>
                  <textarea name="projectsLinks" className="form-textarea" placeholder="Deployed links or GitHub repos..." value={formData.projectsLinks} onChange={handleInputChange} required disabled={isClosed}></textarea>
                </div>

                <div className="form-group">
                  <label className="form-label">CV / Resume Link</label>
                  <input type="url" name="driveLink" className="form-input" placeholder="Make a Google Drive, Notion etc. link and add all of your refernces there (CV, Projects, etc.)" value={formData.driveLink} onChange={handleInputChange} required disabled={isClosed} />
                </div>

                <div className="form-group">
                  <label className="form-label">Anything else you want to tell us?</label>
                  <textarea name="anythingElse" className="form-textarea" placeholder="(Optional)" value={formData.anythingElse} onChange={handleInputChange} disabled={isClosed}></textarea>
                </div>

                {errorMsg && (
                  <p style={{ color: '#FF4B4B', fontSize: '0.85rem', marginTop: '0.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                    {errorMsg}
                  </p>
                )}

                <div className="apply-actions" style={{ justifyContent: 'space-between' }}>
                  <button type="button" className="btn-secondary-dark" onClick={prevStep} disabled={loading}>
                    Back
                  </button>
                  <button type="button" className="btn-primary-dark" onClick={handleSubmit} disabled={isClosed || !isStep2Valid || loading}>
                    Closed
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </main>
  );
}
