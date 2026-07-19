'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useInView, Variants } from 'framer-motion';

const TAGLINE_PILLARS = {
  easier: {
    title: "Easier",
    color: "#FF8247",
    description: "Clear visuals and gentle guidance eliminate confusion so you never feel stuck."
  },
  faster: {
    title: "Faster",
    color: "#1CB0F6",
    description: "Adaptive feedback keeps you in the optimal flow state for rapid progress."
  },
  fun: {
    title: "Fun",
    color: "#58CC02",
    description: "Gamified challenges make daily learning feel like your favorite adventure game."
  }
};

// Particle & Effect Components
function EasierEffects() {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Soft warm radial glow */}
      <motion.circle
        cx="250" cy="250" r="190"
        fill="#FBBF24" opacity="0.14"
        animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.12, 0.18, 0.12] }}
        transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
      />
      {/* Floating glowing lightbulbs */}
      <motion.g
        animate={{ y: [-5, 8, -5], rotate: [-6, 6, -6] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        style={{ transformOrigin: "90px 140px" }}
      >
        <circle cx="90" cy="140" r="24" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
        <text x="76" y="148" fontSize="24">💡</text>
      </motion.g>

      <motion.g
        animate={{ y: [6, -7, 6], rotate: [6, -6, 6] }}
        transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut" }}
        style={{ transformOrigin: "410px 160px" }}
      >
        <circle cx="410" cy="160" r="22" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
        <text x="398" y="167" fontSize="20">✨</text>
      </motion.g>

      <motion.g
        animate={{ y: [-8, 6, -8] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      >
        <text x="130" y="80" fontSize="22" opacity="0.8">⭐</text>
        <text x="360" y="95" fontSize="24" opacity="0.8">💡</text>
      </motion.g>
    </motion.g>
  );
}

function FasterEffects() {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Energetic blue radial glow */}
      <motion.circle
        cx="250" cy="260" r="200"
        fill="#3B82F6" opacity="0.16"
        animate={{ scale: [0.98, 1.08, 0.98], opacity: [0.14, 0.22, 0.14] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      />
      {/* Dynamic speed swoosh lines */}
      <motion.path
        d="M 20 180 L 120 180 M 10 240 L 150 240 M 30 320 L 110 320"
        stroke="#60A5FA" strokeWidth="4" strokeLinecap="round" opacity="0.6"
        animate={{ x: [-30, 10, -30], opacity: [0.3, 0.8, 0.3] }}
        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
      />
      <motion.path
        d="M 380 190 L 480 190 M 350 260 L 490 260 M 390 340 L 470 340"
        stroke="#60A5FA" strokeWidth="4" strokeLinecap="round" opacity="0.6"
        animate={{ x: [10, -30, 10], opacity: [0.3, 0.8, 0.3] }}
        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
      />
      {/* Floating lightning bolts */}
      <motion.g
        animate={{ y: [-10, 10, -10], scale: [0.9, 1.1, 0.9] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      >
        <circle cx="85" cy="150" r="24" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="3" />
        <text x="73" y="158" fontSize="22">⚡</text>
      </motion.g>
      <motion.g
        animate={{ y: [10, -10, 10], scale: [1, 1.15, 1] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
      >
        <circle cx="415" cy="140" r="26" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="3" />
        <text x="402" y="149" fontSize="24">🚀</text>
      </motion.g>
    </motion.g>
  );
}

function FunEffects() {
  const confettiPieces = [
    { x: 90, y: 120, color: "#EC4899", rotate: 25, delay: 0 },
    { x: 140, y: 80, color: "#F59E0B", rotate: -15, delay: 0.2 },
    { x: 210, y: 60, color: "#10B981", rotate: 45, delay: 0.4 },
    { x: 290, y: 65, color: "#3B82F6", rotate: -35, delay: 0.1 },
    { x: 360, y: 90, color: "#8B5CF6", rotate: 20, delay: 0.3 },
    { x: 420, y: 135, color: "#EF4444", rotate: -50, delay: 0.5 },
  ];

  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Vibrant pink celebration glow */}
      <motion.circle
        cx="250" cy="250" r="210"
        fill="#EC4899" opacity="0.16"
        animate={{ scale: [0.96, 1.06, 0.96], opacity: [0.14, 0.22, 0.14] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
      />
      {/* Floating confetti ribbons & stars */}
      {confettiPieces.map((item, index) => (
        <motion.g
          key={index}
          initial={{ y: item.y + 40, opacity: 0 }}
          animate={{
            y: [item.y, item.y - 18, item.y],
            rotate: [item.rotate, item.rotate + 360, item.rotate + 720],
            opacity: 1
          }}
          transition={{ repeat: Infinity, duration: 2.8, delay: item.delay, ease: "easeInOut" }}
        >
          <rect x={item.x} y={item.y} width="14" height="8" rx="4" fill={item.color} />
        </motion.g>
      ))}
      <motion.g animate={{ y: [-6, 6, -6] }} transition={{ repeat: Infinity, duration: 2.2 }}>
        <circle cx="85" cy="170" r="24" fill="#FCE7F3" stroke="#EC4899" strokeWidth="3" />
        <text x="73" y="178" fontSize="22">🎉</text>
      </motion.g>
      <motion.g animate={{ y: [8, -8, 8] }} transition={{ repeat: Infinity, duration: 2.6 }}>
        <circle cx="415" cy="180" r="24" fill="#FCE7F3" stroke="#EC4899" strokeWidth="3" />
        <text x="403" y="188" fontSize="22">🏅</text>
      </motion.g>
    </motion.g>
  );
}

interface HeroBearProps {
  activeMode: string;
  onBearClick: () => void;
  isActive: boolean;
}

function HeroBear({ activeMode, onBearClick, isActive }: HeroBearProps) {
  const [mousePos, setMousePos] = useState({ x: 250, y: 150 });
  const svgRef = useRef<HTMLDivElement>(null);
  const pointerFrameRef = useRef<number | null>(null);
  const latestPointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!isActive) return;

    const handleWindowPointerMove = (event: PointerEvent) => {
      latestPointerRef.current = { x: event.clientX, y: event.clientY };
      if (pointerFrameRef.current !== null) return;

      pointerFrameRef.current = requestAnimationFrame(() => {
        pointerFrameRef.current = null;
        if (!svgRef.current) return;

        const rect = svgRef.current.getBoundingClientRect();
        const { x, y } = latestPointerRef.current;
        const svgX = ((x - rect.left) / rect.width) * 500;
        const svgY = ((y - rect.top) / rect.height) * 560 - 60;
        setMousePos({ x: svgX, y: svgY });
      });
    };

    window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      if (pointerFrameRef.current !== null) {
        cancelAnimationFrame(pointerFrameRef.current);
        pointerFrameRef.current = null;
      }
    };
  }, [isActive]);

  const getEyeOffset = (eyeCx: number, eyeCy: number) => {
    const dx = mousePos.x - eyeCx;
    const dy = mousePos.y - eyeCy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const maxOffset = 5;
    const factor = Math.min(maxOffset, dist * 0.024);
    return { dx: (dx / (dist || 1)) * factor, dy: (dy / (dist || 1)) * factor };
  };

  const leftEye = getEyeOffset(215, 150);
  const rightEye = getEyeOffset(285, 150);

  // Animation variants customized per Tagline Pillar
  const containerVariants: Variants = {
    easier: { y: [0, -5, 0], transition: { repeat: Infinity, duration: 3.2, ease: "easeInOut" } },
    faster: { y: [0, -3, 0], transition: { repeat: Infinity, duration: 1.6, ease: "easeInOut" } },
    fun: { y: [0, -4, 0], transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" } }
  };

  const shadowVariants: Variants = {
    easier: { scale: [1, 0.94, 1], opacity: [0.08, 0.05, 0.08], transition: { repeat: Infinity, duration: 3.2, ease: "easeInOut" } },
    faster: { scale: [1, 0.96, 1], opacity: [0.08, 0.06, 0.08], transition: { repeat: Infinity, duration: 1.6, ease: "easeInOut" } },
    fun: { scale: [1, 0.95, 1], opacity: [0.08, 0.05, 0.08], transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" } }
  };

  const torsoVariants: Variants = {
    easier: { scaleY: [1, 1.015, 1], scaleX: [1, 0.99, 1], rotate: 0, x: 0, transition: { repeat: Infinity, duration: 3.2, ease: "easeInOut" } },
    faster: { scaleY: [1, 1.02, 1], scaleX: [1, 0.98, 1], rotate: 8, x: 14, transition: { repeat: Infinity, duration: 1.6, ease: "easeInOut" } },
    fun: { scaleY: [1, 1.015, 1], scaleX: [1, 0.99, 1], rotate: 0, x: 0, transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" } }
  };

  const headVariants: Variants = {
    easier: { rotate: [4, 8, 4], y: [-2, 1, -2], x: [2, 4, 2], transition: { repeat: Infinity, duration: 3.2, ease: "easeInOut" } },
    faster: { rotate: [10, 14, 10], y: [-1, -3, -1], x: [10, 14, 10], transition: { repeat: Infinity, duration: 1.6, ease: "easeInOut" } },
    fun: { rotate: [-4, 4, -4], y: [-2, 1, -2], x: 0, transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" } }
  };

  const hatVariants: Variants = {
    easier: { x: 0, transition: { duration: 0.4 } },
    faster: { x: -8, rotate: -6, transition: { duration: 0.4 } },
    fun: { x: 0, rotate: 0, transition: { duration: 0.4 } }
  };

  const pompomVariants: Variants = {
    easier: { y: [3, 6, 3], x: [5, 7, 5], transition: { repeat: Infinity, duration: 3.2, ease: "easeInOut" } },
    faster: { y: [2, 5, 2], x: [-10, -14, -10], transition: { repeat: Infinity, duration: 1.6, ease: "easeInOut" } },
    fun: { y: [3, 6, 3], x: [5, 7, 5], transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" } }
  };

  const leftArmVariants: Variants = {
    easier: { rotate: [0, -18, -8, -18, 0], transition: { repeat: Infinity, duration: 3.2, ease: "easeInOut" } },
    faster: { rotate: [-15, -25, -15], x: 6, transition: { repeat: Infinity, duration: 1.6, ease: "easeInOut" } },
    fun: { rotate: [-20, -35, -20], transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" } }
  };

  const rightArmVariants: Variants = {
    easier: { rotate: [0, -3, 0], x: 0, y: 0, transition: { repeat: Infinity, duration: 3.2, ease: "easeInOut" } },
    faster: { rotate: [-2, 2, -2], x: 0, y: 0, transition: { repeat: Infinity, duration: 1.6, ease: "easeInOut" } },
    fun: { rotate: [0, -5, 0], x: 0, y: 0, transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" } }
  };

  const mouthVariants: Variants = {
    easier: { d: "M 230 190 Q 250 216 270 190", fill: "#2E2218", stroke: "#2E2218", strokeWidth: 2, strokeLinecap: "round" },
    faster: { d: "M 228 186 Q 250 224 272 186", fill: "#2E2218", stroke: "#2E2218", strokeWidth: 2.5, strokeLinecap: "round" },
    fun: { d: "M 224 180 Q 250 236 276 180", fill: "#FF6B6B", stroke: "#2E2218", strokeWidth: 3, strokeLinecap: "round" }
  };

  const eyebrowLeftVariants: Variants = {
    easier: { y: -10, rotate: 6, transition: { duration: 0.4 } },
    faster: { y: -6, rotate: -14, transition: { duration: 0.4 } },
    fun: { y: -14, rotate: 10, transition: { duration: 0.4 } }
  };

  const eyebrowRightVariants: Variants = {
    easier: { y: -10, rotate: -6, transition: { duration: 0.4 } },
    faster: { y: -6, rotate: 14, transition: { duration: 0.4 } },
    fun: { y: -14, rotate: -10, transition: { duration: 0.4 } }
  };

  const cheekVariants: Variants = {
    easier: { opacity: 0.65, scale: 1, transition: { duration: 0.4 } },
    faster: { opacity: 0.75, scale: 1.1, transition: { duration: 0.4 } },
    fun: { opacity: 0.95, scale: 1.3, transition: { duration: 0.4 } }
  };

  return (
    <motion.div
      ref={svgRef}
      style={{ width: '100%', maxWidth: '520px', height: 'auto', aspectRatio: '500/560', cursor: 'pointer', originX: 0.5, originY: 1, margin: '0 auto' }}
      initial={activeMode}
      animate={isActive ? activeMode : false}
      onClick={onBearClick}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <svg viewBox="0 -60 500 560" width="100%" height="100%" style={{ overflow: 'visible' }}>
        <AnimatePresence mode="wait">
          {isActive && activeMode === 'easier' && <EasierEffects key="easier" />}
          {isActive && activeMode === 'faster' && <FasterEffects key="faster" />}
          {isActive && activeMode === 'fun' && <FunEffects key="fun" />}
        </AnimatePresence>

        <motion.ellipse cx="250" cy="465" rx="145" ry="16" fill="#000000" variants={shadowVariants} />

        <motion.g id="bear" variants={containerVariants}>
          {/* LEGS & FEET PAWS */}
          <g id="legs">
            {/* Right Foot */}
            <path d="M 170 435 C 170 475, 230 480, 235 440 Z" fill="#E06A33" />
            <ellipse cx="184" cy="466" rx="8" ry="12" fill="#E06A33" transform="rotate(15 184 466)" />
            <ellipse cx="202" cy="470" rx="8" ry="12" fill="#E06A33" />
            <ellipse cx="220" cy="465" rx="8" ry="12" fill="#E06A33" transform="rotate(-15 220 465)" />
            <path d="M 183 475 L 181 484 M 201 479 L 200 488 M 219 474 L 221 482" stroke="#2E2218" strokeWidth="5" strokeLinecap="round" />

            {/* Left Foot */}
            <path d="M 270 440 C 275 480, 335 485, 335 435 Z" fill="#FF8247" />
            <ellipse cx="286" cy="465" rx="8" ry="12" fill="#FF8247" transform="rotate(15 286 465)" />
            <ellipse cx="304" cy="470" rx="8" ry="12" fill="#FF8247" />
            <ellipse cx="322" cy="466" rx="8" ry="12" fill="#FF8247" transform="rotate(-15 322 466)" />
            <path d="M 285 474 L 283 483 M 303 479 L 302 488 M 321 475 L 323 483" stroke="#2E2218" strokeWidth="5" strokeLinecap="round" />
          </g>

          {/* MAIN BODY */}
          <motion.g id="torso" variants={torsoVariants} style={{ transformOrigin: "250px 460px" }}>
            <path d="M 250 120 C 320 120, 360 180, 370 280 C 380 400, 350 460, 250 460 C 150 460, 130 400, 155 280 C 165 180, 180 120, 250 120 Z" fill="#FF8247" />
            <path d="M 360 280 C 370 395, 345 450, 250 450 C 310 440, 340 380, 330 280 C 320 180, 280 140, 250 125 C 315 125, 350 185, 360 280 Z" fill="#E06A33" opacity="0.4" />
            <path d="M 250 125 C 315 125, 350 185, 360 280 C 370 395, 345 450, 250 450 C 155 450, 140 395, 165 280 C 175 185, 185 125, 250 125 Z" fill="none" stroke="#FFFFFF" strokeWidth="4" opacity="0.18" />

            <ellipse cx="250" cy="335" rx="100" ry="92" fill="#FFFBF0" />
            <ellipse cx="250" cy="205" rx="40" ry="15" fill="#E06A33" opacity="0.2" />
            <path d="M 170 270 Q 250 310 330 270 Q 250 240 170 270 Z" fill="#E06A33" opacity="0.1" />

            {/* HEAD */}
            <motion.g id="head" variants={headVariants} style={{ transformOrigin: "250px 180px" }}>
              <circle cx="190" cy="130" r="18" fill="#FF8247" />
              <circle cx="190" cy="132" r="10" fill="#E06A33" opacity="0.4" />
              <circle cx="310" cy="130" r="18" fill="#FF8247" />
              <circle cx="310" cy="132" r="10" fill="#E06A33" opacity="0.4" />

              <motion.g id="hat" variants={hatVariants}>
                <path d="M 215 102 Q 250 108 285 102" stroke="#3A754B" strokeWidth="18" strokeLinecap="round" fill="none" />
                <path d="M 218 102 C 218 55, 282 55, 282 102 Z" fill="#539C68" />
                <path d="M 212 102 Q 250 118 288 102" stroke="#539C68" strokeWidth="16" strokeLinecap="round" fill="none" />
                <path d="M 235 105 L 235 65 M 245 108 L 245 60 M 255 108 L 255 60 M 265 105 L 265 65" stroke="#3A754B" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
                <path d="M 225 102 L 225 105 M 240 106 L 240 109 M 260 106 L 260 109 M 275 102 L 275 105" stroke="#3A754B" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
                <motion.circle cx="250" cy="52" r="12" fill="#539C68" variants={pompomVariants} />
              </motion.g>

              <ellipse cx="250" cy="180" rx="48" ry="36" fill="#FFFBF0" />
              <ellipse cx="250" cy="162" rx="26" ry="14" fill="#2E2218" />
              <ellipse cx="242" cy="158" rx="8" ry="4" fill="#FFFBF0" fillOpacity="0.4" transform="rotate(-15 242 158)" />

              <motion.ellipse cx="195" cy="185" rx="12" ry="8" fill="#FF6B6B" variants={cheekVariants} />
              <motion.ellipse cx="305" cy="185" rx="12" ry="8" fill="#FF6B6B" variants={cheekVariants} />

              {/* LEFT EYE */}
              <g style={{ transformOrigin: "215px 150px" }}>
                <ellipse cx="215" cy="150" rx="10" ry="12" fill="#FFFFFF" opacity="0.9" />
                {activeMode === 'fun' ? (
                  <path d="M 206 151 Q 215 142 224 151" stroke="#2E2218" strokeWidth="4" strokeLinecap="round" fill="none" />
                ) : (
                  <>
                    <motion.ellipse
                      cx={215 + leftEye.dx * (activeMode === 'faster' ? 1.2 : 0.7)}
                      cy={150 + leftEye.dy * (activeMode === 'faster' ? 1.2 : 0.7)}
                      rx={activeMode === 'faster' ? 8 : 7}
                      ry={activeMode === 'faster' ? 10 : 9}
                      fill="#3D2B1F"
                    />
                    <motion.circle
                      cx={215 + leftEye.dx * (activeMode === 'faster' ? 1.2 : 1)}
                      cy={150 + leftEye.dy * (activeMode === 'faster' ? 1.2 : 1)}
                      r="4" fill="#1A0E06"
                    />
                    <circle cx={213 + leftEye.dx} cy={148 + leftEye.dy} r="2" fill="#FFFFFF" />
                    <circle cx={217 + leftEye.dx} cy={152 + leftEye.dy} r="1" fill="#FFFFFF" opacity="0.5" />
                  </>
                )}
                <path d="M 205 144 Q 215 140 225 144" stroke="#2E2218" strokeWidth="2" fill="none" opacity="0.25" />
              </g>

              {/* RIGHT EYE */}
              <g style={{ transformOrigin: "285px 150px" }}>
                <ellipse cx="285" cy="150" rx="10" ry="12" fill="#FFFFFF" opacity="0.9" />
                {activeMode === 'fun' ? (
                  <path d="M 276 151 Q 285 142 294 151" stroke="#2E2218" strokeWidth="4" strokeLinecap="round" fill="none" />
                ) : activeMode === 'easier' ? (
                  <path d="M 276 151 Q 285 156 294 151" stroke="#2E2218" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                ) : (
                  <>
                    <motion.ellipse
                      cx={285 + rightEye.dx * (activeMode === 'faster' ? 1.2 : 0.7)}
                      cy={150 + rightEye.dy * (activeMode === 'faster' ? 1.2 : 0.7)}
                      rx={activeMode === 'faster' ? 8 : 7}
                      ry={activeMode === 'faster' ? 10 : 9}
                      fill="#3D2B1F"
                    />
                    <motion.circle
                      cx={285 + rightEye.dx * (activeMode === 'faster' ? 1.2 : 1)}
                      cy={150 + rightEye.dy * (activeMode === 'faster' ? 1.2 : 1)}
                      r="4" fill="#1A0E06"
                    />
                    <circle cx={283 + rightEye.dx} cy={148 + rightEye.dy} r="2" fill="#FFFFFF" />
                    <circle cx={287 + rightEye.dx} cy={152 + rightEye.dy} r="1" fill="#FFFFFF" opacity="0.5" />
                  </>
                )}
                <path d="M 275 144 Q 285 140 295 144" stroke="#2E2218" strokeWidth="2" fill="none" opacity="0.25" />
              </g>

              {/* EYEBROWS */}
              <motion.path
                d="M 205 132 Q 215 125 225 132"
                stroke="#2E2218" strokeWidth="3.5" strokeLinecap="round" fill="none"
                variants={eyebrowLeftVariants}
                style={{ transformOrigin: "215px 132px" }}
              />
              <motion.path
                d="M 275 132 Q 285 125 295 132"
                stroke="#2E2218" strokeWidth="3.5" strokeLinecap="round" fill="none"
                variants={eyebrowRightVariants}
                style={{ transformOrigin: "285px 132px" }}
              />

              {/* MOUTH & TONGUE */}
              <motion.path variants={mouthVariants} />
              {activeMode === 'fun' && (
                <motion.path
                  d="M 238 214 Q 250 228 262 214"
                  fill="#FF6B6B" stroke="#2E2218" strokeWidth="1.5"
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                />
              )}
            </motion.g>

            {/* RIGHT ARM */}
            <motion.g id="right-arm" variants={rightArmVariants} style={{ transformOrigin: "170px 240px" }}>
              <path d="M 170 230 C 100 270, 80 350, 110 420 C 130 450, 160 430, 150 380 C 140 330, 160 270, 190 240 Z" fill="#E06A33" />
              <path d="M 175 235 C 105 275, 85 355, 115 425 C 135 455, 165 440, 155 395 C 145 345, 165 280, 200 250 Z" fill="#FF8247" />
              <path d="M 106 415 L 102 422 M 116 422 L 112 430 M 126 418 L 123 426" stroke="#2E2218" strokeWidth="5" strokeLinecap="round" />
            </motion.g>
          </motion.g>

          {/* LEFT ARM (Waving/Cheering Paw) */}
          <motion.g id="left-arm" variants={leftArmVariants} style={{ transformOrigin: "330px 240px" }}>
            <path d="M 325 245 C 350 200, 390 190, 420 235 C 435 275, 395 320, 360 310 C 335 300, 320 280, 325 245 Z" fill="#E06A33" />
            <path d="M 330 250 C 355 205, 395 195, 425 240 C 440 280, 400 325, 365 315 C 340 305, 325 285, 330 250 Z" fill="#FF8247" />

            <g id="paw-pads">
              <ellipse cx="395" cy="255" rx="12" ry="16" fill="#2E2218" transform="rotate(-30 395 255)" />
              <ellipse cx="392" cy="252" rx="4" ry="6" fill="#FFFFFF" opacity="0.25" transform="rotate(-30 392 252)" />
              <circle cx="415" cy="235" r="4.5" fill="#2E2218" />
              <circle cx="414" cy="234" r="1.5" fill="#FFFFFF" opacity="0.25" />
              <circle cx="405" cy="225" r="4.5" fill="#2E2218" />
              <circle cx="404" cy="224" r="1.5" fill="#FFFFFF" opacity="0.25" />
              <circle cx="390" cy="220" r="4.5" fill="#2E2218" />
              <circle cx="389" cy="219" r="1.5" fill="#FFFFFF" opacity="0.25" />
            </g>
            <path d="M 425 233 L 431 229 M 415 220 L 421 214 M 399 214 L 405 207" stroke="#2E2218" strokeWidth="5" strokeLinecap="round" />
          </motion.g>
        </motion.g>
      </svg>
    </motion.div>
  );
}

export default function Ani12() {
  const [activeMode, setActiveMode] = useState<"easier" | "faster" | "fun">("easier");
  const [autoPlay, setAutoPlay] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isNearViewport = useInView(wrapperRef, { margin: '200px 0px' });

  const triggerMode = useCallback((mode: "easier" | "faster" | "fun", userTriggered = false) => {
    setActiveMode(mode);

    if (userTriggered) {
      setAutoPlay(false);
      if (timerRef.current) clearInterval(timerRef.current);
      setTimeout(() => setAutoPlay(true), 12000);
    }
  }, []);

  useEffect(() => {
    if (!autoPlay || !isNearViewport) return;

    const modes: Array<"easier" | "faster" | "fun"> = ["easier", "faster", "fun"];
    timerRef.current = setInterval(() => {
      setActiveMode((prev) => {
        const nextIndex = (modes.indexOf(prev) + 1) % modes.length;
        return modes[nextIndex];
      });
    }, 5200);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [autoPlay, isNearViewport]);

  const handleBearClick = () => {
    const modes: Array<"easier" | "faster" | "fun"> = ["easier", "faster", "fun"];
    setActiveMode((prev) => {
      const nextIndex = (modes.indexOf(prev) + 1) % modes.length;
      return modes[nextIndex];
    });
  };

  const currentPillar = TAGLINE_PILLARS[activeMode];

  return (
    <div className="ani12-wrapper" ref={wrapperRef}>
      <div className="ani12-layout">
        {/* Left Column: Transition text + mode selectors */}
        <div className="ani12-text-col">
          {/* Main Tagline Headline */}
          <div className="ani12-headline-block">
            <h2 className="ani12-headline">
              Making learning{' '}
              <br />
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeMode}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="ani12-active-word"
                  style={{
                    color: currentPillar.color,
                    borderBottom: `5px solid ${currentPillar.color}33`,
                  }}
                >
                  {activeMode === 'easier' && 'easier.'}
                  {activeMode === 'faster' && 'faster.'}
                  {activeMode === 'fun' && 'and fun!'}
                </motion.span>
              </AnimatePresence>
            </h2>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeMode}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: "easeOut", delay: 0.08 }}
                className="ani12-description"
              >
                {currentPillar.description}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Mode Selector — horizontal pill row */}
          <div className="ani12-mode-row">
            {Object.entries(TAGLINE_PILLARS).map(([key, pillar]) => {
              const isActive = activeMode === key;
              return (
                <motion.button
                  key={key}
                  onClick={() => triggerMode(key as "easier" | "faster" | "fun", true)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className={`ani12-mode-pill ${isActive ? 'active' : ''}`}
                  style={{
                    '--pill-color': pillar.color,
                    '--pill-bg': isActive ? `${pillar.color}14` : 'transparent',
                    '--pill-border': isActive ? pillar.color : '#E2E8F0',
                  } as React.CSSProperties}
                >
                  <span className="ani12-pill-label">{pillar.title}</span>
                  {isActive && (
                    <motion.span
                      layoutId="ani12ActiveDot"
                      className="ani12-pill-dot"
                      style={{ backgroundColor: pillar.color }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Animated Bear */}
        <div className="ani12-bear-col">
          <HeroBear
            activeMode={activeMode}
            onBearClick={handleBearClick}
            isActive={isNearViewport}
          />
        </div>
      </div>
    </div>
  );
}
