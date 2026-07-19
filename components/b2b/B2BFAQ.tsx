"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How much does Edvay for Schools cost?",
    answer: "Our core AI teacher platform is completely free for standard classrooms! We also offer Enterprise and Government licenses with custom pricing for larger deployments that require white-labeling and dedicated infrastructure."
  },
  {
    question: "Does it integrate with our existing tools?",
    answer: "Yes, Edvay provides Enterprise AI APIs that seamlessly integrate with your existing Learning Management Systems, SIS, and authentication providers."
  },
  {
    question: "Is student data kept private?",
    answer: "Absolutely. We employ student-level data isolation, and student data is never shared or used to train public models."
  }
];

export default function B2BFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="b2b-faq-section section-spacing" id="b2b-faq">
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="section-header text-center">
          <h2>frequently asked questions</h2>
        </div>
        <div className="b2b-faq-list">
          {faqs.map((faq, index) => (
            <div className="b2b-faq-item" key={index}>
              <button 
                type="button"
                className={`b2b-faq-question ${openIndex === index ? 'open' : ''}`}
                onClick={() => toggleFaq(index)}
              >
                <span>{faq.question}</span>
                <span className="icon">{openIndex === index ? '−' : '+'}</span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="b2b-faq-answer-wrapper"
                  >
                    <div className="b2b-faq-answer">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
