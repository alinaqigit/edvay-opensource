"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowCounterClockwise, ArrowLeft } from '@phosphor-icons/react';
import SignupBear from './SignupBear';

const circumference = 2 * Math.PI * 70;

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

interface QuizResultsProps {
  questions: QuizQuestion[];
  userAnswers: Record<number, number>;
  onRetry: () => void;
  onBackToChat: () => void;
}

export default function QuizResults({ questions, userAnswers, onRetry, onBackToChat }: QuizResultsProps) {
  const score = questions.reduce(
    (acc, q, i) => (userAnswers[i] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const total = questions.length;
  const percentage = score / total;
  const isGood = percentage >= 0.7;

  const [dashOffset, setDashOffset] = useState(circumference);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDashOffset(circumference - (circumference * score) / total);
    }, 300);
    return () => clearTimeout(timeout);
  }, [score, total]);

  return (
    <motion.div className="quiz-results" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="quiz-results-top">
        <motion.div
          className="quiz-score-ring"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <svg viewBox="0 0 160 160">
            <circle className="bg" cx="80" cy="80" r="70" />
            <circle
              className={`fill ${isGood ? 'good' : 'poor'}`}
              cx="80"
              cy="80"
              r="70"
              style={{ strokeDasharray: circumference, strokeDashoffset: dashOffset }}
            />
          </svg>
          <div className="quiz-score-value">
            {score}/{total}
          </div>
        </motion.div>

        <div className="quiz-results-bear">
          <SignupBear state={isGood ? 'victory' : 'consoling'} size={180} speechVisible={false} />
        </div>

        <motion.p
          className="quiz-score-text"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {isGood
            ? `you got ${score} out of ${total}!`
            : `you got ${score} out of ${total}, keep practicing!`}
        </motion.p>
      </div>

      <div className="quiz-breakdown">
        <h3 className="quiz-breakdown-title">question breakdown</h3>
        {questions.map((q, i) => {
          const wasCorrect = userAnswers[i] === q.correctIndex;
          return (
            <motion.div
              key={i}
              className={`quiz-breakdown-item ${wasCorrect ? 'was-correct' : 'was-wrong'}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.06 }}
            >
              <p className="quiz-breakdown-q">
                {i + 1}. {q.question}
              </p>
              <p className="quiz-breakdown-answer">
                your answer:{' '}
                <span className={wasCorrect ? 'correct-label' : 'wrong-label'}>
                  {q.options[userAnswers[i]]}
                </span>
                {!wasCorrect && (
                  <>
                    {' '}
                    · correct:{' '}
                    <span className="correct-label">{q.options[q.correctIndex]}</span>
                  </>
                )}
              </p>
            </motion.div>
          );
        })}
      </div>

      <div className="quiz-results-actions">
        <button type="button" className="quiz-retry-btn" onClick={onRetry}>
          <ArrowCounterClockwise size={18} weight="bold" /> try again
        </button>
        <button type="button" className="quiz-back-btn" onClick={onBackToChat}>
          <ArrowLeft size={18} weight="bold" /> back to chat
        </button>
      </div>
    </motion.div>
  );
}
