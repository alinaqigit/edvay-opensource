'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useInView, animate, MotionValue, PanInfo } from 'framer-motion';

// --- Card Data Configuration ---
const MODES = [
  {
    id: 'conversational',
    index: 0,
    title: 'CONVERSATIONAL',
    subtitle: 'Interactive Voice Dialogues',
    icon: '💬',
    themeColor: '#FF7E36',
    secondaryColor: '#FFB17A',
    glowColor: 'rgba(255, 126, 54, 0.28)',
    gradient: 'linear-gradient(135deg, #FF7E36, #D9480F)',
    cardBgLight: 'linear-gradient(155deg, #FFFFFF 0%, #FFFDF9 50%, #FFF5ED 100%)',
    description: 'Talk with friendly Bear AI about any subject in real time.',
    statLabel: 'Response Time',
    statValue: '< 0.2s real-time'
  },
  {
    id: 'academic',
    index: 1,
    title: 'ACADEMIC',
    subtitle: 'Curriculum & School Mastery',
    icon: '🎓',
    themeColor: '#1CB0F6',
    secondaryColor: '#6BD4FF',
    glowColor: 'rgba(28, 176, 246, 0.28)',
    gradient: 'linear-gradient(135deg, #1CB0F6, #0088CC)',
    cardBgLight: 'linear-gradient(155deg, #FFFFFF 0%, #F8FAFC 50%, #EFF6FF 100%)',
    description: 'Learn school subjects with step-by-step interactive lessons.',
    statLabel: 'Curriculum Depth',
    statValue: '100% Adaptive Syllabus'
  },
  {
    id: 'skill',
    index: 2,
    title: 'SKILL BUILDER',
    subtitle: 'Creative & Practical Skills',
    icon: '⚡',
    themeColor: '#58CC02',
    secondaryColor: '#89E23D',
    glowColor: 'rgba(88, 204, 2, 0.28)',
    gradient: 'linear-gradient(135deg, #58CC02, #46A302)',
    cardBgLight: 'linear-gradient(155deg, #FFFFFF 0%, #F8FAFC 50%, #ECFDF5 100%)',
    description: 'Build real-world creative and analytical skills through hands-on practice.',
    statLabel: 'Skill Acquisition',
    statValue: '3x Faster Practice'
  }
];

// --- Static Messages Configuration for Visuals ---
const CONVERSATIONAL_MESSAGES = [
  "Hello! Let's chat today!",
  "How are you doing, friend?",
  "I love learning with you!",
  "What is your favorite color?",
  "You are doing super great!",
  "Tell me a fun story!"
];

const ACADEMIC_MESSAGES = [
  "Let's explore science together!",
  "Can you solve this puzzle?",
  "Reading books is so fun!",
  "Let's count to one hundred!",
  "You unlocked a new level!",
  "Learning is a magic adventure!"
];

const SKILL_MESSAGES = [
  "Let's draw something beautiful!",
  "Can you code a game?",
  "Let's build a tall tower!",
  "Train your super smart brain!",
  "Try to think outside box!",
  "Create a brand new idea!"
];

