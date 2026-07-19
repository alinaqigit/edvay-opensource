"use client";

import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Lightbulb, WarningCircle, Check, Copy } from '@phosphor-icons/react';
import { motion, AnimatePresence } from 'framer-motion';

interface CalloutCardProps {
  children?: React.ReactNode;
}

// Custom Callout Component (maps from blockquote)
function CalloutCard({ children }: CalloutCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  // Extract text to determine icon/title
  let textContent = '';
  React.Children.forEach(children, (child) => {
    if (typeof child === 'string') {
      textContent += child;
    } else if (React.isValidElement(child)) {
      const childProps = child.props as any;
      if (childProps?.children) {
        if (Array.isArray(childProps.children)) {
          textContent += childProps.children.join('');
        } else {
          textContent += childProps.children;
        }
      }
    }
  });

  const isWarning = textContent.toLowerCase().includes('watch out') || textContent.toLowerCase().includes('careful');
  const Icon = isWarning ? WarningCircle : Lightbulb;
  const title = isWarning ? 'Watch Out!' : 'Fun Fact!';

  return (
    <div className="kid-callout">
      <div className="kid-callout-header">
        <Icon className="kid-callout-icon" weight="duotone" color={isWarning ? "#f59e0b" : "#8b5cf6"} />
        <h4 className="kid-callout-title">{title}</h4>
      </div>
      <div className="kid-callout-content">
        {children}
      </div>
      <button 
        className="kid-callout-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? 'Hide Details' : 'Deep Dive ✨'}
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="kid-callout-hidden"
          >
            <p>Keep exploring this topic to learn more amazing things!</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface InteractiveBadgeProps {
  children?: React.ReactNode;
}

// Interactive Vocabulary Component (maps from strong)
function InteractiveBadge({ children }: InteractiveBadgeProps) {
  return (
    <span className="kid-vocab">
      {children}
      <span className="kid-vocab-tooltip">A key word to remember!</span>
    </span>
  );
}

interface MilestoneListProps {
  children?: React.ReactNode;
}

// Milestone Timeline Components (maps from ol and li)
function MilestoneList({ children }: MilestoneListProps) {
  return (
    <ol className="kid-timeline">
      {children}
    </ol>
  );
}

interface MilestoneItemProps {
  children?: React.ReactNode;
  index: number;
}

function MilestoneItem({ children, index }: MilestoneItemProps) {
  const [completed, setCompleted] = useState(false);
  
  return (
    <li className={`kid-milestone ${completed ? 'completed' : ''}`}>
      <div 
        className={`kid-milestone-marker ${completed ? 'completed' : ''}`}
        onClick={() => setCompleted(!completed)}
      >
        {completed ? <Check weight="bold" color="#16a34a" /> : index + 1}
      </div>
      <div className="kid-milestone-content">
        {children}
      </div>
    </li>
  );
}

interface SoftCodeBlockProps {
  children?: React.ReactNode;
  inline?: boolean;
  className?: string;
}

// Soft Code Block Component
function SoftCodeBlock({ children, inline, className }: SoftCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  
  const handleCopy = () => {
    let text = '';
    React.Children.forEach(children, (child) => {
      if (typeof child === 'string') text += child;
    });
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (inline) {
    return <code className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded-md font-mono text-sm">{children}</code>;
  }

  return (
    <div className="kid-code-wrapper">
      <div className="kid-code-header">
        <div className="kid-code-title">
          <span className="w-3 h-3 rounded-full bg-red-400"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
          <span className="w-3 h-3 rounded-full bg-green-400"></span>
          <span className="ml-2">Snippet</span>
        </div>
        <button className="kid-code-copy" onClick={handleCopy}>
          {copied ? <Check size={14} weight="bold" color="#16a34a" /> : <Copy size={14} weight="bold" />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="kid-code-block">
        <code>{children}</code>
      </pre>
    </div>
  );
}

interface KidFriendlyMarkdownProps {
  children: string;
}

export default function KidFriendlyMarkdown({ children }: KidFriendlyMarkdownProps) {
  return (
    <div className="kid-markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          blockquote: ({ node, ...props }) => <CalloutCard {...props} />,
          strong: ({ node, ...props }) => <InteractiveBadge {...props} />,
          ol: ({ node, ...props }) => <MilestoneList {...props} />,
          li: ({ node, ordered, index, ...props }: any) => {
            // Ordered lists (ol) get the Milestone design.
            // Unordered lists (ul) get standard kid-ul design.
            if (ordered) {
              return <MilestoneItem index={index} {...props} />;
            }
            return <li {...props} />;
          },
          ul: ({ node, ...props }) => <ul className="kid-ul" {...props} />,
          code: ({ node, inline, className, ...props }: any) => (
            <SoftCodeBlock inline={inline} className={className} {...props} />
          ),
          h1: ({ node, ...props }) => <h1 {...props} />,
          h2: ({ node, ...props }) => <h2 {...props} />,
          h3: ({ node, ...props }) => <h3 {...props} />,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
