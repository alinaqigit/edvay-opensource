"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { X, CheckCircle, XCircle } from '@phosphor-icons/react';
import SignupBear from './SignupBear';

const WAITING_SPEECHES = ['pick an answer!', 'you got this!', 'take your time...', 'what do you think?', 'hmm, which one?'];
const CORRECT_SPEECHES = ['amazing!', 'you nailed it!', 'brilliant!', 'correct!', 'nice one!'];
const WRONG_SPEECHES = ['not quite...', 'good try!', "that's okay!", 'keep going!', 'we learn from mistakes!'];

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

interface QuizViewProps {
  questions: QuizQuestion[];
  onComplete: (userAnswers: number[]) => void;
  onExit: () => void;
}

export default function QuizView({ questions, onComplete, onExit }: QuizViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [bearState, setBearState] = useState<'waiting' | 'correct' | 'wrong'>('waiting');
  const [bearSpeech, setBearSpeech] = useState(WAITING_SPEECHES[0]);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    setBearState('waiting');
    setBearSpeech(WAITING_SPEECHES[currentIndex % WAITING_SPEECHES.length]);
  }, [currentIndex]);

  const handleAnswer = (optionIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(optionIndex);
    setShowResult(true);
    const isCorrect = optionIndex === questions[currentIndex].correctIndex;
    const newAnswers = [...userAnswers, optionIndex];
    setUserAnswers(newAnswers);
    if (isCorrect) {
      setBearState('correct');
      setBearSpeech(CORRECT_SPEECHES[currentIndex % CORRECT_SPEECHES.length]);
    } else {
      setBearState('wrong');
      setBearSpeech(WRONG_SPEECHES[currentIndex % WRONG_SPEECHES.length]);
    }
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setDirection(1);
        setCurrentIndex(prev => prev + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        onComplete(newAnswers);
      }
    }, 1500);
  };

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + (showResult ? 1 : 0)) / questions.length) * 100;
  const optionLetters = ['A', 'B', 'C', 'D'];

  const slideVariants: Variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  const getOptionClass = (optionIndex: number) => {
    if (!showResult) return '';
    const isSelected = optionIndex === selectedAnswer;
    const isCorrectOption = optionIndex === currentQuestion.correctIndex;
    if (isSelected && isCorrectOption) return 'correct answered';
    if (isSelected && !isCorrectOption) return 'wrong answered';
    if (!isSelected && isCorrectOption) return 'show-correct answered';
    return 'answered';
  };

  return (
    <div className="quiz-view">
      <div className="quiz-progress-bar">
        <motion.div
          className="quiz-progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <div className="quiz-header">
        <span className="quiz-question-count">question {currentIndex + 1} of {questions.length}</span>
        <button type="button" className="quiz-exit-btn" onClick={onExit}>
          <X size={18} weight="bold" /> exit
        </button>
      </div>

      <div className="quiz-body">
        <div className="quiz-bear-area">
          <SignupBear state={bearState} size={200} speechVisible={false} />
          <AnimatePresence mode="wait">
            <motion.div
              key={bearSpeech}
              className="quiz-bear-speech"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.25 }}
            >
              {bearSpeech}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="quiz-question-area">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              className="quiz-question-card"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="quiz-question-text">{currentQuestion.question}</p>
              <div className="quiz-options">
                {currentQuestion.options.map((option, i) => (
                  <motion.button
                    type="button"
                    key={i}
                    className={`quiz-option-btn ${getOptionClass(i)}`}
                    onClick={() => handleAnswer(i)}
                    whileHover={!showResult ? { scale: 1.01 } : {}}
                    whileTap={!showResult ? { scale: 0.98 } : {}}
                  >
                    <span className="quiz-option-letter">{optionLetters[i]}</span>
                    <span>{option}</span>
                    {showResult && i === selectedAnswer && i === currentQuestion.correctIndex && (
                      <CheckCircle size={22} weight="fill" className="quiz-option-result-icon" style={{color:'#58CC02'}} />
                    )}
                    {showResult && i === selectedAnswer && i !== currentQuestion.correctIndex && (
                      <XCircle size={22} weight="fill" className="quiz-option-result-icon" style={{color:'#FF4B4B'}} />
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
