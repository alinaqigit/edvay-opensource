"use client";
import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MagnifyingGlass,
  Exam,
  Sun,
  Moon,
  Plus,
} from '@phosphor-icons/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/AuthContext';
import EdvayLogo from './EdvayLogo';
import QuizModal from './QuizModal';
import QuizLoading from './QuizLoading';
import QuizView from './QuizView';
import QuizResults from './QuizResults';
import Ani4 from './Ani4';

/* ─── Bear thought suggestions ─── */
const BEAR_THOUGHTS = [
  { text: "Try asking about photosynthesis! 🌿", topic: "photosynthesis" },
  { text: "What about gravity? 🍎", topic: "gravity" },
  { text: "How about world war 2? 🌍", topic: "world war 2" },
  { text: "Did you know bears love honey? 🍯", topic: "" },
  { text: "Learn how computers work! 💻", topic: "how computers work" },
  { text: "Explore the solar system! 🪐", topic: "solar system" },
];

/* ─── System prompt for structured output ─── */
const SYSTEM_PROMPT = `You are Edvay LLM, an educational AI assistant tailored for students. You explain topics clearly and at an appropriate level.

OUTPUT FORMATTING INSTRUCTIONS:
Format your explanations using strict Markdown to ensure proper rendering.

Rules:
- Use ### (Heading 3) for all section titles. Include a relevant emoji at the start of the heading.
- You MUST place a horizontal rule --- immediately on the line after every ### heading.
- Provide the explanation text directly below the horizontal rule.
- Use bullet points or numbered lists where appropriate for readability.
- Keep explanations clear, engaging, and appropriate for students.
- Always include at least these sections: "What is it?", "How does it work?", and "Why is it important?"

Example format:
### ❓ What is it?
---
A noun is a word that names a person, place, thing, or idea.

### ⚙️ How does it work?
---
- Step one explanation
- Step two explanation

### 🌟 Why is it important?
---
Understanding this concept helps you...`;

/* ─── Difficulty prompt mapping ─── */
const DIFFICULTY_PROMPTS = {
  easy: 'Use simple, clear language appropriate for young children. Make wrong answers obviously incorrect. Questions should test basic recall.',
  medium: 'Use age-appropriate language. Wrong answers should be plausible but distinguishable. Questions should test understanding.',
  hard: 'Use analytical questions that require reasoning. Wrong answers should be very plausible. Questions should test deeper comprehension and application.',
};