// ==========================================
// 1. CONVERSATIONAL 3D VISUAL COMPONENT
// ==========================================
const Conversational3DVisual = ({ isFocused }: { isFocused: boolean }) => {
  const [bearMood, setBearMood] = useState('happy');
  const [msgIndex, setMsgIndex] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const POPUP_POSITIONS = [
    { x: -39, y: -42, rotate: -7, radius: '16px 16px 16px 4px' },
    { x: 39, y: -39, rotate: 8, radius: '16px 16px 4px 16px' },
    { x: -48, y: -3, rotate: -10, radius: '16px 16px 16px 4px' },
    { x: 48, y: -6, rotate: 9, radius: '16px 16px 4px 16px' },
    { x: -24, y: -48, rotate: -5, radius: '16px 16px 16px 4px' },
    { x: 24, y: -48, rotate: 6, radius: '16px 16px 4px 16px' }
  ];

  const currentPos = isMobile 
    ? { x: 0, y: -60, rotate: 0, radius: '16px 16px 16px 4px' } 
    : POPUP_POSITIONS[msgIndex];

  const triggerChatClick = useCallback(() => {
    setBearMood('excited');
    setMsgIndex((prev) => (prev + 1) % CONVERSATIONAL_MESSAGES.length);
    setShowPopup(true);
    setTimeout(() => setBearMood('happy'), 900);
  }, []);

  useEffect(() => {
    if (!isFocused) {
      setShowPopup(false);
      return;
    }
    setShowPopup(true);
    const timer = setInterval(() => {
      setBearMood('excited');
      setMsgIndex((prev) => (prev + 1) % CONVERSATIONAL_MESSAGES.length);
      setTimeout(() => setBearMood('happy'), 900);
    }, 3000);

    return () => clearInterval(timer);
  }, [isFocused]);

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        triggerChatClick();
      }}
      style={{
        width: '100%',
        height: '120px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        userSelect: 'none'
      }}
    >
      <AnimatePresence mode="wait">
        {showPopup && isFocused && (
          <motion.div
            key={msgIndex}
            initial={{ opacity: 0, scale: isMobile ? 0.4 : 0.6, x: currentPos.x, y: currentPos.y + 15, rotate: currentPos.rotate }}
            animate={{ opacity: 1, scale: isMobile ? 0.8 : 1, x: currentPos.x, y: currentPos.y, rotate: currentPos.rotate }}
            exit={{ opacity: 0, scale: isMobile ? 0.5 : 0.7, x: currentPos.x, y: currentPos.y - 12, rotate: currentPos.rotate }}
            transition={{ type: 'spring', damping: 14, stiffness: 240 }}
            style={{
              position: 'absolute',
              zIndex: 30,
              background: '#FFF8F2',
              border: '1.5px solid #FFD8A8',
              padding: '6px 12px',
              borderRadius: currentPos.radius,
              boxShadow: '0 6px 18px rgba(255, 126, 54, 0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              pointerEvents: 'none',
              whiteSpace: 'nowrap'
            }}
          >
            <span style={{ fontSize: '11px' }}>💬</span>
            <span style={{ fontSize: '9.5px', fontWeight: 800, color: '#D9480F', fontFamily: "var(--font-outfit), var(--font-nunito), 'Outfit', 'Nunito', system-ui, sans-serif" }}>
              {CONVERSATIONAL_MESSAGES[msgIndex]}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Soft ambient shadow pedestal */}
      <motion.div
        animate={isFocused ? { scale: [1, 1.06, 1], opacity: [0.18, 0.28, 0.18] } : { scale: 1, opacity: 0.12 }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '10px',
          width: '120px',
          height: '22px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(28, 176, 246, 0.28) 0%, rgba(28, 176, 246, 0.12) 60%, transparent 80%)',
          filter: 'blur(12px)',
          pointerEvents: 'none'
        }}
      />

      {/* Bear container with breathing idle animation */}
      <motion.div
        animate={
          bearMood === 'excited'
            ? { rotate: [0, -10, 10, -5, 0], y: [0, -18, 6, 0], scale: [1, 1.14, 1.05, 1] }
            : isFocused
              ? { rotate: [-1, 1.5, -1], y: [0, -5, 0], scale: [1, 1.02, 1] }
              : { rotate: 0, y: 0, scale: 1 }
        }
        transition={{
          duration: bearMood === 'excited' ? 0.8 : 4.5,
          repeat: bearMood === 'excited' ? 0 : Infinity,
          ease: 'easeInOut'
        }}
        style={{
          width: isMobile ? '70px' : '90px',
          height: isMobile ? '70px' : '90px',
          position: 'relative',
          zIndex: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          filter: 'drop-shadow(0 10px 15px rgba(46, 34, 24, 0.3))'
        }}
      >
        <svg viewBox="150 40 200 185" width="100%" height="100%" style={{ overflow: 'visible' }}>
          <g id="modes-bear-head" style={{ transformOrigin: "250px 180px" }}>
            {/* Left Ear */}
            <motion.g
              animate={bearMood === 'excited' ? { rotate: [-12, 12, -12, 0], scale: [1, 1.15, 1] } : {}}
              transition={{ duration: 0.6 }}
              style={{ transformOrigin: "190px 130px" }}
            >
              <circle cx="190" cy="130" r="18" fill="#FF8247" />
              <circle cx="190" cy="132" r="10" fill="#E06A33" opacity="0.4" />
            </motion.g>
            {/* Right Ear */}
            <motion.g
              animate={bearMood === 'excited' ? { rotate: [12, -12, 12, 0], scale: [1, 1.15, 1] } : {}}
              transition={{ duration: 0.6 }}
              style={{ transformOrigin: "310px 130px" }}
            >
              <circle cx="310" cy="130" r="18" fill="#FF8247" />
              <circle cx="310" cy="132" r="10" fill="#E06A33" opacity="0.4" />
            </motion.g>
            {/* Green Beanie Hat */}
            <g id="hat">
              <path d="M 215 102 Q 250 108 285 102" stroke="#3A754B" strokeWidth="18" strokeLinecap="round" fill="none" />
              <path d="M 218 102 C 218 55, 282 55, 282 102 Z" fill="#539C68" />
              <path d="M 212 102 Q 250 118 288 102" stroke="#539C68" strokeWidth="16" strokeLinecap="round" fill="none" />
              <path d="M 235 105 L 235 65 M 245 108 L 245 60 M 255 108 L 255 60 M 265 105 L 265 65" stroke="#3A754B" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
              <path d="M 225 102 L 225 105 M 240 106 L 240 109 M 260 106 L 260 109 M 275 102 L 275 105" stroke="#3A754B" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
              <motion.circle cx="250" cy="52" r="12" fill="#539C68"
                animate={isFocused ? { y: [0, -3, 0], x: [0, 4, 0] } : { y: 0, x: 0 }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            </g>
            {/* Main face */}
            <ellipse cx="250" cy="180" rx="48" ry="36" fill="#FFFBF0" />
            {/* Snout */}
            <ellipse cx="250" cy="162" rx="26" ry="14" fill="#2E2218" />
            <ellipse cx="242" cy="158" rx="8" ry="4" fill="#FFFBF0" fillOpacity="0.4" transform="rotate(-15 242 158)" />
            {/* Rosy cheeks */}
            <motion.ellipse cx="195" cy="185" rx="12" ry="8" fill="#FF6B6B"
              animate={{ opacity: [0.5, 0.85, 0.5] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.ellipse cx="305" cy="185" rx="12" ry="8" fill="#FF6B6B"
              animate={{ opacity: [0.5, 0.85, 0.5] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Eyes with natural blinking */}
            <motion.g
              animate={{ scaleY: [1, 1, 0.05, 1, 1] }}
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.88, 0.92, 0.96, 1], ease: 'easeInOut' }}
              style={{ transformOrigin: "215px 150px" }}
            >
              <ellipse cx="215" cy="150" rx="5" ry="7" fill="#2E2218" />
              <circle cx="213" cy="148" r="1.5" fill="#FFFFFF" />
            </motion.g>
            <motion.g
              animate={{ scaleY: [1, 1, 0.05, 1, 1] }}
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.88, 0.92, 0.96, 1], ease: 'easeInOut' }}
              style={{ transformOrigin: "285px 150px" }}
            >
              <ellipse cx="285" cy="150" rx="5" ry="7" fill="#2E2218" />
              <circle cx="283" cy="148" r="1.5" fill="#FFFFFF" />
            </motion.g>
            {/* Eyebrows */}
            <path d="M 205 132 Q 215 125 225 132" stroke="#2E2218" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M 275 132 Q 285 125 295 132" stroke="#2E2218" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            {/* Mouth */}
            <motion.path
              d={bearMood === 'excited' ? "M 230 188 Q 250 218 270 188 Z" : "M 235 188 Q 250 196 265 188"}
              fill={bearMood === 'excited' ? "#2E2218" : "transparent"}
              stroke="#2E2218"
              strokeWidth={bearMood === 'excited' ? "2" : "3"}
              strokeLinecap="round"
            />
          </g>
        </svg>
      </motion.div>
    </div>
  );
};

