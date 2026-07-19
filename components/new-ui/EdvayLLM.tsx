"use client";
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useInView, Variants } from 'framer-motion';
import {
  Brain,
  Plus,
  PaperPlaneRight,
  Microphone,
  CaretDown,
  Cpu,
  Exam,
  Star,
  Trophy,
} from '@phosphor-icons/react';
import Link from 'next/link';
import EdvayLogo from './EdvayLogo';
import SignupBear from './SignupBear';

interface EdvayRocketMarkProps {
  size?: number;
  color?: string;
}

function EdvayRocketMark({ size = 16, color = "currentColor" }: EdvayRocketMarkProps) {
  return (
    <svg width={size} height={size} viewBox="320 50 80 120" style={{ transform: 'rotate(-14deg)' }}>
      <g fill={color}>
        <path d="M 333 144 L 343 144 L 340 162 L 329 162 Z" />
        <path d="M 353 144 L 367 144 L 365 166 L 355 166 Z" />
        <path d="M 377 144 L 387 144 L 391 162 L 380 162 Z" />
        <path d="M 360 56 C 343 70, 333 94, 329 138 C 339 138, 349 138, 360 124 C 371 138, 381 138, 391 138 C 387 94, 377 70, 360 56 Z" />
      </g>
      {/* Porthole transparent (or specific color) to show background through */}
      <circle cx="360" cy="94" r="11" fill="transparent" stroke={color} strokeWidth="3" />
    </svg>
  );
}

/* ─── animation presets ─── */
const sectionVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

interface QuizQuestion {
  q: string;
  opts: string[];
  correct: number;
}

interface DemoTopic {
  topic: string;
  emoji: string;
  chipIndex: number;
  response: string;
  quiz: QuizQuestion[];
}

/* ─── demo topic data with quiz ─── */
const DEMO_TOPICS: DemoTopic[] = [
  {
    topic: 'photosynthesis',
    emoji: '🌿',
    chipIndex: 0,
    response:
      'hey! 🌱 imagine the leaf is a tiny solar kitchen. sunlight acts like the stove, water comes up from the roots, and CO₂ sneaks in through tiny leaf pores. the leaf "cooks" all of it into glucose — that\'s the plant\'s food!',
    quiz: [
      { q: 'What do plants use to make food?', opts: ['Sunlight & CO₂', 'Soil & rocks', 'Wind & rain', 'Sand & salt'], correct: 0 },
      { q: 'What does photosynthesis produce?', opts: ['Carbon dioxide', 'Glucose & oxygen', 'Nitrogen', 'Helium'], correct: 1 },
      { q: 'Where does photosynthesis happen?', opts: ['In roots', 'In bark', 'In leaves', 'In flowers'], correct: 2 },
    ],
  },
  {
    topic: 'world war 2',
    emoji: '🌍',
    chipIndex: 1,
    response:
      'so picture this 🗺️ — in the 1930s, some countries wanted more power and land. germany, italy, and japan formed a team, and the rest of the world had to stop them. it lasted 6 years and changed everything about how countries work together.',
    quiz: [
      { q: 'When did World War 2 begin?', opts: ['1939', '1914', '1945', '1929'], correct: 0 },
      { q: 'Which were the Axis powers?', opts: ['UK & France', 'Germany, Italy & Japan', 'USA & Russia', 'China & India'], correct: 1 },
      { q: 'How long did the war last?', opts: ['2 years', '4 years', '6 years', '10 years'], correct: 2 },
    ],
  },
  {
    topic: 'how computers work',
    emoji: '💻',
    chipIndex: 2,
    response:
      'think of a computer like a super-fast brain 🧠 — it only understands two things: on and off (1s and 0s). your keyboard sends tiny signals, the CPU processes millions per second, and the screen shows the result!',
    quiz: [
      { q: 'What language do computers use?', opts: ['Binary (1s and 0s)', 'English', 'Morse code', 'Roman numerals'], correct: 0 },
      { q: 'What processes instructions?', opts: ['The monitor', 'The CPU', 'The keyboard', 'The mouse'], correct: 1 },
      { q: 'What does RAM help with?', opts: ['Storage', 'Display', 'Temporary memory', 'Internet'], correct: 2 },
    ],
  },
  {
    topic: 'gravity',
    emoji: '🪐',
    chipIndex: 3,
    response:
      "gravity is like an invisible magnet that everything with mass has ⬇️ — the bigger the object, the stronger the pull. earth pulls you down so you don't float away, and the sun's gravity keeps earth spinning in orbit!",
    quiz: [
      { q: 'What causes gravity?', opts: ['Mass', 'Color', 'Temperature', 'Speed'], correct: 0 },
      { q: 'Who described gravity laws?', opts: ['Einstein', 'Isaac Newton', 'Galileo', 'Hawking'], correct: 1 },
      { q: "What keeps planets in orbit?", opts: ['Wind', 'Magnets', "Sun's gravity", 'Dark matter'], correct: 2 },
    ],
  },
];

