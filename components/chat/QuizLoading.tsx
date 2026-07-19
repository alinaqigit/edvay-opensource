'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SignupBear from '@/components/new-ui/SignupBear';

const LOADING_MESSAGES = [
  'barnaby is cooking up your quiz...',
  'thinking of tricky questions...',
  'making sure the answers are right...',
  'almost ready...',
  'putting the finishing touches...',
];

export default function QuizLoading() {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIndex((i) => (i + 1) % LOADING_MESSAGES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="quiz-loading">
      <div className="quiz-loading-bear">
        <SignupBear state="thinking" size={200} speechVisible={false} />
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={msgIndex}
          className="quiz-loading-text"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {LOADING_MESSAGES[msgIndex]}
        </motion.p>
      </AnimatePresence>
      <div className="quiz-loading-dots">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