// ==========================================
// 2. ACADEMIC 3D VISUAL COMPONENT
// ==========================================
const Academic3DVisual = ({ isFocused }: { isFocused: boolean }) => {
  const [bookPulse, setBookPulse] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  const POPUP_POSITIONS = [
    { x: -39, y: -42, rotate: -6, radius: '16px 16px 16px 4px' },
    { x: 39, y: -39, rotate: 7, radius: '16px 16px 4px 16px' },
    { x: -45, y: 9, rotate: -9, radius: '16px 16px 16px 4px' },
    { x: 45, y: 12, rotate: 8, radius: '16px 16px 4px 16px' },
    { x: -21, y: -51, rotate: -5, radius: '16px 16px 16px 4px' },
    { x: 30, y: -51, rotate: 5, radius: '16px 16px 4px 16px' }
  ];

  const currentPos = POPUP_POSITIONS[msgIndex];

  const triggerBookClick = useCallback(() => {
    setBookPulse(true);
    setMsgIndex((prev) => (prev + 1) % ACADEMIC_MESSAGES.length);
    setShowPopup(true);
    setTimeout(() => setBookPulse(false), 700);
  }, []);

  useEffect(() => {
    if (!isFocused) {
      setShowPopup(false);
      return;
    }
    setShowPopup(true);
    const timer = setInterval(() => {
      setBookPulse(true);
      setMsgIndex((prev) => (prev + 1) % ACADEMIC_MESSAGES.length);
      setTimeout(() => setBookPulse(false), 700);
    }, 3000);

    return () => clearInterval(timer);
  }, [isFocused]);

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        triggerBookClick();
      }}
      style={{
        width: '100%',
        height: '120px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        userSelect: 'none'
      }}
    >
      <AnimatePresence mode="wait">
        {showPopup && isFocused && (
          <motion.div
            key={msgIndex}
            initial={{ opacity: 0, scale: 0.6, x: currentPos.x, y: currentPos.y + 15, rotate: currentPos.rotate }}
            animate={{ opacity: 1, scale: 1, x: currentPos.x, y: currentPos.y, rotate: currentPos.rotate }}
            exit={{ opacity: 0, scale: 0.7, x: currentPos.x, y: currentPos.y - 12, rotate: currentPos.rotate }}
            transition={{ type: 'spring', damping: 14, stiffness: 240 }}
            style={{
              position: 'absolute',
              zIndex: 30,
              background: '#F0F4FF',
              border: '1.5px solid #D0EBFF',
              padding: '6px 12px',
              borderRadius: currentPos.radius,
              boxShadow: '0 6px 18px rgba(28, 176, 246, 0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              pointerEvents: 'none',
              whiteSpace: 'nowrap'
            }}
          >
            <span style={{ fontSize: '11px' }}>📚</span>
            <span style={{ fontSize: '9.5px', fontWeight: 800, color: '#0088CC', fontFamily: "var(--font-outfit), var(--font-nunito), 'Outfit', 'Nunito', system-ui, sans-serif" }}>
              {ACADEMIC_MESSAGES[msgIndex]}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Soft shadow pedestal */}
      <motion.div
        animate={isFocused ? { scale: [1, 1.08, 1], opacity: [0.15, 0.25, 0.15] } : { scale: 1, opacity: 0.1 }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '8px',
          width: '120px',
          height: '14px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(28,176,246,0.45), transparent 70%)',
          filter: 'blur(8px)',
          pointerEvents: 'none'
        }}
      />

      {/* Graduation Cap */}
      <motion.div
        animate={
          bookPulse
            ? { y: [-15, 4, -2, 0], scale: [1, 1.15, 0.95, 1], rotate: [0, -8, 8, 0] }
            : isFocused
              ? { y: [0, -6, 0], rotateZ: [-2, 2, -2] }
              : { y: 0, rotateZ: 0 }
        }
        transition={{ duration: bookPulse ? 0.75 : 4, repeat: bookPulse ? 0 : Infinity, ease: 'easeInOut' }}
        style={{
          position: 'relative',
          zIndex: 8,
          marginBottom: '3px',
          transform: 'scale(0.48)',
          filter: 'drop-shadow(0 6px 10px rgba(15,23,42,0.35))'
        }}
      >
        <svg width="110" height="65" viewBox="0 0 110 65" fill="none">
          <path d="M 5 28 L 55 8 L 105 28 L 55 42 Z" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
          <path d="M 30 32 Q 55 46 80 32 L 80 42 Q 55 54 30 42 Z" fill="#0F172A" stroke="#334155" strokeWidth="1" />
          <circle cx="55" cy="28" r="4" fill="url(#modesGoldGrad)" />
          <motion.g
            animate={{ rotateZ: bookPulse ? [-35, 45, -20, 0] : [-10, 14, -10] }}
            transition={{ duration: bookPulse ? 0.75 : 3, repeat: bookPulse ? 0 : Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '80px 30px' }}
          >
            <line x1="80" y1="30" x2="92" y2="55" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="87" y="52" width="10" height="8" rx="3" fill="#FBBF24" />
          </motion.g>
          <defs>
            <linearGradient id="modesGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Open Book */}
      <motion.div
        animate={bookPulse
          ? { scale: [1, 1.1, 1], rotate: [0, -2, 2, 0] }
          : isFocused
            ? { y: [0, -3, 0], scale: [1, 1.015, 1] }
            : { y: 0, scale: 1 }
        }
        transition={{ duration: bookPulse ? 0.5 : 4, repeat: bookPulse ? 0 : Infinity, ease: 'easeInOut' }}
        style={{
          position: 'relative',
          zIndex: 6,
          transform: 'scale(0.48)',
          filter: 'drop-shadow(0 8px 12px rgba(15,23,42,0.25))'
        }}
      >
        <svg width="160" height="100" viewBox="0 0 160 100" fill="none">
          <rect x="78" y="8" width="4" height="80" rx="2" fill="#94A3B8" opacity="0.3" />
          <motion.path
            d="M 78 10 Q 76 50 78 88 L 12 82 Q 8 48 12 14 Z"
            fill="#FAFBFC"
            stroke="#CBD5E1"
            strokeWidth="1.5"
            animate={isFocused ? { d: ["M 78 10 Q 76 50 78 88 L 12 82 Q 8 48 12 14 Z", "M 78 10 Q 74 50 78 88 L 10 84 Q 6 48 10 12 Z", "M 78 10 Q 76 50 78 88 L 12 82 Q 8 48 12 14 Z"] } : {}}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <line x1="24" y1="28" x2="65" y2="28" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          <line x1="24" y1="38" x2="58" y2="38" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
          <line x1="24" y1="48" x2="62" y2="48" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          <line x1="24" y1="58" x2="52" y2="58" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
          <line x1="24" y1="68" x2="60" y2="68" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          <motion.path
            d="M 82 10 Q 84 50 82 88 L 148 82 Q 152 48 148 14 Z"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.5"
            animate={isFocused ? { d: ["M 82 10 Q 84 50 82 88 L 148 82 Q 152 48 148 14 Z", "M 82 10 Q 86 50 82 88 L 150 84 Q 154 48 150 12 Z", "M 82 10 Q 84 50 82 88 L 148 82 Q 152 48 148 14 Z"] } : {}}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <line x1="95" y1="28" x2="136" y2="28" stroke="#5BCBFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <line x1="95" y1="38" x2="130" y2="38" stroke="#A6E4FF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <line x1="95" y1="48" x2="134" y2="48" stroke="#5BCBFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <line x1="95" y1="58" x2="124" y2="58" stroke="#A6E4FF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <line x1="95" y1="68" x2="132" y2="68" stroke="#5BCBFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <path d="M 8 84 Q 80 96 152 84" stroke="#94A3B8" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.4" />
        </svg>
      </motion.div>
    </div>
  );
};

