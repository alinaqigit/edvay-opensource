'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle } from '@phosphor-icons/react';
import SignupBear from '@/components/new-ui/SignupBear';
import { useAuth } from '@/contexts/AuthContext';

import '@/components/auth/auth.css';

interface ProfileState {
  name: string;
  age: number | null;
  grade: string;
  favSubjects: string[];
  struggles: string[];
  learningStyle: string;
}

interface StepConfig {
  id: string;
  bearState: string;
  bearSpeech: string;
}

interface SubjectItem {
  id: string;
  emoji: string;
  label: string;
}

interface LearningStyleItem {
  id: string;
  emoji: string;
  label: string;
  desc: string;
}

interface GradeItem {
  id: string;
  label: string;
}

interface ConfettiPiece {
  id: number;
  left: number;
  delay: number;
  size: number;
  color: string;
}

const SUBJECTS: SubjectItem[] = [
  { id: 'math', emoji: '🔢', label: 'Math' },
  { id: 'science', emoji: '🔬', label: 'Science' },
  { id: 'english', emoji: '📖', label: 'English' },
  { id: 'history', emoji: '🌍', label: 'History' },
  { id: 'art', emoji: '🎨', label: 'Art' },
  { id: 'coding', emoji: '💻', label: 'Coding' },
  { id: 'languages', emoji: '🇪🇸', label: 'Languages' },
  { id: 'health', emoji: '🏃', label: 'Health/PE' },
];

const LEARNING_STYLES: LearningStyleItem[] = [
  { id: 'visual', emoji: '👁️', label: 'Visual', desc: 'Diagrams, charts & images' },
  { id: 'reading', emoji: '📖', label: 'Reading/Writing', desc: 'Step-by-step text' },
  { id: 'handson', emoji: '🖐️', label: 'Hands-on', desc: 'Interactive examples' },
  { id: 'listening', emoji: '👂', label: 'Listening', desc: 'Stories & analogies' },
];

const AGES = [10, 11, 12, 13, 14, 15];

const GRADES: GradeItem[] = [
  { id: '5th', label: '5th Grade' },
  { id: '6th', label: '6th Grade' },
  { id: '7th', label: '7th Grade' },
  { id: '8th', label: '8th Grade' },
  { id: '9th', label: '9th Grade' },
];