/* ─── Markdown-lite renderer ─── */
function renderMarkdown(text) {
  let html = text;
  // Horizontal rules (before other replacements)
  html = html.replace(/^---$/gm, '<hr class="md-hr"/>');
  // Headers
  html = html.replace(/^### (.+)$/gm, '<h3 class="md-section-heading">$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2 class="md-h2">$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1 class="md-h1">$1</h1>');
  // Bold
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  // Italic
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  // Blockquotes
  html = html.replace(/^> (.+)$/gm, '<blockquote class="md-blockquote">$1</blockquote>');
  // Unordered lists
  html = html.replace(/^- (.+)$/gm, '<li class="md-ul-li">$1</li>');
  html = html.replace(/(<li class="md-ul-li">.*<\/li>\n?)+/g, (match) => `<ul class="md-ul">${match}</ul>`);
  // Numbered lists
  html = html.replace(/^\d+\. (.+)$/gm, '<li class="md-li">$1</li>');
  html = html.replace(/(<li class="md-li">.*<\/li>\n?)+/g, (match) => `<ol class="md-ol">${match}</ol>`);
  // Line breaks (last)
  html = html.replace(/\n/g, '<br/>');
  // Clean up stray <br/> around block elements
  html = html.replace(/<br\/?>(<h[1-6]|<hr|<ul|<ol|<blockquote)/g, '$1');
  html = html.replace(/(<\/h[1-6]>|<hr[^>]*\/?>|<\/ul>|<\/ol>|<\/blockquote>)<br\/?>/g, '$1');
  return html;
}

export default function LLMChat() {
  const { user, loading: authLoading, pupil, pupilLoading } = useAuth();
  const router = useRouter();

  /* ─── Topic State ─── */
  const [inputValue, setInputValue] = useState('');
  const [currentTopic, setCurrentTopic] = useState('');
  const [topicContent, setTopicContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);
  const [graph, setGraph] = useState(null);
  const [isVisualLoading, setIsVisualLoading] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  /* ─── Bear State ─── */
  const [bearState, setBearState] = useState('idle');
  const [bearThoughtIndex, setBearThoughtIndex] = useState(0);

  /* ─── Theme ─── */
  const [darkMode, setDarkMode] = useState(() => {
    return typeof window !== 'undefined' && localStorage.getItem('edvay-theme') === 'dark';
  });

  /* ─── Quiz State ─── */
  const [quizPhase, setQuizPhase] = useState('idle');
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [quizUserAnswers, setQuizUserAnswers] = useState([]);
  const [quizConfig, setQuizConfig] = useState(null);

  const inputRef = useRef(null);
  const contentRef = useRef(null);

  /* ─── Auth and Mounting Check ─── */
  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (!hasMounted || authLoading || pupilLoading) return;
    if (!user) {
      router.replace('/signin');
      return;
    }
    if (pupil?.is_complete !== true) {
      router.replace('/onboarding');
    }
  }, [authLoading, hasMounted, pupil, pupilLoading, router, user]);

  /* ─── Persist theme ─── */
  useEffect(() => {
    localStorage.setItem('edvay-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  /* ─── Bear thought cycling (empty state only) ─── */
  useEffect(() => {
    if (currentTopic) return;

    const interval = setInterval(() => {
      setBearState((prev) => {
        if (prev === 'idle') {
          setBearThoughtIndex((i) => (i + 1) % BEAR_THOUGHTS.length);
          return 'active';
        }
        return 'idle';
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [currentTopic]);

  // Map bear state to Ani4 state names
  const ani4State = bearState === 'active' ? 'hover' : 'idle';

  if (!hasMounted || authLoading || pupilLoading || !user) {
    return (
      <div className="content-loading" style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: darkMode ? '#1a1a1a' : '#fcf6f0' }}>
        <div className="content-loading-dots">
          <span />
          <span />
          <span />
        </div>
        <p style={{ marginTop: '1rem', color: darkMode ? '#a3a3a3' : '#6B7280', fontWeight: 'bold' }}>Loading Edvay Chat...</p>
      </div>
    );
  }

  /* ─── Handle Search ─── */
  const handleSearch = async () => {
    if (!inputValue.trim() || isLoading) return;

    const topic = inputValue.trim();
    setCurrentTopic(topic);
    setTopicContent('');
    setImageUrl(null);
    setGraph(null);
    setIsLoading(true);
    setIsVisualLoading(true);

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: topic, grade: pupil?.grade || '7' }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      
      const fullText = `${data.text1 || ''}\n\n${data.text2 || ''}`;
      setImageUrl(data.imageUrl || null);
      setGraph(data.graph || null);
      setIsVisualLoading(false);
      setIsLoading(false);

      let i = 0;
      setTopicContent('');
      const interval = setInterval(() => {
        if (i < fullText.length) {
          setTopicContent((prev) => prev + fullText[i]);
          i++;
        } else {
          clearInterval(interval);
        }
      }, 6);
      
    } catch (error) {
      setIsLoading(false);
      setIsVisualLoading(false);
      console.error('API Error:', error);
      setTopicContent(
        'Error connecting to Edvay LLM. Please try again later.'
      );
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSearch();
    }
  };

  const handleNewSearch = () => {
    setCurrentTopic('');
    setTopicContent('');
    setInputValue('');
    setIsLoading(false);
    inputRef.current?.focus();
  };

  const handleThoughtClick = (thought) => {
    if (thought.topic) {
      setInputValue(thought.topic);
      inputRef.current?.focus();
    }
  };

  /* ─── Quiz Functions ─── */
  const extractTopics = useCallback(() => {
    if (!currentTopic) return [];
    return [currentTopic];
  }, [currentTopic]);

  const generateQuiz = async (config) => {
    setQuizConfig(config);
    setQuizPhase('loading');

    const { topic, questionCount, difficulty } = config;

    try {
      const response = await fetch('/api/quiz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          topic,
          questionCount,
          difficulty,
        }),
      });

      if (!response.ok) throw new Error(`API error: ${response.status}`);

      const parsed = await response.json();
      const questions = parsed.questions;

      if (!Array.isArray(questions) || questions.length === 0) {
        throw new Error('No questions returned');
      }

      setQuizQuestions(questions);
      setQuizUserAnswers([]);
      setQuizPhase('quiz');
    } catch (error) {
      console.error('Quiz generation error:', error);
      alert('Failed to generate quiz. Please try again.');
      setQuizPhase('idle');
    }
  };

  const handleQuizComplete = (answers) => {
    setQuizUserAnswers(answers);
    setQuizPhase('results');
  };

  const handleQuizRetry = () => {
    setQuizUserAnswers([]);
    setQuizPhase('quiz');
  };

  const handleQuizBackToChat = () => {
    setQuizPhase('idle');
    setQuizQuestions([]);
    setQuizUserAnswers([]);
    setQuizConfig(null);
  };

  const handleQuizExit = () => {
    setQuizPhase('idle');
    setQuizQuestions([]);
    setQuizUserAnswers([]);
    setQuizConfig(null);
  };

  const hasContent = !!currentTopic;

  return (
    <div className={`llm-page ${darkMode ? 'dark-mode' : ''}`}>
      {/* ─── Top Bar ─── */}
      <div className="llm-top-bar">
        <Link href="/" className="llm-logo">
          <EdvayLogo height={84} />
        </Link>
        <div className="llm-top-bar-actions">
          <button
            className="llm-theme-toggle-btn"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun size={20} weight="bold" /> : <Moon size={20} weight="bold" />}
          </button>
          {hasContent && (
            <button className="llm-new-search-btn" onClick={handleNewSearch}>
              <Plus size={16} weight="bold" />
              <span>New Search</span>
            </button>
          )}
        </div>
      </div>

      {/* ─── Main Layout ─── */}
      <div className={`llm-layout ${hasContent ? 'has-content' : ''}`}>
        {/* Left Sidebar — Always Visible */}
        <aside className="llm-sidebar">
          <div className="sidebar-inner">
            <div className="sidebar-section">
              <label className="sidebar-label">Topic</label>
              <input
                ref={inputRef}
                type="text"
                className="sidebar-input"
                placeholder="Enter a topic to learn about..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
              />
            </div>

            <button
              className={`sidebar-search-btn ${inputValue.trim() ? 'active' : ''}`}
              onClick={handleSearch}
              disabled={isLoading || !inputValue.trim()}
            >
              <MagnifyingGlass size={18} weight="bold" />
              <span>{isLoading ? 'Searching...' : 'Search'}</span>
            </button>

            <button className="sidebar-quiz-btn" onClick={() => setQuizPhase('modal')}>
              <Exam size={18} weight="bold" />
              <span>Take a Quiz</span>
            </button>
          </div>
        </aside>

        {/* ─── Dynamic Content Area ─── */}
        <AnimatePresence mode="wait">
          {!hasContent ? (
            /* Empty State — Bear Area */
            <motion.div
              className="llm-bear-area"
              key="bear-area"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="bear-scene">
                <div className="bear-character-wrapper">
                  <div className="bear-character">
                    <Ani4 externalState={ani4State} />
                  </div>

                  <AnimatePresence mode="wait">
                    {bearState === 'active' && (
                      <motion.div
                        className="thought-bubble"
                        key={`thought-${bearThoughtIndex}`}
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.9 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        onClick={() => handleThoughtClick(BEAR_THOUGHTS[bearThoughtIndex])}
                      >
                        <p>{BEAR_THOUGHTS[bearThoughtIndex].text}</p>
                        {BEAR_THOUGHTS[bearThoughtIndex].topic && (
                          <span className="thought-try-it">click to try it →</span>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <motion.h2
                  className="bear-title"
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  what would you like to learn today?
                </motion.h2>
                <motion.p
                  className="bear-subtitle"
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  type a topic in the sidebar and edvay will explain it for you
                </motion.p>
              </div>
            </motion.div>
          ) : (
            /* Active State — Content + Visuals */
            <motion.div
              className="llm-content-area"
              key="content-area"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Middle Column — Content */}
              <motion.main
                className="llm-content"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="content-header">
                  <h1 className="content-topic-title">{currentTopic}</h1>
                  <span className="content-ai-badge">AI-Generated</span>
                </div>

                {isLoading ? (
                  <div className="content-loading">
                    <div className="content-loading-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                    <p>Generating explanation...</p>
                  </div>
                ) : (
                  <div
                    className="content-body"
                    ref={contentRef}
                    dangerouslySetInnerHTML={{ __html: renderMarkdown(topicContent) }}
                  />
                )}
              </motion.main>

              {/* Right Column — Visual Learning */}
              <motion.aside
                className="llm-visuals"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="visuals-header">🖼️ Visual Learning</h3>
                
                {isVisualLoading ? (
                  <div className="visuals-skeleton">
                    <div className="spinner-ring">
                      <svg viewBox="0 0 50 50">
                        <circle
                          cx="25"
                          cy="25"
                          r="20"
                          fill="none"
                          strokeWidth="4"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeDasharray="80, 200"
                          strokeDashoffset="0"
                        >
                          <animateTransform
                            attributeName="transform"
                            type="rotate"
                            dur="1.5s"
                            values="0 25 25;360 25 25"
                            repeatCount="indefinite"
                          />
                        </circle>
                      </svg>
                    </div>
                    <p className="visuals-loading-text">Creating visual content...</p>
                    <div className="visuals-placeholder-box" />
                  </div>
                ) : (
                  <div className="visuals-content" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
                    {imageUrl && (
                      <div className="visual-image-wrapper" style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.4)', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}>
                        <img 
                          src={imageUrl} 
                          alt={currentTopic} 
                          style={{ width: '100%', height: 'auto', display: 'block' }} 
                        />
                        <div style={{ padding: '0.75rem', fontSize: '0.75rem', fontWeight: 'bold', color: darkMode ? '#a3a3a3' : '#6B7280', textTransform: 'uppercase', letterSpacing: '0.1em', textAlign: 'center', background: darkMode ? '#262626' : '#FFF7ED' }}>
                          AI Visual Illustration
                        </div>
                      </div>
                    )}
                    {graph && (
                      <div className="visual-graph-wrapper" style={{ borderRadius: '20px', padding: '1rem', background: darkMode ? '#262626' : '#FFF7ED', border: '1px solid rgba(255,255,255,0.4)', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: darkMode ? '#a3a3a3' : '#6B7280', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                          Concept Flowchart (Mermaid)
                        </div>
                        <pre style={{ margin: 0, fontSize: '0.8rem', overflowX: 'auto', color: darkMode ? '#f3f4f6' : '#1f2937', fontFamily: 'monospace' }}>
                          {graph}
                        </pre>
                      </div>
                    )}
                    {!imageUrl && !graph && (
                      <div style={{ padding: '2rem', textAlign: 'center', color: darkMode ? '#a3a3a3' : '#6B7280' }}>
                        No visual diagram generated for this topic.
                      </div>
                    )}
                  </div>
                )}
              </motion.aside>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ─── Quiz Overlays ─── */}
      <QuizModal
        isOpen={quizPhase === 'modal'}
        onClose={() => setQuizPhase('idle')}
        onGenerate={generateQuiz}
        chatTopics={extractTopics()}
      />

      {quizPhase === 'loading' && <QuizLoading />}

      {quizPhase === 'quiz' && quizQuestions.length > 0 && (
        <QuizView
          questions={quizQuestions}
          onComplete={handleQuizComplete}
          onExit={handleQuizExit}
        />
      )}

      {quizPhase === 'results' && (
        <QuizResults
          questions={quizQuestions}
          userAnswers={quizUserAnswers}
          onRetry={handleQuizRetry}
          onBackToChat={handleQuizBackToChat}
        />
      )}
    </div>
  );
}