// ==========================================
// 3. SKILL 3D VISUAL COMPONENT
// ==========================================
const Skill3DVisual = ({ isFocused }: { isFocused: boolean }) => {
  const [boosted, setBoosted] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  const POPUP_POSITIONS = [
    { x: -39, y: -42, rotate: -6, radius: '16px 16px 16px 4px' },
    { x: 39, y: -39, rotate: 7, radius: '16px 16px 4px 16px' },
    { x: -48, y: 6, rotate: -9, radius: '16px 16px 16px 4px' },
    { x: 48, y: 9, rotate: 8, radius: '16px 16px 4px 16px' },
    { x: -24, y: -48, rotate: -5, radius: '16px 16px 16px 4px' },
    { x: 24, y: -48, rotate: 5, radius: '16px 16px 4px 16px' }
  ];

  const currentPos = POPUP_POSITIONS[msgIndex];

  const triggerBrainClick = useCallback(() => {
    setBoosted(true);
    setMsgIndex((prev) => (prev + 1) % SKILL_MESSAGES.length);
    setShowPopup(true);
    setTimeout(() => setBoosted(false), 700);
  }, []);

  useEffect(() => {
    if (!isFocused) {
      setShowPopup(false);
      return;
    }
    setShowPopup(true);
    const timer = setInterval(() => {
      setBoosted(true);
      setMsgIndex((prev) => (prev + 1) % SKILL_MESSAGES.length);
      setTimeout(() => setBoosted(false), 700);
    }, 3000);

    return () => clearInterval(timer);
  }, [isFocused]);

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        triggerBrainClick();
      }}
      style={{
        width: '100%',
        height: '130px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        userSelect: 'none'
      }}
    >
      <AnimatePresence mode="wait">
        {showPopup && isFocused && (
          <motion.div
            key={msgIndex}
            initial={{ opacity: 0, scale: 0.6, x: currentPos.x, y: currentPos.y + 15, rotate: currentPos.rotate }}
            animate={{ opacity: 1, scale: 1, x: currentPos.x, y: currentPos.y, rotate: currentPos.rotate }}
            exit={{ opacity: 0, scale: 0.7, x: currentPos.x, y: currentPos.y - 12, rotate: currentPos.rotate }}
            transition={{ type: 'spring', damping: 14, stiffness: 240 }}
            style={{
              position: 'absolute',
              zIndex: 30,
              background: '#F4FBF7',
              border: '1.5px solid #D3F9E8',
              padding: '6px 12px',
              borderRadius: currentPos.radius,
              boxShadow: '0 6px 18px rgba(88, 204, 2, 0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              pointerEvents: 'none',
              whiteSpace: 'nowrap'
            }}
          >
            <span style={{ fontSize: '11px' }}>💡</span>
            <span style={{ fontSize: '9.5px', fontWeight: 800, color: '#46A302', fontFamily: "var(--font-outfit), var(--font-nunito), 'Outfit', 'Nunito', system-ui, sans-serif" }}>
              {SKILL_MESSAGES[msgIndex]}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Soft shadow pedestal */}
      <motion.div
        animate={isFocused ? { scale: [1, 1.08, 1], opacity: [0.15, 0.25, 0.15] } : { scale: 1, opacity: 0.1 }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '10px',
          width: '120px',
          height: '14px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(88,204,2,0.45), transparent 70%)',
          filter: 'blur(8px)',
          pointerEvents: 'none'
        }}
      />

      {/* Brain SVG */}
      <motion.div
        animate={
          boosted
            ? { scale: [1, 1.18, 1.05, 1], rotate: [0, -6, 6, 0] }
            : isFocused
              ? { y: [0, -5, 0], scale: [1, 1.02, 1] }
              : { y: 0, scale: 1 }
        }
        transition={{
          duration: boosted ? 0.7 : 4.5,
          repeat: boosted ? 0 : Infinity,
          ease: 'easeInOut'
        }}
        style={{
          width: '85px',
          height: '85px',
          position: 'relative',
          zIndex: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          filter: 'drop-shadow(0 8px 12px rgba(5,80,60,0.3))'
        }}
      >
        <svg viewBox="0 0 200 200" width="100%" height="100%" fill="none">
          <path
            d="M 98 35 C 60 35, 30 60, 28 95 C 26 130, 45 160, 75 168 C 85 171, 95 170, 98 168 Z"
            fill="#58CC02"
            stroke="#46A302"
            strokeWidth="2"
          />
          <path
            d="M 102 35 C 140 35, 170 60, 172 95 C 174 130, 155 160, 125 168 C 115 171, 105 170, 102 168 Z"
            fill="#89E23D"
            stroke="#46A302"
            strokeWidth="2"
          />
          <path d="M 50 70 Q 70 65 80 80" stroke="#46A302" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6" />
          <path d="M 40 95 Q 60 88 78 100" stroke="#46A302" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.5" />
          <path d="M 45 120 Q 65 112 82 125" stroke="#46A302" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.5" />
          <path d="M 55 142 Q 72 136 88 148" stroke="#46A302" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4" />
          <path d="M 150 70 Q 130 65 120 80" stroke="#46A302" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6" />
          <path d="M 160 95 Q 140 88 122 100" stroke="#46A302" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.5" />
          <path d="M 155 120 Q 135 112 118 125" stroke="#46A302" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.5" />
          <path d="M 145 142 Q 128 136 112 148" stroke="#46A302" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4" />
          <path d="M 100 38 L 100 166" stroke="#398502" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
          <path d="M 92 165 Q 100 185 108 165" fill="#46A302" stroke="#398502" strokeWidth="1.5" />
          <motion.circle
            cx="100" cy="100" r="12"
            fill="url(#modesSynapseGlow)"
            animate={
              boosted
                ? { r: [12, 28, 12], opacity: [0.8, 1, 0.8] }
                : isFocused
                  ? { r: [12, 16, 12], opacity: [0.6, 1, 0.6] }
                  : { r: 12, opacity: 0.4 }
            }
            transition={{ duration: boosted ? 0.6 : 2.5, repeat: boosted ? 0 : Infinity, ease: 'easeInOut' }}
          />
          {isFocused && (
            <>
              <motion.circle cx="65" cy="80" r="3" fill="#A7F3D0"
                animate={{ opacity: [0, 0.9, 0], scale: [0.5, 1.2, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0 }}
              />
              <motion.circle cx="135" cy="80" r="3" fill="#A7F3D0"
                animate={{ opacity: [0, 0.9, 0], scale: [0.5, 1.2, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
              <motion.circle cx="55" cy="115" r="2.5" fill="#6EE7B7"
                animate={{ opacity: [0, 0.8, 0], scale: [0.5, 1.3, 0.5] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: 0.8 }}
              />
              <motion.circle cx="145" cy="115" r="2.5" fill="#6EE7B7"
                animate={{ opacity: [0, 0.8, 0], scale: [0.5, 1.3, 0.5] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: 1.2 }}
              />
            </>
          )}
          <defs>
            <radialGradient id="modesSynapseGlow">
              <stop offset="0%" stopColor="#CFF0A1" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#58CC02" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </motion.div>
    </div>
  );
};

// ==========================================
// 4. THE MODE CARD COMPONENT (NO BORDER)
// ==========================================
interface Mode {
  id: string;
  index: number;
  title: string;
  subtitle: string;
  icon: string;
  themeColor: string;
  secondaryColor: string;
  glowColor: string;
  gradient: string;
  cardBgLight: string;
  description: string;
  statLabel: string;
  statValue: string;
}

interface ModeCardProps {
  mode: Mode;
  activeIndex: number;
  activeIndexMV: MotionValue<number>;
  onSelect: (index: number) => void;
  isMobile: boolean;
  isActive: boolean;
}

const ModeCard = ({ mode, activeIndex, activeIndexMV, onSelect, isMobile, isActive }: ModeCardProps) => {
  const moduloActiveIndex = ((activeIndex % 3) + 3) % 3;
  const isFocused = mode.index === moduloActiveIndex;

  const cardRef = useRef<HTMLDivElement>(null);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFocused || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rotateYVal = ((e.clientX - centerX) / (rect.width / 2)) * 8;
    const rotateXVal = -((e.clientY - centerY) / (rect.height / 2)) * 8;

    animate(tiltX, rotateXVal, { type: 'spring', stiffness: 120, damping: 20 });
    animate(tiltY, rotateYVal, { type: 'spring', stiffness: 120, damping: 20 });
  };

  const handleMouseLeave = () => {
    animate(tiltX, 0, { type: 'spring', stiffness: 120, damping: 20 });
    animate(tiltY, 0, { type: 'spring', stiffness: 120, damping: 20 });
  };

  useEffect(() => {
    if (!isFocused) {
      animate(tiltX, 0, { type: 'spring', stiffness: 120, damping: 20 });
      animate(tiltY, 0, { type: 'spring', stiffness: 120, damping: 20 });
    }
  }, [isFocused, tiltX, tiltY]);

  const relativeAngle = useTransform(activeIndexMV, (val) => {
    const rawAngle = (mode.index - val) * 120;
    let w = ((rawAngle + 180) % 360);
    if (w < 0) w += 360;
    return w - 180;
  });

  const x = useTransform(relativeAngle, (angle) => {
    const rad = ((angle as number) * Math.PI) / 180;
    return Math.sin(rad) * 370;
  });

  const z = useTransform(relativeAngle, (angle) => {
    const rad = ((angle as number) * Math.PI) / 180;
    return Math.cos(rad) * 200;
  });

  const cardRotateY = useTransform(relativeAngle, (angle) => {
    return -(angle as number) * (24 / 120);
  });

  const totalRotateY = useTransform([cardRotateY, tiltY], ([base, hover]) => {
    return (base as number) + (hover as number);
  });

  const scale = useTransform(relativeAngle, (angle) => {
    const absAngle = Math.abs(angle as number);
    if (absAngle >= 180) return 0.6;
    if (absAngle >= 120) {
      return 0.82 - ((absAngle - 120) / 60) * 0.22;
    }
    return 1.08 - (absAngle / 120) * 0.26;
  });

  const opacity = useTransform(relativeAngle, (angle) => {
    const absAngle = Math.abs(angle as number);
    if (absAngle >= 180) return 0;
    if (absAngle <= 120) {
      return 1.0 - (absAngle / 120) * 0.25;
    }
    return 0.75 - ((absAngle - 120) / 60) * 0.75;
  });

  const blurVal = useTransform(relativeAngle, (angle) => {
    const absAngle = Math.abs(angle as number);
    if (absAngle <= 60) return 0;
    return Math.min(2.5, (absAngle - 60) * 0.0416);
  });

  const filter = useTransform([blurVal, relativeAngle], ([b, angle]) => {
    const absAngle = Math.abs(angle as number);
    const brightness = absAngle === 0 ? 1.02 : 1.02 - (absAngle / 120) * 0.2;
    return `blur(${b as number}px) brightness(${brightness})`;
  });

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => {
        if (!isFocused) {
          onSelect(mode.index);
        }
      }}
      style={{
        position: 'absolute',
        width: isMobile ? '230px' : '300px',
        maxWidth: '90vw',
        height: isMobile ? '290px' : '370px',
        /* Card gradient background, borders, 3D shadows */
        background: mode.cardBgLight || '#ffffff',
        borderRadius: '24px',
        border: isFocused
          ? `1.5px solid ${mode.themeColor}`
          : '1.5px solid rgba(0,0,0,0.1)',
        boxShadow: isFocused
          ? `0 20px 40px -12px ${mode.glowColor}, 0 8px 18px -8px rgba(0,0,0,0.3), inset 0 1px 3px rgba(255,255,255,0.9), inset 0 -2px 8px ${mode.themeColor}18`
          : '0 8px 20px -8px rgba(0,0,0,0.15), inset 0 1px 2px rgba(255,255,255,0.12)',
        cursor: isFocused ? 'default' : 'pointer',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: isMobile ? '12px 14px' : '20px 18px',
        transformStyle: 'preserve-3d',
        overflow: 'hidden',
        x,
        z,
        rotateY: totalRotateY,
        rotateX: tiltX,
        scale,
        opacity,
        filter
      }}
    >
      {/* Honeycomb Background Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        opacity: isFocused ? 0.16 : 0.06,
        maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,0.05) 30%, rgba(0,0,0,0.8) 95%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,0.05) 30%, rgba(0,0,0,0.8) 95%)',
        transition: 'opacity 0.5s ease'
      }}>
        <svg width="100%" height="100%">
          <defs>
            <pattern id={`honeycomb-${mode.id}`} x="0" y="0" width="28" height="49" patternUnits="userSpaceOnUse">
              <g stroke={mode.themeColor} strokeWidth="2" fill="none">
                <path d="M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM-0.01 58.25l13 7.5v15l-13 7.5L-13 80.75v-15l12.99-7.5zM27.99 58.25l13 7.5v15l-13 7.5L15 80.75v-15l12.99-7.5zM-0.01-15.25l13 7.5v15l-13 7.5L-13-17.75v-15l12.99-7.5zM27.99-15.25l13 7.5v15l-13 7.5L15-17.75v-15l12.99-7.5zM13.99 33.75l13 7.5v15l-13 7.5L1 56.25v-15l12.99-7.5zM-0.01 9.25l13 7.5v15l-13 7.5L-13 31.75v-15l12.99-7.5zM27.99 9.25l13 7.5v15l-13 7.5L15 31.75v-15l12.99-7.5z" />
              </g>
            </pattern>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill={`url(#honeycomb-${mode.id})`} />
        </svg>
      </div>

      {/* TOP: MODE NAME & PILL BADGE */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: isMobile ? '2px' : '4px', zIndex: 10, margin: '2px 0 8px 0' }}>
        <div style={{
          padding: isMobile ? '1.5px 5px' : '2px 7px',
          borderRadius: '99px',
          background: isFocused ? `${mode.themeColor}22` : 'rgba(128,128,128,0.1)',
          border: `1px solid ${isFocused ? mode.themeColor : 'rgba(0,0,0,0.1)'}`,
          boxShadow: isFocused ? `0 3px 8px ${mode.glowColor}44` : 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '3px'
        }}>
          <span style={{ fontSize: '8px' }}>{mode.icon}</span>
          <span style={{
            fontSize: '8px',
            fontWeight: 700,
            color: isFocused ? mode.themeColor : '#9CA3AF',
            letterSpacing: '-0.01em',
            textTransform: 'lowercase',
            fontFamily: "var(--font-nunito), 'Nunito', sans-serif"
          }}>
            mode 0{mode.index + 1}
          </span>
        </div>

        <motion.h3
          layoutId={`modes-title-${mode.id}`}
          style={{
            fontFamily: "var(--font-fredoka), 'Fredoka', sans-serif",
            fontSize: isMobile ? '16px' : '19px',
            fontWeight: 900,
            letterSpacing: '-0.01em',
            textTransform: 'lowercase',
            color: '#1B2036',
            opacity: 1,
            lineHeight: 1.1,
            margin: '1px 0 0 0',
            textAlign: 'center',
            background: isFocused ? mode.gradient : 'none',
            WebkitBackgroundClip: isFocused ? 'text' : 'none',
            WebkitTextFillColor: isFocused ? 'transparent' : 'inherit',
            filter: isFocused ? `drop-shadow(0 2px 8px ${mode.glowColor}55)` : 'none'
          }}
        >
          {mode.title}
        </motion.h3>

        {isFocused && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              fontSize: isMobile ? '7.5px' : '8.5px',
              fontWeight: 700,
              color: mode.themeColor,
              background: `${mode.themeColor}12`,
              padding: isMobile ? '1.5px 6px' : '2px 8px',
              borderRadius: '99px',
              border: `1px solid ${mode.themeColor}44`,
              letterSpacing: '-0.01em',
              textTransform: 'lowercase',
              fontFamily: "var(--font-nunito), 'Nunito', sans-serif"
            }}
          >
            {mode.subtitle}
          </motion.div>
        )}
      </div>

      {/* MIDDLE: 3D ANIMATED VISUAL */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '8px 0', zIndex: 10 }}>
        {mode.id === 'conversational' && <Conversational3DVisual isFocused={isActive && isFocused} />}
        {mode.id === 'academic' && <Academic3DVisual isFocused={isActive && isFocused} />}
        {mode.id === 'skill' && <Skill3DVisual isFocused={isActive && isFocused} />}
      </div>

      {/* BOTTOM: DESCRIPTION */}
      <motion.div
        animate={{
          opacity: isFocused ? 1 : 0,
          y: isFocused ? 0 : 20,
          scale: isFocused ? 1 : 0.92
        }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '5px',
          zIndex: 10,
          pointerEvents: isFocused ? 'auto' : 'none',
          minHeight: 'auto',
          margin: '6px 0 2px 0'
        }}
      >
        <p style={{
          fontSize: isMobile ? '10px' : '11.5px',
          fontWeight: 500,
          lineHeight: isMobile ? '1.4' : '1.55',
          color: '#4B5563',
          margin: 0,
          padding: '0 4px',
          fontFamily: "var(--font-nunito), 'Nunito', sans-serif",
          letterSpacing: '-0.01em'
        }}>
          {mode.description}
        </p>
      </motion.div>
    </motion.div>
  );
};