export default function OnboardingWizard() {
  const [windowWidth, setWindowWidth] = useState(0);
  
  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [step, setStep] = useState(0); // 0-7
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [profile, setProfile] = useState<ProfileState>({
    name: '',
    age: null,
    grade: '',
    favSubjects: [],
    struggles: [],
    learningStyle: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { user, supabase, refreshPupil, loading: authLoading, pupil, pupilLoading } = useAuth();

  // Redirect if user is already onboarded or not signed in
  useEffect(() => {
    if (authLoading || pupilLoading) return;
    if (!user) {
      window.location.replace('/signin');
      return;
    }
    if (pupil?.is_complete) {
      window.location.replace('/chat');
    }
  }, [authLoading, pupil, pupilLoading, user]);

  // Load profile from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('edvay-onboarding');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProfile(parsed.profile || {
          name: '',
          age: null,
          grade: '',
          favSubjects: [],
          struggles: [],
          learningStyle: '',
        });
        setStep(parsed.step || 0);
      } catch (e) {}
    }
  }, []);

  // Save profile to localStorage on change
  useEffect(() => {
    localStorage.setItem('edvay-onboarding', JSON.stringify({ profile, step }));
  }, [profile, step]);

  // ── Navigation ──────────────────────────────────────────────
  const goNext = () => {
    setDirection(1);
    setStep((s) => Math.min(s + 1, 7));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  // ── Step definitions ────────────────────────────────────────
  const STEPS: StepConfig[] = [
    { id: 'welcome', bearState: 'waving', bearSpeech: "hey there! 👋 i'm barnaby. let's set up your learning brain!" },
    { id: 'name', bearState: 'curious', bearSpeech: 'first things first — what should i call you?' },
    { id: 'age', bearState: 'thinking', bearSpeech: 'and how old are you? this helps me talk your language.' },
    { id: 'grade', bearState: 'pointing', bearSpeech: 'which grade are you in right now?' },
    { id: 'favSubjects', bearState: 'excited', bearSpeech: 'ooh, the fun part — what subjects do you love? 🤩' },
    { id: 'struggles', bearState: 'gentle', bearSpeech: 'and which ones are a bit tricky? no judgment, i promise 🫢' },
    { id: 'learningStyle', bearState: 'curious', bearSpeech: 'one more thing — how do you learn best?' },
    {
      id: 'celebrate',
      bearState: 'celebrate',
      bearSpeech: profile.name ? `welcome, ${profile.name}! 🎉` : 'welcome to edvay! 🎉',
    },
  ];

  const currentStep = STEPS[step];
  const currentBearState = currentStep.bearState;

  // ── Validation ──────────────────────────────────────────────
  const canContinue = () => {
    switch (step) {
      case 0:
        return true;
      case 1:
        return profile.name.trim().length >= 2;
      case 2:
        return profile.age !== null;
      case 3:
        return profile.grade !== '';
      case 4:
        return profile.favSubjects.length >= 1;
      case 5:
        return profile.struggles.length >= 1;
      case 6:
        return profile.learningStyle !== '';
      default:
        return true;
    }
  };

  const handleSaveProfile = async () => {
    if (!supabase || !user) return;
    setLoading(true);
    setErrorMsg('');
    try {
      // 1. Update user metadata in auth
      const { error: metaError } = await supabase.auth.updateUser({
        data: {
          name: profile.name,
          fav_subjects: profile.favSubjects,
          struggles: profile.struggles,
          learning_style: profile.learningStyle,
        },
      });
      if (metaError) throw metaError;

      // 2. Upsert pupil table record
      const { error: pupilError } = await supabase.from('pupil').upsert(
        {
          user_id: user.id,
          name: profile.name,
          age: profile.age,
          grade: profile.grade,
          fav_subjects: profile.favSubjects,
          struggles: profile.struggles,
          learning_style: profile.learningStyle,
          school_id: 'default-school',
          school_name: 'Default School',
          school_city: 'Default City',
          current_step: 4,
          is_complete: true,
        },
        { onConflict: 'user_id' }
      );
      if (pupilError) throw pupilError;

      // 3. Refresh pupil context and route
      await refreshPupil();
      localStorage.removeItem('edvay-onboarding');
      window.location.replace('/chat');
    } catch (e: any) {
      console.error(e);
      setErrorMsg(e.message || 'Unable to save your profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Confetti pieces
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

  const renderStep = () => {
    switch (step) {
      // Step 0 — Welcome
      case 0:
        return (
          <div className="signup-welcome">
            <h1 className="signup-step-title">ready to start learning? 🚀</h1>
            <p className="signup-step-subtitle">
              we'll set up your learning profile in just a few quick steps. it's fast, fun, and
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
          </div>
        );

      // Step 1 — Name
      case 1:
        return (
          <div>
            <h2 className="signup-step-title">what's your name?</h2>
            <p className="signup-step-subtitle">
              this is how barnaby and the ai will greet you
            </p>
            <div className="signup-input-wrapper">
              <input
                type="text"
                className="signup-text-input"
                placeholder="type your name or nickname..."
                value={profile.name}
                onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && canContinue() && goNext()}
              />
            </div>
            <motion.button
              type="button"
              className="signup-cta-btn"
              onClick={goNext}
              disabled={!canContinue()}
              whileHover={{ scale: 1.05, filter: 'brightness(1.08)' }}
              whileTap={{ scale: 0.95 }}
            >
              CONTINUE
            </motion.button>
          </div>
        );

      // Step 2 — Age
      case 2:
        return (
          <div>
            <h2 className="signup-step-title">how old are you?</h2>
            <p className="signup-step-subtitle">
              this helps us match explanations to your level
            </p>
            <div className="signup-option-grid cols-3">
              {AGES.map((age) => (
                <motion.button
                  key={age}
                  type="button"
                  className={`signup-option-card ${profile.age === age ? 'selected' : ''}`}
                  onClick={() => {
                    setProfile((p) => ({ ...p, age }));
                    setTimeout(goNext, 400);
                  }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="signup-option-emoji">{age}</span>
                  <span className="signup-option-label">years old</span>
                </motion.button>
              ))}
            </div>
          </div>
        );

      // Step 3 — Grade
      case 3:
        return (
          <div>
            <h2 className="signup-step-title">which grade are you in?</h2>
            <p className="signup-step-subtitle">this sets the curriculum difficulty</p>
            <div className="signup-option-grid cols-3">
              {GRADES.map((g) => (
                <motion.button
                  key={g.id}
                  type="button"
                  className={`signup-option-card ${profile.grade === g.id ? 'selected' : ''}`}
                  onClick={() => {
                    setProfile((p) => ({ ...p, grade: g.id }));
                    setTimeout(goNext, 400);
                  }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="signup-option-emoji">🎓</span>
                  <span className="signup-option-label">{g.label}</span>
                </motion.button>
              ))}
            </div>
          </div>
        );

      // Step 4 — Favorite Subjects (multi-select)
      case 4:
        return (
          <div>
            <h2 className="signup-step-title">pick your favorite subjects</h2>
            <p className="signup-step-subtitle">select as many as you like!</p>
            <div className="signup-option-grid cols-4">
              {SUBJECTS.map((s) => {
                const selected = profile.favSubjects.includes(s.id);
                return (
                  <motion.button
                    key={s.id}
                    type="button"
                    className={`signup-option-card ${selected ? 'selected' : ''}`}
                    onClick={() =>
                      setProfile((p) => ({
                        ...p,
                        favSubjects: selected
                          ? p.favSubjects.filter((x) => x !== s.id)
                          : [...p.favSubjects, s.id],
                      }))
                    }
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="signup-option-emoji">{s.emoji}</span>
                    <span className="signup-option-label">{s.label}</span>
                    {selected && (
                      <CheckCircle weight="fill" size={20} className="signup-check-icon" />
                    )}
                  </motion.button>
                );
              })}
            </div>
            <motion.button
              type="button"
              className="signup-cta-btn"
              onClick={goNext}
              disabled={!canContinue()}
              whileHover={{ scale: 1.05, filter: 'brightness(1.08)' }}
              whileTap={{ scale: 0.95 }}
            >
              CONTINUE
            </motion.button>
          </div>
        );

      // Step 5 — Struggles (multi-select)
      case 5:
        return (
          <div>
            <h2 className="signup-step-title">which subjects are tricky?</h2>
            <p className="signup-step-subtitle">select as many as you like — we'll focus extra here</p>
            <div className="signup-option-grid cols-4">
              {SUBJECTS.map((s) => {
                const selected = profile.struggles.includes(s.id);
                return (
                  <motion.button
                    key={s.id}
                    type="button"
                    className={`signup-option-card ${selected ? 'selected' : ''}`}
                    onClick={() =>
                      setProfile((p) => ({
                        ...p,
                        struggles: selected
                          ? p.struggles.filter((x) => x !== s.id)
                          : [...p.struggles, s.id],
                      }))
                    }
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="signup-option-emoji">{s.emoji}</span>
                    <span className="signup-option-label">{s.label}</span>
                    {selected && (
                      <CheckCircle weight="fill" size={20} className="signup-check-icon" />
                    )}
                  </motion.button>
                );
              })}
            </div>
            <motion.button
              type="button"
              className="signup-cta-btn"
              onClick={goNext}
              disabled={!canContinue()}
              whileHover={{ scale: 1.05, filter: 'brightness(1.08)' }}
              whileTap={{ scale: 0.95 }}
            >
              CONTINUE
            </motion.button>
          </div>
        );

      // Step 6 — Learning Style
      case 6:
        return (
          <div>
            <h2 className="signup-step-title">how do you learn best?</h2>
            <p className="signup-step-subtitle">
              this shapes how the ai explains things to you
            </p>
            <div className="signup-option-grid cols-2">
              {LEARNING_STYLES.map((ls) => (
                <motion.button
                  key={ls.id}
                  type="button"
                  className={`signup-option-card style-card ${
                    profile.learningStyle === ls.id ? 'selected' : ''
                  }`}
                  onClick={() => {
                    setProfile((p) => ({ ...p, learningStyle: ls.id }));
                    setTimeout(goNext, 400);
                  }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="signup-option-emoji">{ls.emoji}</span>
                  <span className="signup-option-label">{ls.label}</span>
                  <span className="signup-option-desc">{ls.desc}</span>
                </motion.button>
              ))}
            </div>
          </div>
        );

      // Step 7 — Celebration
      case 7:
        return (
          <div className="signup-celebration">
            <motion.div
              className="signup-welcome-card"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
            >
              <h1 className="signup-step-title">
                welcome, {profile.name || 'friend'}! 🎉
              </h1>
              <p className="signup-step-subtitle">your learning profile is all set up!</p>
              <div className="signup-profile-summary">
                <div className="summary-item">
                  <span>📊</span>
                  <span>Grade: {profile.grade}</span>
                </div>
                <div className="summary-item">
                  <span>❤️</span>
                  <span>Loves: {profile.favSubjects.join(', ')}</span>
                </div>
                <div className="summary-item">
                  <span>🧠</span>
                  <span>Style: {profile.learningStyle}</span>
                </div>
              </div>
              {errorMsg && (
                <p style={{ color: '#FF4B4B', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center', fontWeight: 'bold' }}>
                  {errorMsg}
                </p>
              )}
              <motion.button
                type="button"
                className="signup-cta-btn"
                onClick={handleSaveProfile}
                disabled={loading}
                whileHover={{ scale: 1.05, filter: 'brightness(1.08)' }}
                whileTap={{ scale: 0.95 }}
              >
                {loading ? 'SAVING...' : 'START LEARNING'}
              </motion.button>
            </motion.div>
          </div>
        );

      default:
        return null;
    }
  };

  if (authLoading || pupilLoading || pupil?.is_complete || !user) {
    return (
      <div className="content-loading" style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fcf6f0' }}>
        <div className="content-loading-dots">
          <span />
          <span />
          <span />
        </div>
        <p style={{ marginTop: '1rem', color: '#6B7280', fontWeight: 'bold' }}>Loading Onboarding...</p>
      </div>
    );
  }

  return (
    <div className="signup-page">
      {/* Progress bar */}
      {step < 7 && (
        <div className="signup-progress-bar">
          <motion.div
            className="signup-progress-fill"
            animate={{ width: `${((step + 1) / 8) * 100}%` }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      )}

      {/* Back button */}
      {step > 0 && step < 7 && (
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
      {step === 7 && (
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
