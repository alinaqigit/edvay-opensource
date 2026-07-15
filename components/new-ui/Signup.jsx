"use client";
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Eye, EyeSlash, CheckCircle, Sparkle } from '@phosphor-icons/react';
import SignupBear from './SignupBear';
import { useAuth } from '../../contexts/AuthContext';

export default function Signup() {
  const [step, setStep] = useState(0); // 0-9
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [profile, setProfile] = useState({
    name: '',
    age: null,
    grade: '',
    favSubjects: [],
    struggles: [],
    learningStyle: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [demoTopic, setDemoTopic] = useState('');
  const [demoResponse, setDemoResponse] = useState('');
  const [demoStreaming, setDemoStreaming] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const { supabase, refreshPupil } = useAuth();
  
  const router = useRouter();
  const navigate = (path) => router.push(path);

  // Load profile from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('edvay-signup');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProfile(parsed.profile || {});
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
    setStep((s) => Math.min(s + 1, 9));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  // ── Step definitions ────────────────────────────────────────
  const STEPS = [
    { id: 'welcome', bearState: 'waving', bearSpeech: "hey there! 👋 i'm barnaby. let's set up your learning brain!" },
    { id: 'name', bearState: 'curious', bearSpeech: 'first things first — what should i call you?' },
    { id: 'age', bearState: 'thinking', bearSpeech: 'and how old are you? this helps me talk your language.' },
    { id: 'grade', bearState: 'pointing', bearSpeech: 'which grade are you in right now?' },
    { id: 'favSubjects', bearState: 'excited', bearSpeech: 'ooh, the fun part — what subjects do you love? 🤩' },
    { id: 'struggles', bearState: 'gentle', bearSpeech: 'and which ones are a bit tricky? no judgment, i promise 🫢' },
    { id: 'learningStyle', bearState: 'curious', bearSpeech: 'one more thing — how do you learn best?' },
    { id: 'demo', bearState: 'presenting', bearSpeech: 'check this out — type any topic and watch the magic! ✨' },
    { id: 'account', bearState: 'waving', bearSpeech: "that was cool right? let's save your profile so we never forget!" },
    {
      id: 'celebrate',
      bearState: 'celebrate',
      bearSpeech: profile.name ? `welcome, ${profile.name}! 🎉` : 'welcome to edvay! 🎉',
    },
  ];

  // Override bear state when password field is focused on the account step
  const currentStep = STEPS[step];
  const currentBearState =
    step === 8 && focusedField === 'password' ? 'privacy' : currentStep.bearState;

  // ── Data ────────────────────────────────────────────────────
  const SUBJECTS = [
    { id: 'math', emoji: '🔢', label: 'Math' },
    { id: 'science', emoji: '🔬', label: 'Science' },
    { id: 'english', emoji: '📖', label: 'English' },
    { id: 'history', emoji: '🌍', label: 'History' },
    { id: 'art', emoji: '🎨', label: 'Art' },
    { id: 'coding', emoji: '💻', label: 'Coding' },
    { id: 'languages', emoji: '🇪🇸', label: 'Languages' },
    { id: 'health', emoji: '🏃', label: 'Health/PE' },
  ];

  const LEARNING_STYLES = [
    { id: 'visual', emoji: '👁️', label: 'Visual', desc: 'Diagrams, charts & images' },
    { id: 'reading', emoji: '📖', label: 'Reading/Writing', desc: 'Step-by-step text' },
    { id: 'handson', emoji: '🖐️', label: 'Hands-on', desc: 'Interactive examples' },
    { id: 'listening', emoji: '👂', label: 'Listening', desc: 'Stories & analogies' },
  ];

  const AGES = [10, 11, 12, 13, 14, 15];

  const GRADES = [
    { id: '5th', label: '5th Grade' },
    { id: '6th', label: '6th Grade' },
    { id: '7th', label: '7th Grade' },
    { id: '8th', label: '8th Grade' },
    { id: '9th', label: '9th Grade' },
  ];

  // ── Validation ──────────────────────────────────────────────
  const canContinue = () => {
    switch (step) {
      case 0:
        return true; // welcome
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
      case 7:
        return true; // demo is optional
      case 8:
        return profile.email.includes('@') && profile.password.length >= 6;
      default:
        return true;
    }
  };

  // ── LLM Demo simulation ────────────────────────────────────
  const LLM_RESPONSES = {
    photosynthesis: `hey {name}! 🌱 imagine the leaf is a tiny solar kitchen. sunlight acts like the stove, water comes up from the roots, and CO₂ sneaks in through tiny leaf pores. the leaf "cooks" all of it into energy sugar — that's the plant's food!`,
    fractions: `yo {name}! 🍕 think of a pizza cut into 8 slices. if you eat 3 slices, you ate 3/8 of the pizza. the bottom number (8) tells you how many total pieces, and the top (3) tells you how many you grabbed. that's literally all fractions are!`,
    gravity: `hey {name}! 🌍 gravity is like an invisible magnet inside Earth. it pulls everything toward the ground — that's why you don't float away! the bigger something is, the stronger its pull. Earth is HUGE, so it pulls you down pretty hard.`,
    default: `hey {name}! great question about "{topic}"! 🧠 let me break this down in a way that makes sense for {grade}...`,
  };

  const simulateLLM = useCallback(
    (topic) => {
      setDemoStreaming(true);
      setDemoResponse('');
      const key = topic.toLowerCase().trim();
      let template = LLM_RESPONSES[key] || LLM_RESPONSES.default;
      const fullResponse = template
        .replace(/{name}/g, profile.name || 'friend')
        .replace(/{topic}/g, topic)
        .replace(/{grade}/g, profile.grade || 'your grade');

      let i = 0;
      const interval = setInterval(() => {
        if (i < fullResponse.length) {
          setDemoResponse((prev) => prev + fullResponse[i]);
          i++;
        } else {
          clearInterval(interval);
          setDemoStreaming(false);
        }
      }, 25);
    },
    [profile.name, profile.grade]
  );

  const handleSignUp = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      if (!supabase) {
        throw new Error('Supabase not configured');
      }
      
      const { data, error } = await supabase.auth.signUp({
        email: profile.email,
        password: profile.password,
        options: {
          data: {
            name: profile.name,
            fav_subjects: profile.favSubjects,
            struggles: profile.struggles,
            learning_style: profile.learningStyle
          }
        }
      });
      
      if (error) throw error;
      if (!data.user) throw new Error('Signup failed - no user returned');

      const { error: upsertError } = await supabase.from('pupil').upsert(
        {
          user_id: data.user.id,
          age: profile.age ?? null,
          grade: profile.grade,
          school_id: 'default-school',
          school_name: 'Default School',
          school_city: 'Default City',
          current_step: 4,
          is_complete: true,
        },
        { onConflict: 'user_id' }
      );

      if (upsertError) throw upsertError;

      await refreshPupil();
      goNext();
    } catch (e) {
      console.error(e);
      setErrorMsg(e.message || 'Something went wrong during signup.');
    } finally {
      setLoading(false);
    }
  };

  // ── Confetti ────────────────────────────────────────────────
  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 3,
    color: ['#58CC02', '#1CB0F6', '#FF9600', '#CE82FF', '#FF4B4B', '#FFC800'][
      Math.floor(Math.random() * 6)
    ],
    size: 6 + Math.random() * 8,
    rotation: Math.random() * 360,
  }));

  // ── Transition variants ─────────────────────────────────────
  const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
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
              we'll set up your learning profile in just a few quick steps. it's fast, fun, and
              barnaby will guide you!
            </p>
            <motion.button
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

      // Step 6 — Learning Style (single-select, auto-advance)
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

      // Step 7 — LLM Demo
      case 7:
        return (
          <div>
            <h2 className="signup-step-title">try the magic ✨</h2>
            <p className="signup-step-subtitle">
              type any school topic and watch edvay ai explain it just for you
            </p>
            <div className="signup-demo-chat">
              <div className="signup-demo-input-row">
                <input
                  type="text"
                  className="signup-text-input"
                  placeholder="e.g. photosynthesis, fractions, gravity..."
                  value={demoTopic}
                  onChange={(e) => setDemoTopic(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === 'Enter' &&
                    demoTopic.trim() &&
                    !demoStreaming &&
                    simulateLLM(demoTopic)
                  }
                />
                <motion.button
                  className="signup-demo-send-btn"
                  onClick={() =>
                    demoTopic.trim() && !demoStreaming && simulateLLM(demoTopic)
                  }
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={!demoTopic.trim() || demoStreaming}
                >
                  {demoStreaming ? '...' : 'Ask'}
                </motion.button>
              </div>
              {demoResponse && (
                <motion.div
                  className="signup-demo-response"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="signup-demo-response-header">
                    <Sparkle weight="fill" size={16} color="#58CC02" />
                    <span>
                      Tailored for {profile.grade || 'your grade'} ·{' '}
                      {profile.learningStyle || 'your style'}
                    </span>
                  </div>
                  <p>
                    {demoResponse}
                    {demoStreaming && <span className="signup-cursor-blink">|</span>}
                  </p>
                </motion.div>
              )}
            </div>
            <motion.button
              className="signup-cta-btn"
              onClick={goNext}
              whileHover={{ scale: 1.05, filter: 'brightness(1.08)' }}
              whileTap={{ scale: 0.95 }}
            >
              CONTINUE
            </motion.button>
          </div>
        );

      // Step 8 — Account creation
      case 8:
        return (
          <div>
            <h2 className="signup-step-title">save your profile</h2>
            <p className="signup-step-subtitle">
              create an account so we never lose your learning data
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
                />
                <button
                  className="signup-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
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

      // Step 9 — Celebration
      case 9:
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
              <motion.button
                className="signup-cta-btn"
                onClick={() => {
                  localStorage.removeItem('edvay-signup');
                  navigate('/chat');
                }}
                whileHover={{ scale: 1.05, filter: 'brightness(1.08)' }}
                whileTap={{ scale: 0.95 }}
              >
                START LEARNING
              </motion.button>
            </motion.div>
          </div>
        );

      default:
        return null;
    }
  };

  // ── Render ──────────────────────────────────────────────────
  return (
    <div className="signup-page">
      {/* Progress bar */}
      {step < 9 && (
        <div className="signup-progress-bar">
          <motion.div
            className="signup-progress-fill"
            animate={{ width: `${((step + 1) / 10) * 100}%` }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      )}

      {/* Back button */}
      {step > 0 && step < 9 && (
        <motion.button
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
            size={300}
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
      {step === 9 && (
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
              initial={{ y: -20, opacity: 1, rotate: p.rotation }}
              animate={{ y: '100vh', opacity: [1, 1, 0], rotate: p.rotation + 720 }}
              transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
