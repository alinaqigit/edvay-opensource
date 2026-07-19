"use client";
import React, { useState, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';

interface AnimatedBearProps {
  externalState?: string;
  size?: number;
  className?: string;
}

export default function AnimatedBear({ 
  externalState, 
  size = 300, 
  className = "" 
}: AnimatedBearProps) {
  const [internalState, setInternalState] = useState("idle");

  // Sync external state if provided
  useEffect(() => {
    if (externalState) {
      setInternalState(externalState);
    }
  }, [externalState]);

  const colors = {
    body: "#F07A3E",
    belly: "#FFFDF2",
    hat: "#4A885D",
    dark: "#2B2118",
  };

  const handleMouseEnter = () => {
    if (!externalState && internalState !== "tap") setInternalState("hover");
  };

  const handleMouseLeave = () => {
    if (!externalState && internalState !== "tap") setInternalState("idle");
  };

  const handleClick = () => {
    if (!externalState) {
      setInternalState("tap");
      setTimeout(() => {
        setInternalState("hover");
      }, 600);
    }
  };

  const containerVariants: Variants = {
    idle: {
      y: 0,
      scaleX: 1,
      scaleY: 1,
      transition: { type: "spring", stiffness: 300, damping: 20 }
    },
    hover: {
      y: -10,
      scaleX: 1,
      scaleY: 1,
      transition: { type: "spring", stiffness: 300, damping: 15 }
    },
    tap: {
      y: [0, -60, 0],
      scaleX: [1, 0.85, 1.05, 1],
      scaleY: [1, 1.15, 0.95, 1],
      transition: { duration: 0.6, ease: "easeInOut" }
    },
    cheer: {
      y: [0, -30, 0],
      scaleX: [1, 0.95, 1],
      scaleY: [1, 1.05, 1],
      transition: { repeat: Infinity, duration: 0.8, ease: "easeInOut" }
    },
    peek: {
      y: 0,
      rotate: 15,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    },
    point: {
      y: 0,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    },
    sleep: {
      y: 10,
      scaleX: 1.05,
      scaleY: 0.95,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  const torsoVariants: Variants = {
    idle: {
      scaleY: [1, 1.02, 1],
      scaleX: [1, 0.99, 1],
      transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" }
    },
    hover: {
      scaleY: [1, 1.04, 1],
      scaleX: [1, 0.97, 1],
      transition: { repeat: Infinity, duration: 1.5, ease: "easeInOut" }
    },
    tap: { scaleY: 1, scaleX: 1 },
    cheer: {
      scaleY: [1, 1.05, 1],
      transition: { repeat: Infinity, duration: 0.8, ease: "easeInOut" }
    },
    peek: { scaleY: 1, scaleX: 1 },
    point: { scaleY: 1, scaleX: 1 },
    sleep: {
      scaleY: [0.95, 1.02, 0.95],
      scaleX: [1.05, 0.98, 1.05],
      transition: { repeat: Infinity, duration: 3.5, ease: "easeInOut" }
    }
  };

  const headVariants: Variants = {
    idle: {
      rotate: [-1, 2, -1],
      y: [0, -3, 0],
      transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" }
    },
    hover: {
      rotate: [0, -4, 0],
      y: [0, -5, 0],
      transition: { repeat: Infinity, duration: 1.5, ease: "easeInOut" }
    },
    tap: {
      rotate: [0, -10, 10, 0],
      y: [0, -10, 0, 0],
      transition: { duration: 0.6, ease: "easeInOut" }
    },
    cheer: {
      rotate: [-5, 5, -5],
      y: [-5, -15, -5],
      transition: { repeat: Infinity, duration: 0.8, ease: "easeInOut" }
    },
    peek: {
      rotate: -15,
      x: -15,
      y: 10,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    },
    point: {
      rotate: 5,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    },
    sleep: {
      rotate: [15, 18, 15],
      y: [15, 17, 15],
      transition: { repeat: Infinity, duration: 3.5, ease: "easeInOut" }
    }
  };

  const leftArmVariants: Variants = {
    idle: {
      rotate: [0, 4, 0],
      transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" }
    },
    hover: {
      rotate: [0, -110, -80, -120, -80, -110], 
      transition: { repeat: Infinity, duration: 1.2, ease: "easeInOut" }
    },
    tap: {
      rotate: [0, -160, -160, 0], 
      transition: { duration: 0.6, ease: "easeInOut" }
    },
    cheer: {
      rotate: [-150, -170, -150],
      transition: { repeat: Infinity, duration: 0.8, ease: "easeInOut" }
    },
    peek: {
      rotate: 20,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    },
    point: {
      rotate: -90,
      transition: { type: "spring", stiffness: 200, damping: 15 }
    },
    sleep: {
      rotate: 15,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  const rightArmVariants: Variants = {
    idle: {
      rotate: [0, -3, 0],
      transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: 0.2 }
    },
    hover: {
      rotate: [0, 15, 0],
      transition: { repeat: Infinity, duration: 1.5, ease: "easeInOut" }
    },
    tap: {
      rotate: [0, 160, 160, 0], 
      transition: { duration: 0.6, ease: "easeInOut" }
    },
    cheer: {
      rotate: [150, 170, 150],
      transition: { repeat: Infinity, duration: 0.8, ease: "easeInOut", delay: 0.1 }
    },
    peek: {
      rotate: -20,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    },
    point: {
      rotate: 10,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    },
    sleep: {
      rotate: -15,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  const zzz1Variants: Variants = {
    sleep: {
      opacity: [0, 1, 0],
      y: [0, -20, -40],
      x: [0, 10, 20],
      scale: [0.5, 1, 1.2],
      transition: { repeat: Infinity, duration: 2, ease: "easeOut" }
    },
    idle: { opacity: 0 },
    hover: { opacity: 0 },
    tap: { opacity: 0 },
    cheer: { opacity: 0 },
    peek: { opacity: 0 },
    point: { opacity: 0 }
  };

  const zzz2Variants: Variants = {
    sleep: {
      opacity: [0, 1, 0],
      y: [0, -20, -40],
      x: [0, 10, 20],
      scale: [0.5, 1, 1.2],
      transition: { repeat: Infinity, duration: 2, ease: "easeOut", delay: 0.8 }
    },
    idle: { opacity: 0 },
    hover: { opacity: 0 },
    tap: { opacity: 0 },
    cheer: { opacity: 0 },
    peek: { opacity: 0 },
    point: { opacity: 0 }
  };

  return (
    <div 
      className={`animated-bear-container ${className}`}
      style={{ 
        width: size, 
        height: size * 1.16, 
        cursor: externalState ? 'default' : 'pointer', 
        display: 'flex', 
        alignItems: 'flex-end', 
        justifyContent: 'center',
        margin: '0 auto',
        position: 'relative'
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      {/* ── Smooth Bear Component Background Pedestal ──────────────────────── */}
      <motion.div
        className="bear-pedestal-bg"
        style={{
          position: 'absolute',
          bottom: '12%',
          width: `${size * 0.88}px`,
          height: `${size * 0.88}px`,
          borderRadius: '50%',
          background: 'radial-gradient(circle at center, rgba(28, 176, 246, 0.22) 0%, rgba(28, 176, 246, 0.10) 60%, transparent 80%)',
          filter: 'blur(16px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.75, 0.95, 0.75] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.svg 
        viewBox="0 0 200 250" 
        variants={containerVariants}
        initial="idle"
        animate={internalState}
        style={{ width: '100%', height: '100%', overflow: 'visible', transformOrigin: 'center bottom', position: 'relative', zIndex: 1 }}
      >
        <ellipse cx="100" cy="245" rx="60" ry="8" fill="rgba(0,0,0,0.08)" />

        <motion.text 
          variants={zzz1Variants}
          x="120" y="50" 
          fontSize="24" 
          fontWeight="bold" 
          fill="#444"
          style={{ originX: "120px", originY: "50px" }}
        >
          Z
        </motion.text>
        <motion.text 
          variants={zzz2Variants}
          x="145" y="30" 
          fontSize="36" 
          fontWeight="bold" 
          fill="#444"
          style={{ originX: "145px", originY: "30px" }}
        >
          Z
        </motion.text>

        <motion.g id="character">
          <g id="legs">
            <path d="M 70 230 L 70 240 C 70 245, 90 245, 90 240 L 90 230" fill={colors.body} />
            <path d="M 110 230 L 110 240 C 110 245, 130 245, 130 240 L 130 230" fill={colors.body} />
            {/* Claws Left */}
            <polygon points="73,242 71,248 76,244" fill={colors.dark} />
            <polygon points="80,243 80,249 83,244" fill={colors.dark} />
            <polygon points="87,242 89,248 89,243" fill={colors.dark} />
            {/* Claws Right */}
            <polygon points="113,242 111,248 116,244" fill={colors.dark} />
            <polygon points="120,243 120,249 123,244" fill={colors.dark} />
            <polygon points="127,242 129,248 129,243" fill={colors.dark} />
          </g>

          <motion.g id="right-arm" variants={rightArmVariants} style={{ originX: '145px', originY: '130px' }}>
            <path d="M 145 130 C 180 170, 175 210, 155 220" fill="none" stroke={colors.body} strokeWidth="36" strokeLinecap="round" />
            <polygon points="168,225 172,234 162,228" fill={colors.dark} />
            <polygon points="158,228 156,236 150,228" fill={colors.dark} />
            <polygon points="147,225 142,232 142,222" fill={colors.dark} />
          </motion.g>

          <motion.g id="torso" variants={torsoVariants} style={{ originX: '100px', originY: '220px' }}>
            <path d="M 50 120 C 20 150, 15 230, 60 240 Q 100 248 140 240 C 185 230, 180 150, 150 120 Z" fill={colors.body} />
            <circle cx="100" cy="170" r="50" fill={colors.belly} />
          </motion.g>

          <motion.g id="left-arm" variants={leftArmVariants} style={{ originX: '55px', originY: '130px' }}>
            <path d="M 55 130 C 20 170, 25 210, 45 220" fill="none" stroke={colors.body} strokeWidth="36" strokeLinecap="round" />
            <polygon points="32,225 28,234 38,228" fill={colors.dark} />
            <polygon points="42,228 44,236 50,228" fill={colors.dark} />
            <polygon points="53,225 58,232 58,222" fill={colors.dark} />
          </motion.g>

          <motion.g id="head" variants={headVariants} style={{ originX: '100px', originY: '130px' }}>
            <circle cx="65" cy="55" r="14" fill={colors.body} />
            <circle cx="135" cy="55" r="14" fill={colors.body} />
            <circle cx="100" cy="90" r="55" fill={colors.body} />
            
            <ellipse cx="100" cy="100" rx="32" ry="24" fill={colors.belly} />
            
            {internalState === 'sleep' ? (
              <>
                <path d="M 75 78 Q 82 85 89 78" fill="none" stroke={colors.dark} strokeWidth="3" strokeLinecap="round" />
                <path d="M 111 78 Q 118 85 125 78" fill="none" stroke={colors.dark} strokeWidth="3" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="82" cy="72" r="4.5" fill={colors.dark} />
                <circle cx="118" cy="72" r="4.5" fill={colors.dark} />
              </>
            )}

            {/* Nose perfectly matched with path curves */}
            <path d="M 86 88 Q 100 84 114 88 C 118 95, 110 105, 100 105 C 90 105, 82 95, 86 88 Z" fill={colors.dark} />
            <ellipse cx="104" cy="92" rx="4" ry="2" fill="rgba(255,255,255,0.3)" transform="rotate(-15 104 92)" />
            
            {/* Mouth anchor shape */}
            <path d="M 100 105 L 100 115 M 92 112 Q 100 118 108 112" fill="none" stroke={colors.dark} strokeWidth="2.5" strokeLinecap="round" />

            <g id="hat">
              <circle cx="100" cy="22" r="8" fill={colors.hat} />
              <path d="M 78 48 Q 100 15 122 48 Z" fill={colors.hat} />
              <rect x="76" y="48" width="48" height="12" rx="4" fill={colors.hat} />
              <line x1="86" y1="48" x2="86" y2="60" stroke="rgba(0,0,0,0.15)" strokeWidth="2.5" />
              <line x1="100" y1="48" x2="100" y2="60" stroke="rgba(0,0,0,0.15)" strokeWidth="2.5" />
              <line x1="114" y1="48" x2="114" y2="60" stroke="rgba(0,0,0,0.15)" strokeWidth="2.5" />
            </g>
          </motion.g>
        </motion.g>
      </motion.svg>
    </div>
  );
}
