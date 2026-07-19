'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Eye, EyeSlash } from '@phosphor-icons/react';
import SignupBear from '@/components/new-ui/SignupBear';
import { useAuth } from '@/contexts/AuthContext';

import '@/components/auth/auth.css';

interface SigninStepConfig {
  id: string;
  bearState: string;
  bearSpeech: string;
}

interface ConfettiPiece {
  id: number;
  left: number;
  delay: number;
  size: number;
  color: string;
}

export default function Signin() {
  const [windowWidth, setWindowWidth] = useState(0);
  
  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [step, setStep] = useState(0); // 0-2
  const [direction, setDirection] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<'email' | 'password' | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, refreshPupil, pupil } = useAuth();
  
  const router = useRouter();

  const goNext = () => {
    setDirection(1);
    setStep((s) => Math.min(s + 1, 2));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleSignIn = async () => {
    if (!email.includes('@') || password.length < 6) return;
    setLoading(true);
    setErrorMsg('');

    try {
      await login(email, password);
      // Wait a brief moment for context user synchronization
      await refreshPupil();
      router.refresh();
      setLoading(false);
      goNext();
    } catch (err: any) {
      setLoading(false);
      setErrorMsg(err.message || 'Incorrect email or password. Please try again.');
    }
  };

  const STEPS: SigninStepConfig[] = [
    { id: 'welcome', bearState: 'waving', bearSpeech: "welcome back! 👋 i'm barnaby. let's sign you in!" },
    { id: 'account', bearState: 'thinking', bearSpeech: "enter your email and password to log in." },
    { id: 'celebrate', bearState: 'celebrate', bearSpeech: "yay! welcome back to edvay! 🎉" },
  ];

  const currentStep = STEPS[step];
  const currentBearState =
    step === 1 && focusedField === 'password' ? 'privacy' : currentStep.bearState;

  // Slide Animation Variants
  const slideVariants: Variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  // Confetti piece generator for the celebration step
  const confettiColors = ['#FFC107', '#FF5722', '#E91E63', '#9C27B0', '#4CAF50', '#00BCD4'];
  const confettiPieces: ConfettiPiece[] = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 1.5,
    size: Math.random() * 10 + 6,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
  }));

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="signup-welcome">
            <h1 className="signup-step-title">welcome back! 🚀</h1>
            <p className="signup-step-subtitle">
              let's sign you in and jump straight back into your personalized learning journey.
            </p>
            <motion.button
              type="button"
              className="signup-cta-btn"
              onClick={goNext}
              whileHover={{ scale: 1.05, filter: 'brightness(1.08)' }}
              whileTap={{ scale: 0.95 }}
            >
              LOG IN
            </motion.button>
            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
              <Link href="/signup" style={{ fontSize: '0.95rem', color: '#B45309', fontWeight: 'bold', textDecoration: 'underline', cursor: 'pointer' }}>
                Don't have an account? Sign Up
              </Link>
            </div>
          </div>
        );

      case 1:
        return (
          <div>
            <h2 className="signup-step-title">sign in to edvay</h2>
            <p className="signup-step-subtitle">
              enter your registered credentials
            </p>
            <div className="signup-form-stack" style={{ marginBottom: '1.5rem' }}>
              <div className="signup-input-wrapper">
                <input
                  type="email"
                  className="signup-text-input"
                  placeholder="email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && password.length >= 6 && handleSignIn()}
                />
              </div>
              <div className="signup-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="signup-text-input"
                  placeholder="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  onKeyDown={(e) => e.key === 'Enter' && email.includes('@') && handleSignIn()}
                />
                <button
                  type="button"
                  className="signup-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  {showPassword ? <EyeSlash size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
            {errorMsg && (
              <p style={{ color: '#FF4B4B', fontSize: '0.85rem', marginTop: '0.5rem', marginBottom: '0.5rem', textAlign: 'center', fontWeight: 'bold' }}>
                {errorMsg}
              </p>
            )}
            <motion.button
              type="button"
              className="signup-cta-btn"
              onClick={handleSignIn}
              disabled={!email.includes('@') || password.length < 6 || loading}
              whileHover={{ scale: 1.05, filter: 'brightness(1.08)' }}
              whileTap={{ scale: 0.95 }}
            >
              {loading ? 'LOGGING IN...' : 'LOG IN'}
            </motion.button>
            <div style={{ marginTop: '1.25rem', textAlign: 'center' }}>
              <Link href="/signup" style={{ fontSize: '0.9rem', color: '#B45309', fontWeight: 'bold', textDecoration: 'underline', cursor: 'pointer' }}>
                Don't have an account? Sign Up
              </Link>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="signup-celebration">
            <motion.div
              className="signup-welcome-card"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
            >
              <h1 className="signup-step-title">
                welcome back! 🎉
              </h1>
              <p className="signup-step-subtitle" style={{ fontSize: '1.1rem', margin: '1rem 0 2rem' }}>
                your learning brain is synchronized and ready. let's learn something new today!
              </p>
              <motion.button
                type="button"
                className="signup-cta-btn"
                onClick={() => {
                  const hasCompletedOnboarding = pupil?.is_complete === true;
                  // Replace window location history entry so signin page is not kept in browser back history
                  window.location.replace(hasCompletedOnboarding ? '/chat' : '/onboarding');
                }}
                whileHover={{ scale: 1.05, filter: 'brightness(1.08)' }}
                whileTap={{ scale: 0.95 }}
              >
                CONTINUE LEARNING
              </motion.button>
            </motion.div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="signup-page">
      {/* Back button */}
      {step === 1 && (
        <motion.button
          type="button"
          className="signup-back-btn"
          onClick={goBack}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft weight="bold" size={24} />
        </motion.button>
      )}

      {/* Main layout */}
      <div className="signup-layout">
        {/* Bear column */}
        <div className="signup-bear-col">
          <SignupBear
            state={currentBearState}
            speechText={currentStep.bearSpeech}
            speechVisible={true}
            size={windowWidth <= 768 ? 200 : 300}
          />
        </div>

        {/* Content column */}
        <div className="signup-content-col">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="signup-step-card"
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Confetti overlay for celebration */}
      {step === 2 && (
        <div className="signup-confetti-container">
          {confettiPieces.map((p) => (
            <motion.div
              key={p.id}
              className="signup-confetti-piece"
              style={{
                left: `${p.left}%`,
                backgroundColor: p.color,
                width: p.size,
                height: p.size * 0.4,
                borderRadius: 2,
              }}
              initial={{ y: -50, rotate: 0, opacity: 1 }}
              animate={{
                y: '105vh',
                rotate: 360 * 3,
                opacity: [1, 1, 0],
              }}
              transition={{
                duration: 4,
                ease: 'linear',
                delay: p.delay,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
