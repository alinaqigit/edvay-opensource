"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from '@phosphor-icons/react';

interface QuestionCountOption {
  id: string;
  label: string;
  value: number;
}

interface DifficultyOption {
  id: string;
  label: string;
}

const QUESTION_COUNTS: QuestionCountOption[] = [
  { id: 'fewer', label: 'fewer', value: 5 },
  { id: 'standard', label: 'standard', value: 10 },
  { id: 'more', label: 'more', value: 20 },
];

const DIFFICULTIES: DifficultyOption[] = [
  { id: 'easy', label: 'easy' },
  { id: 'medium', label: 'medium' },
  { id: 'hard', label: 'hard' },
];

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate: (params: { topic: string; questionCount: number; difficulty: string }) => void;
  chatTopics?: string[];
}

export default function QuizModal({ isOpen, onClose, onGenerate, chatTopics = [] }: QuizModalProps) {
  const [selectedTopic, setSelectedTopic] = useState('');
  const [customTopic, setCustomTopic] = useState('');
  const [questionCount, setQuestionCount] = useState('standard');
  const [difficulty, setDifficulty] = useState('medium');

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setSelectedTopic('');
      setCustomTopic('');
      setQuestionCount('standard');
      setDifficulty('medium');
    }
  }, [isOpen]);

  // Escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const topic = customTopic.trim() || selectedTopic;

  const handleGenerate = () => {
    const count = QUESTION_COUNTS.find((q) => q.id === questionCount);
    if (!count) return;
    onGenerate({
      topic,
      questionCount: count.value,
      difficulty,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="quiz-modal-overlay"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="quiz-modal"
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
          >
            <div className="quiz-modal-header">
              <h2 className="quiz-modal-title">customize quiz</h2>
              <button type="button" className="quiz-modal-close" onClick={onClose}>
                <X size={20} />
              </button>
            </div>

            {chatTopics.length > 0 && (
              <div className="quiz-modal-section">
                <p className="quiz-modal-label">recent topics</p>
                <div className="quiz-topic-chips">
                  {chatTopics.map((t) => (
                    <button
                      type="button"
                      key={t}
                      className={`quiz-topic-chip ${selectedTopic === t && !customTopic ? 'selected' : ''}`}
                      onClick={() => {
                        setSelectedTopic(t);
                        setCustomTopic('');
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="quiz-modal-section">
              <p className="quiz-modal-label">
                {chatTopics.length > 0 ? 'or type a topic' : 'enter a topic'}
              </p>
              <input
                className="quiz-topic-input"
                placeholder="e.g. photosynthesis, world war 2..."
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
              />
            </div>

            <div className="quiz-modal-section">
              <p className="quiz-modal-label">number of questions</p>
              <div className="quiz-segment-group">
                {QUESTION_COUNTS.map((q) => (
                  <button
                    type="button"
                    key={q.id}
                    className={`quiz-segment-btn ${questionCount === q.id ? 'selected' : ''}`}
                    onClick={() => setQuestionCount(q.id)}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="quiz-modal-section">
              <p className="quiz-modal-label">difficulty level</p>
              <div className="quiz-segment-group">
                {DIFFICULTIES.map((d) => (
                  <button
                    type="button"
                    key={d.id}
                    className={`quiz-segment-btn ${difficulty === d.id ? 'selected' : ''}`}
                    onClick={() => setDifficulty(d.id)}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <button type="button" className="quiz-generate-btn" disabled={!topic} onClick={handleGenerate}>
              generate quiz
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