// ==========================================
// 5. MAIN MODES COMPONENT
// ==========================================
export default function Modes() {
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isNearViewport = useInView(sectionRef, { margin: '200px 0px' });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const [activeIndex, setActiveIndex] = useState(0);

  const activeIndexMV = useMotionValue(0);

  useEffect(() => {
    animate(activeIndexMV, activeIndex, {
      type: 'spring',
      stiffness: 80,
      damping: 18,
      mass: 0.9
    });
  }, [activeIndex, activeIndexMV]);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => prev + 1);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => prev - 1);
  }, []);

  // Auto-Showcase Loop
  useEffect(() => {
    if (!isNearViewport) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => prev + 1);
    }, 6200);
    return () => clearInterval(interval);
  }, [isNearViewport]);

  // Keyboard Navigation
  useEffect(() => {
    if (!isNearViewport) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        goToPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev, isNearViewport]);

  // Drag/Swipe
  const handleDragEnd = (event: any, info: PanInfo) => {
    const threshold = 55;
    const velocityThreshold = 300;
    if (info.offset.x < -threshold || info.velocity.x < -velocityThreshold) {
      goToNext();
    } else if (info.offset.x > threshold || info.velocity.x > velocityThreshold) {
      goToPrev();
    }
  };

  const activeMode = MODES[((activeIndex % MODES.length) + MODES.length) % MODES.length];

  return (
    <section ref={sectionRef} style={{
      width: '100%',
      paddingTop: 'clamp(12rem, 20vh, 18rem)',
      paddingBottom: 'clamp(8.4rem, 14vh, 12.6rem)',
      paddingLeft: '20px',
      paddingRight: '20px',
      position: 'relative',
      overflow: 'hidden',
      background: 'transparent'
    }}>
      {/* Ambient Radial Color Backdrop */}
      <motion.div
        animate={{
          background: `radial-gradient(circle at 50% 50%, ${activeMode.themeColor}1e 0%, transparent 65%)`
        }}
        transition={{ duration: 0.8 }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'none',
          zIndex: 1
        }}
      />

      {/* 20% Left / 80% Right Layout Container */}
      <div className="modes-layout-container">
        {/* Left 20% Column: Vertical MODES Heading */}
        <div className="modes-col-left">
          <h2 className="modes-vertical-heading">
            MODES
          </h2>
        </div>

        {/* Right 80% Column: 3D Perspective Slider Track and Navigation Buttons */}
        <div className="modes-col-right">
          {/* 3D Perspective Slider Track */}
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.16}
            onDragEnd={handleDragEnd}
            style={{
              width: '100%',
              height: '420px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              perspective: '1250px',
              transformStyle: 'preserve-3d',
              zIndex: 10,
              cursor: 'grab'
            }}
            whileTap={{ cursor: 'grabbing' }}
          >
            {MODES.map((mode) => (
              <ModeCard
                key={mode.id}
                mode={mode}
                activeIndex={activeIndex}
                activeIndexMV={activeIndexMV}
                isMobile={isMobile}
                isActive={isNearViewport}
                onSelect={(index) => {
                  const currentModulo = ((activeIndex % 3) + 3) % 3;
                  let diff = index - currentModulo;
                  if (diff === -2) diff = 1;
                  if (diff === 2) diff = -1;
                  setActiveIndex((prev) => prev + diff);
                }}
              />
            ))}
          </motion.div>

          {/* Navigation Buttons */}
          <div style={{
            display: 'flex',
            gap: '24px',
            marginTop: '60px',
            zIndex: 20,
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <button
              onClick={goToPrev}
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                border: '2px solid rgba(0,0,0,0.08)',
                borderBottom: '4px solid rgba(0,0,0,0.08)',
                background: '#ffffff',
                color: activeMode.themeColor,
                fontSize: '24px',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'transform 0.1s, border-bottom-width 0.1s, background 0.3s, border-color 0.3s',
                fontFamily: "var(--font-outfit), 'Outfit', sans-serif"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#F7F8FA';
                e.currentTarget.style.borderColor = activeMode.themeColor;
                e.currentTarget.style.borderBottomColor = activeMode.themeColor;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#ffffff';
                e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)';
                e.currentTarget.style.borderBottomColor = 'rgba(0,0,0,0.08)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderBottomWidth = '4px';
                e.currentTarget.style.marginBottom = '0px';
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = 'translateY(2px)';
                e.currentTarget.style.borderBottomWidth = '2px';
                e.currentTarget.style.marginBottom = '2px';
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderBottomWidth = '4px';
                e.currentTarget.style.marginBottom = '0px';
              }}
              title="Previous Mode"
            >
              ←
            </button>
            <button
              onClick={goToNext}
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                border: '2px solid rgba(0,0,0,0.08)',
                borderBottom: '4px solid rgba(0,0,0,0.08)',
                background: '#ffffff',
                color: activeMode.themeColor,
                fontSize: '24px',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'transform 0.1s, border-bottom-width 0.1s, background 0.3s, border-color 0.3s',
                fontFamily: "var(--font-outfit), 'Outfit', sans-serif"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#F7F8FA';
                e.currentTarget.style.borderColor = activeMode.themeColor;
                e.currentTarget.style.borderBottomColor = activeMode.themeColor;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#ffffff';
                e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)';
                e.currentTarget.style.borderBottomColor = 'rgba(0,0,0,0.08)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderBottomWidth = '4px';
                e.currentTarget.style.marginBottom = '0px';
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = 'translateY(2px)';
                e.currentTarget.style.borderBottomWidth = '2px';
                e.currentTarget.style.marginBottom = '2px';
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderBottomWidth = '4px';
                e.currentTarget.style.marginBottom = '0px';
              }}
              title="Next Mode"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