const CHIPS = ['photosynthesis', 'world war 2', 'how computers work', 'gravity'];

/*
 * Full animation loop:
 * empty → highlight → typing → send → ai-typing → streaming → chat-pause →
 * quiz-pulse → quiz-loading → quiz-q0 → quiz-q1 → quiz-q2 → quiz-results →
 * reset → (loop forever)
 */

/* ─── animated chat demo component ─── */
function ChatDemoAnimation() {
  const [phase, setPhase] = useState('empty');
  const [topicIdx, setTopicIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [wordsRevealed, setWordsRevealed] = useState(0);
  const [hasLooped, setHasLooped] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(-1);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapperRef, { amount: 0.15 });
  const timers = useRef<{ timeouts: NodeJS.Timeout[]; interval: NodeJS.Timeout | null }>({ timeouts: [], interval: null });

  const topic = DEMO_TOPICS[topicIdx];
  const topicName = topic.topic;
  const responseWords = topic.response.split(' ');
  const wordCount = responseWords.length;

  const clearTimers = useCallback(() => {
    timers.current.timeouts.forEach((t) => clearTimeout(t));
    timers.current.timeouts = [];
    if (timers.current.interval) {
      clearInterval(timers.current.interval);
      timers.current.interval = null;
    }
  }, []);

  /* ── phase state machine ── */
  useEffect(() => {
    if (!isInView) {
      clearTimers();
      return;
    }
    clearTimers();

    // helper: schedule a timeout (supports multiple concurrent timers)
    const dt = (fn: () => void, ms: number) => {
      timers.current.timeouts.push(setTimeout(fn, ms));
    };

    switch (phase) {
      /* ── chat flow ── */
      case 'empty':
        dt(() => setPhase('highlight'), 1500);
        break;

      case 'highlight':
        dt(() => {
          setTypedText('');
          setPhase('typing');
        }, 800);
        break;

      case 'typing': {
        let i = 0;
        timers.current.interval = setInterval(() => {
          i++;
          setTypedText(topicName.slice(0, i));
          if (i >= topicName.length) {
            if (timers.current.interval) clearInterval(timers.current.interval);
            dt(() => setPhase('send'), 400);
          }
        }, 55);
        break;
      }

      case 'send':
        dt(() => setPhase('ai-typing'), 500);
        break;

      case 'ai-typing':
        dt(() => {
          setWordsRevealed(0);
          setPhase('streaming');
        }, 1200);
        break;

      case 'streaming': {
        let w = 0;
        timers.current.interval = setInterval(() => {
          w++;
          setWordsRevealed(w);
          if (w >= wordCount) {
            if (timers.current.interval) clearInterval(timers.current.interval);
            dt(() => setPhase('chat-pause'), 400);
          }
        }, 80);
        break;
      }

      case 'chat-pause':
        dt(() => setPhase('quiz-pulse'), 1200);
        break;

      /* ── quiz flow ── */
      case 'quiz-pulse':
        dt(() => setPhase('quiz-loading'), 800);
        break;

      case 'quiz-loading':
        dt(() => {
          setSelectedAnswer(-1);
          setPhase('quiz-q0');
        }, 1000);
        break;

      case 'quiz-q0':
        setSelectedAnswer(-1);
        dt(() => setSelectedAnswer(topic.quiz[0].correct), 700);
        dt(() => setPhase('quiz-q1'), 1400);
        break;

      case 'quiz-q1':
        setSelectedAnswer(-1);
        dt(() => setSelectedAnswer(topic.quiz[1].correct), 550);
        dt(() => setPhase('quiz-q2'), 1100);
        break;

      case 'quiz-q2':
        setSelectedAnswer(-1);
        dt(() => setSelectedAnswer(topic.quiz[2].correct), 400);
        dt(() => setPhase('quiz-results'), 900);
        break;

      case 'quiz-results':
        setHasLooped(true);
        dt(() => setPhase('reset'), 2200);
        break;

      /* ── reset & loop ── */
      case 'reset':
        dt(() => {
          setTopicIdx((prev) => (prev + 1) % DEMO_TOPICS.length);
          setTypedText('');
          setWordsRevealed(0);
          setSelectedAnswer(-1);
          setPhase('empty');
        }, 500);
        break;

      default:
        break;
    }

    return clearTimers;
  }, [phase, isInView, clearTimers, topicName, wordCount, topic.quiz]);

  /* ── derived display state ── */
  const showEmpty = ['empty', 'highlight', 'typing'].includes(phase);
  const showChat = ['send', 'ai-typing', 'streaming', 'chat-pause', 'quiz-pulse'].includes(phase);
  const showQuizLoading = phase === 'quiz-loading';
  const showQuiz = ['quiz-q0', 'quiz-q1', 'quiz-q2'].includes(phase);
  const showResults = phase === 'quiz-results';
  const isGlowing = ['streaming', 'chat-pause', 'quiz-results'].includes(phase);
  const isResetting = phase === 'reset';
  const sendActive = phase === 'typing' && typedText.length > 0;
  const quizQNum = phase === 'quiz-q0' ? 0 : phase === 'quiz-q1' ? 1 : phase === 'quiz-q2' ? 2 : -1;
  const currentQuestion = quizQNum >= 0 ? topic.quiz[quizQNum] : null;

  /* ── zoom in/out scaling based on interaction phase ── */
  const getCardScale = () => {
    switch (phase) {
      case 'empty': return 1;
      case 'highlight': return 1.025;
      case 'typing': return 1.012;
      case 'send': return 1.02;
      case 'ai-typing': return 1.015;
      case 'streaming': return 1.03;
      case 'chat-pause': return 1.01;
      case 'quiz-pulse': return 1.025;
      case 'quiz-loading': return 1.015;
      case 'quiz-q0':
      case 'quiz-q1':
      case 'quiz-q2': return 1.035;
      case 'quiz-results': return 1.05;
      case 'reset': return 0.96;
      default: return 1;
    }
  };

  /* ── dynamic bear expressions across loop ── */
  const getBearState = () => {
    switch (phase) {
      case 'empty': return 'waving';
      case 'highlight': return 'curious';
      case 'typing': return 'writing';
      case 'send':
      case 'ai-typing': return 'thinking';
      case 'streaming':
      case 'chat-pause': return 'reading';
      case 'quiz-pulse':
      case 'quiz-loading': return 'thinking';
      case 'quiz-q0':
      case 'quiz-q1':
      case 'quiz-q2': return selectedAnswer >= 0 ? 'clapping' : 'curious';
      case 'quiz-results': return 'victory';
      default: return 'waving';
    }
  };

  /* ── virtual mouse cursor coordinates ── */
  const getCursorPos = () => {
    switch (phase) {
      case 'empty': return { left: '80%', top: '78%', opacity: 0, scale: 1 };
      case 'highlight': return { left: '50%', top: '38%', opacity: 1, scale: [1, 0.85, 1] };
      case 'typing': return { left: '68%', top: '86%', opacity: 1, scale: 1 };
      case 'send': return { left: '88%', top: '88%', opacity: 1, scale: [1, 0.8, 1] };
      case 'ai-typing': return { left: '82%', top: '65%', opacity: 0.6, scale: 1 };
      case 'streaming': return { left: '72%', top: '50%', opacity: 0.7, scale: 1 };
      case 'chat-pause':
      case 'quiz-pulse': return { left: '88%', top: '88%', opacity: 1, scale: [1, 0.8, 1] };
      case 'quiz-loading': return { left: '50%', top: '50%', opacity: 0.6, scale: 1 };
      case 'quiz-q0':
      case 'quiz-q1':
      case 'quiz-q2': return { left: '55%', top: `${52 + (selectedAnswer >= 0 ? selectedAnswer : 1) * 12}%`, opacity: 1, scale: selectedAnswer >= 0 ? [1, 0.8, 1] : 1 };
      case 'quiz-results': return { left: '62%', top: '36%', opacity: 0.85, scale: 1 };
      case 'reset': return { left: '80%', top: '78%', opacity: 0, scale: 0.8 };
      default: return { left: '80%', top: '78%', opacity: 0, scale: 1 };
    }
  };

  return (
    <div className="chat-demo-wrapper" ref={wrapperRef}>
      <motion.div
        className={`chat-demo-card${isGlowing ? ' glow-active' : ''}`}
        animate={{
          scale: getCardScale(),
          opacity: isResetting ? 0 : 1,
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* ── mini top bar ── */}
        <div className="demo-topbar">
          <div className="demo-topbar-left" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div className="demo-mac-controls" style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }} />
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }} />
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }} />
            </div>
            <div className="demo-logo" style={{ display: 'flex', alignItems: 'center', marginTop: '-2px', marginBottom: '-2px' }}>
              <EdvayLogo height={24} />
            </div>
          </div>
          <div className="demo-new-chat-btn">
            <Plus size={10} weight="bold" />
            <span>New chat</span>
          </div>
        </div>

        {/* ── chat content area (layered) ── */}
        <div className="demo-chat-area">
          {/* ── Virtual Mouse Cursor Overlay ── */}
          <motion.div
            className="demo-virtual-cursor"
            animate={getCursorPos()}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <svg width="22" height="24" viewBox="0 0 22 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="demo-cursor-pointer-svg">
              <path d="M2.5 1.5L18.5 12L10.5 13.5L15 21.5L12 23L7.5 15L2.5 19.5V1.5Z" fill="#1B2036" stroke="#FFFFFF" strokeWidth="2.2" strokeLinejoin="round" />
            </svg>
            <motion.div
              key={`click-${phase}-${selectedAnswer}`}
              className="demo-cursor-click-ring"
              initial={{ scale: 0, opacity: 0 }}
              animate={
                ['highlight', 'send', 'quiz-pulse'].includes(phase) || (showQuiz && selectedAnswer >= 0)
                  ? { scale: [0, 2.2], opacity: [0.85, 0] }
                  : { opacity: 0 }
              }
              transition={{ duration: 0.45 }}
            />
          </motion.div>

          {/* ▸ layer 1: empty state */}
          <div className={`demo-layer demo-empty-state${showEmpty ? ' active' : ''}`}>
            <div className="demo-bear-empty-slot">
              <SignupBear state={getBearState() as any} size={110} speechVisible={false} />
            </div>
            <p className="demo-heading">what would you like to learn today?</p>
            <p className="demo-subtext">type a topic and edvay llm will explain it at your level</p>
            <div className="demo-chips">
              {CHIPS.map((chip, i) => (
                <span
                  key={chip}
                  className={`demo-chip${(phase === 'highlight' || phase === 'typing') && topic.chipIndex === i ? ' highlighted' : ''
                    }`}
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* ▸ layer 2: chat messages */}
          <div className={`demo-layer demo-chat-messages${showChat ? ' active' : ''}`}>
            {showChat && (
              <>
                <motion.div
                  className="demo-user-bubble"
                  initial={{ opacity: 0, y: 12, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {topic.topic} {topic.emoji}
                </motion.div>

                <AnimatePresence mode="wait">
                  {phase === 'ai-typing' && (
                    <motion.div
                      key="typing-dots"
                      className="demo-ai-row"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="demo-ai-avatar">
                        <EdvayRocketMark size={14} color="#ffffff" />
                      </div>
                      <div className="demo-typing-dots">
                        <span /><span /><span />
                      </div>
                    </motion.div>
                  )}

                  {(phase === 'streaming' || phase === 'chat-pause' || phase === 'quiz-pulse') && (
                    <motion.div
                      key="ai-response"
                      className="demo-ai-row"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="demo-ai-avatar">
                        <EdvayRocketMark size={14} color="#ffffff" />
                      </div>
                      <p className="demo-ai-text">
                        {responseWords.slice(0, wordsRevealed).join(' ')}
                        {phase === 'streaming' && <span className="demo-cursor">|</span>}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </div>

          {/* ▸ layer 3: quiz loading */}
          <div className={`demo-layer demo-quiz-loading-layer${showQuizLoading ? ' active' : ''}`}>
            <div className="demo-loading-content">
              <div className="demo-loading-spinner" />
              <p className="demo-loading-text">generating quiz...</p>
              <p className="demo-loading-topic">{topic.topic} {topic.emoji}</p>
            </div>
          </div>

          {/* ▸ layer 4: quiz questions */}
          <div className={`demo-layer demo-quiz-view${showQuiz ? ' active' : ''}`}>
            {showQuiz && currentQuestion && (
              <>
                <div className="demo-quiz-header">
                  <span className="demo-quiz-badge">
                    <Exam size={12} weight="bold" />
                    <span>{topic.topic}</span>
                  </span>
                  <span className="demo-quiz-progress">{quizQNum + 1}/3</span>
                </div>

                <motion.p
                  key={`q-${quizQNum}`}
                  className="demo-quiz-question"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  {currentQuestion.q}
                </motion.p>

                <div className="demo-quiz-options">
                  {currentQuestion.opts.map((opt, i) => (
                    <motion.div
                      key={`${quizQNum}-opt-${i}`}
                      className={`demo-quiz-option${selectedAnswer === i ? ' selected' : ''}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: i * 0.04 }}
                    >
                      <span className="demo-option-dot">
                        {selectedAnswer === i ? '✓' : ''}
                      </span>
                      <span>{opt}</span>
                    </motion.div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* ▸ layer 5: quiz results */}
          <div className={`demo-layer demo-quiz-results${showResults ? ' active' : ''}`}>
            {phase === 'quiz-results' && (
              <>
                {/* Sleek Animated Achievement / Trophy Card */}
                <div className="demo-results-achievement-card">
                  <motion.div
                    className="demo-badge-icon-wrapper"
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 15, delay: 0.15 }}
                  >
                    <Trophy size={46} weight="fill" className="demo-results-trophy" />
                    {/* Floating gold stars above Trophy */}
                    <motion.div
                      className="demo-results-star star-left"
                      initial={{ scale: 0, y: 0, rotate: 0 }}
                      animate={{ scale: 1, y: -20, x: -20, rotate: -15 }}
                      transition={{ type: 'spring', stiffness: 220, delay: 0.35 }}
                    >
                      <Star size={15} weight="fill" />
                    </motion.div>
                    <motion.div
                      className="demo-results-star star-center"
                      initial={{ scale: 0, y: 0, rotate: 0 }}
                      animate={{ scale: 1.25, y: -32, rotate: 12 }}
                      transition={{ type: 'spring', stiffness: 220, delay: 0.45 }}
                    >
                      <Star size={18} weight="fill" />
                    </motion.div>
                    <motion.div
                      className="demo-results-star star-right"
                      initial={{ scale: 0, y: 0, rotate: 0 }}
                      animate={{ scale: 1, y: -20, x: 20, rotate: 18 }}
                      transition={{ type: 'spring', stiffness: 220, delay: 0.55 }}
                    >
                      <Star size={15} weight="fill" />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Staggered Floating Confetti Particles */}
                <div className="demo-results-particles">
                  {[...Array(8)].map((_, i) => {
                    const angle = (i * 360) / 8;
                    const rad = (angle * Math.PI) / 180;
                    const xDest = Math.cos(rad) * 60;
                    const yDest = Math.sin(rad) * 60;
                    const colors = ['#FFD700', '#58CC02', '#1CB0F6', '#CE82FF', '#FF5B5B'];
                    const color = colors[i % colors.length];
                    return (
                      <motion.div
                        key={i}
                        className="demo-particle"
                        style={{
                          background: color,
                          position: 'absolute',
                          width: i % 2 === 0 ? '6px' : '4px',
                          height: i % 2 === 0 ? '6px' : '4px',
                          borderRadius: i % 3 === 0 ? '50%' : '0%',
                          transform: 'rotate(45deg)',
                        }}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                        animate={{
                          x: xDest,
                          y: yDest,
                          opacity: 0,
                          scale: [0.5, 1.2, 0],
                        }}
                        transition={{
                          duration: 1.2,
                          ease: 'easeOut',
                          delay: 0.25,
                        }}
                      />
                    );
                  })}
                </div>

                <motion.div
                  className="demo-results-ring-wrapper"
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <svg viewBox="0 0 64 64" className="demo-score-ring">
                    <circle cx="32" cy="32" r="28" className="ring-bg" />
                    <circle cx="32" cy="32" r="28" className="ring-fill" />
                  </svg>
                  <span className="demo-score-number">100%</span>
                </motion.div>
                <motion.p
                  className="demo-results-title"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.3 }}
                >
                  🎉 perfect score!
                </motion.p>
                <motion.p
                  className="demo-results-sub"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.45 }}
                >
                  3/3 correct · {topic.topic}
                </motion.p>

                {/* Gamified reward stats badges */}
                <div className="demo-results-rewards-row">
                  <motion.span
                    className="demo-reward-badge xp-badge"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 }}
                  >
                    ⚡ +15 XP
                  </motion.span>
                  <motion.span
                    className="demo-reward-badge streak-badge"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.7 }}
                  >
                    🔥 5 Day Streak
                  </motion.span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* ── mini input bar with quiz button ── */}
        <div className="demo-input-area">
          <div className="demo-input-row">
            <div className={`demo-input-bar${sendActive ? ' has-text' : ''}`}>
              <span className="demo-input-icon">
                <Plus size={13} weight="bold" />
              </span>
              <span className="demo-input-text">
                {phase === 'typing' && typedText ? (
                  <>
                    {typedText}
                    <span className="demo-cursor">|</span>
                  </>
                ) : (
                  <span className="demo-placeholder">Ask Edvay</span>
                )}
              </span>
              <span className="demo-model-badge">
                Pro <CaretDown size={8} weight="bold" />
              </span>
              <span className="demo-input-icon mic">
                <Microphone size={13} />
              </span>
              <span className={`demo-send-btn${sendActive ? ' active' : ''}`}>
                <PaperPlaneRight size={11} weight="fill" />
              </span>
            </div>
            <span className={`demo-quiz-btn${phase === 'quiz-pulse' ? ' pulse' : ''}`}>
              <Exam size={11} weight="bold" />
              <span>quiz</span>
            </span>
          </div>
        </div>
      </motion.div>

      {/* ── CTA button (white, appears after first loop) ── */}
      <AnimatePresence>
        {hasLooped && (
          <motion.div
            className="demo-cta-wrapper"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link href="/chat" className="demo-cta-btn">
              try it yourself →
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── main section export ─── */
export default function EdvayLLM() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section id="edvay-llm" className="llm-section section-spacing" ref={ref}>
      {/* Animated background AI decor elements */}
      <motion.div
        className="llm-bg-decor llm-bg-decor-1"
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Brain weight="fill" size={64} color="#58CC02" opacity={0.12} />
      </motion.div>
      <motion.div
        className="llm-bg-decor llm-bg-decor-2"
        animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      >
        <Cpu weight="fill" size={80} color="#1CB0F6" opacity={0.1} />
      </motion.div>

      <div className="container">
        <motion.div
          className="llm-content"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* ── Single-column: centered demo ── */}
          <div className="llm-showcase" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div className="llm-demo-col" variants={fadeUp} style={{ width: '100%', maxWidth: '800px', display: 'flex', justifyContent: 'center' }}>
              <ChatDemoAnimation />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
