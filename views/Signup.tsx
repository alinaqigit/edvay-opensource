'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Eye, EyeSlash } from '@phosphor-icons/react';
import SignupBear from '@/components/new-ui/SignupBear';
import { useAuth } from '@/contexts/AuthContext';

import '@/components/auth/auth.css';

interface SignupStepConfig {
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

export default function Signup() {
  const [windowWidth, setWindowWidth] = useState(0);
  
  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [step, setStep] = useState(0); // 0-2
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [profile, setProfile] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<'email' | 'password' | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup, refreshPupil, pendingEmailConfirmation } = useAuth();
  
  const router = useRouter();

  // Load profile from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('edvay-signup');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProfile(parsed.profile || { email: '', password: '' });
        setStep(parsed.step || 0);
      } catch (e) {}
    }
  }, []);

  // Save profile to localStorage on change
  useEffect(() => {
    localStorage.setItem('edvay-signup', JSON.stringify({ profile, step }));
  }, [profile, step]);

  // ── Navigation ──────────────────────────────────────────────
  const goNext = () => {
    setDirection(1);
    setStep((s) => Math.min(s + 1, 2));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  // ── Step definitions ────────────────────────────────────────
  const STEPS: SignupStepConfig[] = [
    { id: 'welcome', bearState: 'waving', bearSpeech: "hey there! 👋 i'm barnaby. let's create your account to start learning!" },
    { id: 'account', bearState: 'thinking', bearSpeech: "enter your email and password to create your profile." },
    {
      id: 'celebrate',
      bearState: 'celebrate',
      bearSpeech: 'welcome to edvay! 🎉 let\'s finish setting up your learning profile.',
    },
  ];

  const currentStep = STEPS[step];
  let currentBearState =
    step === 1 && focusedField === 'password' ? 'privacy' : currentStep.bearState;
  let currentBearSpeech = currentStep.bearSpeech;

  if (step === 2 && pendingEmailConfirmation) {
    currentBearState = 'gentle';
    currentBearSpeech = "go check your email inbox! i sent you a confirmation link there ✉️";
  }

  // ── Validation ──────────────────────────────────────────────
  const canContinue = () => {
    switch (step) {
      case 0:
        return true;
      case 1:
        return profile.email.includes('@') && profile.password.length >= 6;
      default:
        return true;
    }
  };

  const handleSignUp = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const data = await signup(profile.email, profile.password);
      if (!data?.user) throw new Error('Signup failed - no user returned');

      // If user already exists, Supabase returns empty identities for security/obfuscation
      if (data.user.identities && data.user.identities.length === 0) {
        throw new Error('An account with this email already exists.');
      }

      await refreshPupil();
      router.refresh();
      goNext();
    } catch (e: any) {
      console.error(e);
      setErrorMsg(e.message || 'Something went wrong during signup.');
    } finally {
      setLoading(false);
    }
  };

  // ── Confetti ────────────────────────────────────────────────
  const confettiColors = ['#FFC107', '#FF5722', '#E91E63', '#9C27B0', '#4CAF50', '#00BCD4'];
  const confettiPieces: ConfettiPiece[] = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 1.5,
    size: Math.random() * 10 + 6,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
  }));

  // Slide Animation Variants
  const slideVariants: Variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  // ── Step renderer ───────────────────────────────────────────
  const renderStep = () => {
    switch (step) {
      // Step 0 — Welcome
      case 0:
        return (
          <div className="signup-welcome">
            <h1 className="signup-step-title">ready to start learning? 🚀</h1>
            <p className="signup-step-subtitle">
              we'll set up your account in just a few seconds. it's fast, simple, and
              barnaby will guide you!
            </p>
            <motion.button
              type="button"
              className="signup-cta-btn"
              onClick={goNext}
              whileHover={{ scale: 1.05, filter: 'brightness(1.08)' }}
              whileTap={{ scale: 0.95 }}
            >
              LET'S GO!
            </motion.button>
            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
              <Link href="/signin" style={{ fontSize: '0.95rem', color: '#B45309', fontWeight: 'bold', textDecoration: 'underline', cursor: 'pointer' }}>
                Already have an account? Sign In
              </Link>
            </div>
          </div>
        );

      // Step 1 — Account creation
      case 1:
        return (
          <div>
            <h2 className="signup-step-title">create your account</h2>
            <p className="signup-step-subtitle">
              enter an email and password to start
            </p>
            <div className="signup-form-stack">
              <div className="signup-input-wrapper">
                <input
                  type="email"
                  className="signup-text-input"
                  placeholder="email address"
                  value={profile.email}
                  onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && profile.password.length >= 6 && handleSignUp()}
                />
              </div>
              <div className="signup-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="signup-text-input"
                  placeholder="password (6+ characters)"
                  value={profile.password}
                  onChange={(e) => setProfile((p) => ({ ...p, password: e.target.value }))}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  onKeyDown={(e) => e.key === 'Enter' && profile.email.includes('@') && handleSignUp()}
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
              {profile.password.length > 0 && (
                <div className="signup-password-strength">
                  <div
                    className={`strength-bar ${
                      profile.password.length < 6
                        ? 'weak'
                        : profile.password.length < 10
                        ? 'medium'
                        : 'strong'
                    }`}
                  />
                  <span>
                    {profile.password.length < 6
                      ? 'too short 😅'
                      : profile.password.length < 10
                      ? 'getting there 💪'
                      : 'strong! 🔒'}
                  </span>
                </div>
              )}
            </div>
            {errorMsg && (
              <p style={{ color: '#FF4B4B', fontSize: '0.85rem', marginTop: '0.5rem', marginBottom: '0.5rem', textAlign: 'center', fontWeight: 'bold' }}>
                {errorMsg}
              </p>
            )}
            <motion.button
              type="button"
              className="signup-cta-btn"
              onClick={handleSignUp}
              disabled={!canContinue() || loading}
              whileHover={{ scale: 1.05, filter: 'brightness(1.08)' }}
              whileTap={{ scale: 0.95 }}
            >
              {loading ? 'CREATING...' : 'CREATE ACCOUNT'}
            </motion.button>
            <div style={{ marginTop: '1.25rem', textAlign: 'center' }}>
              <Link href="/signin" style={{ fontSize: '0.9rem', color: '#B45309', fontWeight: 'bold', textDecoration: 'underline', cursor: 'pointer' }}>
                Already have an account? Sign In
              </Link>
            </div>
          </div>
        );

      // Step 2 — Celebration / Verification
      case 2:
        if (pendingEmailConfirmation) {
          return (
            <div className="signup-celebration">
              <motion.div
                className="signup-welcome-card"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
              >
                <h1 className="signup-step-title" style={{ fontSize: '2rem' }}>
                  check your inbox! ✉️
                </h1>
                <p className="signup-step-subtitle" style={{ fontSize: '1.05rem', margin: '1rem 0 1.5rem', lineHeight: '1.6' }}>
                  we sent a verification link to <strong style={{ color: '#F97316' }}>{profile.email}</strong>. please click the link in that email to confirm your account and start your onboarding.
                </p>
                <div style={{ background: '#fff7ed', borderRadius: '16px', padding: '16px', border: '2px solid #fed7aa', textAlign: 'left', marginBottom: '1.5rem' }}>
                  <p style={{ margin: '0 0 8px 0', fontSize: '0.9rem', fontWeight: 'bold', color: '#B45309' }}>
                    didn't get the email?
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.85rem', color: '#78350F', lineHeight: '1.5' }}>
                    <li>check your spam or junk folder</li>
                    <li>make sure the email address is spelled correctly</li>
                    <li>wait a few minutes and check again</li>
                  </ul>
                </div>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>
                  once verified, you can close this window and log in!
                </p>
              </motion.div>
            </div>
          );
        }

        return (
          <div className="signup-celebration">
            <motion.div
              className="signup-welcome-card"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
            >
              <h1 className="signup-step-title">
                account created! 🎉
              </h1>
              <p className="signup-step-subtitle" style={{ fontSize: '1.1rem', margin: '1rem 0 2rem' }}>
                welcome to edvay. now let's set up your profile details so we can customize your lessons and challenges.
              </p>
              <motion.button
                type="button"
                className="signup-cta-btn"
                onClick={() => {
                  localStorage.removeItem('edvay-signup');
                  window.location.replace('/onboarding');
                }}
                whileHover={{ scale: 1.05, filter: 'brightness(1.08)' }}
                whileTap={{ scale: 0.95 }}
              >
                CONTINUE TO ONBOARDING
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
            speechText={currentBearSpeech}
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
      {step === 2 && !pendingEmailConfirmation && (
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
