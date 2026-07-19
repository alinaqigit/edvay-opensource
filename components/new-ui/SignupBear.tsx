"use client";
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, TargetAndTransition } from 'framer-motion';

interface MouthConfig {
  d: string;
  fill: string;
  stroke: string;
}

interface EyeOverrideConfig {
  dxAdd?: number;
}

interface StateConfig {
  container: any;
  torso: any;
  head: any;
  leftArm: any;
  rightArm: any;
  eyeScaleY: number;
  eyeScaleYLeft?: number;
  eyebrowLeft: any;
  eyebrowRight: any;
  mouth: MouthConfig;
  cheekOpacity: number;
  cheekScale: number;
  tracking: boolean;
  eyeOverride: 'crescents' | 'covered' | EyeOverrideConfig | null;
  showEyebrows: boolean;
  tongue: boolean;
}

// ── State animation configs ──────────────────────────────────────────
const STATE_CONFIGS: Record<string, StateConfig> = {
  waving: {
    container: { y: [0, -4, 0], transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' } },
    torso: { scale: [1, 1.008, 1], transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' } },
    head: { rotate: [6, 10, 6], transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' } },
    leftArm: { rotate: [0, -25, -10, -25, 0], transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' } },
    rightArm: { rotate: 0 },
    eyeScaleY: 1.25,
    eyebrowLeft: { y: [-8, -11, -8], transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' } },
    eyebrowRight: { y: [-8, -11, -8], transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' } },
    mouth: { d: 'M 230 188 Q 250 220 270 188 Z', fill: '#2E2218', stroke: 'none' },
    cheekOpacity: 0.65,
    cheekScale: 1,
    tracking: true,
    eyeOverride: null,
    showEyebrows: true,
    tongue: false,
  },
  curious: {
    container: { y: 0 },
    torso: { scale: 1 },
    head: { rotate: -8, x: 6 },
    leftArm: { rotate: 0 },
    rightArm: { rotate: 0 },
    eyeScaleY: 1.3,
    eyebrowLeft: { y: -12 },
    eyebrowRight: { y: -6 },
    mouth: { d: 'M 235 188 Q 250 198 265 188', fill: 'none', stroke: '#2E2218' },
    cheekOpacity: 0.5,
    cheekScale: 1,
    tracking: true,
    eyeOverride: null,
    showEyebrows: true,
    tongue: false,
  },
  thinking: {
    container: { rotate: 3 },
    torso: { scale: 1 },
    head: { rotate: -5, y: -5 },
    leftArm: { rotate: 0 },
    rightArm: { rotate: -60 },
    eyeScaleY: 1,
    eyeScaleYLeft: 0.7,
    eyebrowLeft: { y: -2 },
    eyebrowRight: { y: -2 },
    mouth: { d: 'M 238 190 Q 250 186 262 190', fill: 'none', stroke: '#2E2218' },
    cheekOpacity: 0.3,
    cheekScale: 1,
    tracking: true,
    eyeOverride: null,
    showEyebrows: true,
    tongue: false,
  },
  pointing: {
    container: { y: 0 },
    torso: { scale: 1 },
    head: { rotate: 5 },
    leftArm: { rotate: -90 },
    rightArm: { rotate: 0 },
    eyeScaleY: 1,
    eyebrowLeft: { y: -6 },
    eyebrowRight: { y: -6 },
    mouth: { d: 'M 232 188 Q 250 210 268 188 Z', fill: '#2E2218', stroke: 'none' },
    cheekOpacity: 0.55,
    cheekScale: 1,
    tracking: true,
    eyeOverride: null,
    showEyebrows: true,
    tongue: false,
  },
  excited: {
    container: { y: [0, -20, 0], transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } },
    torso: { scale: [1, 1.02, 1], transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } },
    head: { rotate: [-5, 5], transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } },
    leftArm: { rotate: -15 },
    rightArm: { rotate: 15 },
    eyeScaleY: 1.4,
    eyebrowLeft: { y: [-12, -15, -12], transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } },
    eyebrowRight: { y: [-12, -15, -12], transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } },
    mouth: { d: 'M 225 188 Q 250 228 275 188 Z', fill: '#2E2218', stroke: 'none' },
    cheekOpacity: 0.85,
    cheekScale: 1.1,
    tracking: true,
    eyeOverride: null,
    showEyebrows: true,
    tongue: false,
  },
  gentle: {
    container: { rotate: 2 },
    torso: { scale: 1 },
    head: { rotate: 5 },
    leftArm: { rotate: 0 },
    rightArm: { rotate: -30 },
    eyeScaleY: 0.8,
    eyebrowLeft: { y: -2 },
    eyebrowRight: { y: -2 },
    mouth: { d: 'M 237 190 Q 250 200 263 190', fill: 'none', stroke: '#2E2218' },
    cheekOpacity: 0.7,
    cheekScale: 1,
    tracking: true,
    eyeOverride: null,
    showEyebrows: true,
    tongue: false,
  },
  presenting: {
    container: { y: 0 },
    torso: { scale: 1 },
    head: { rotate: 5 },
    leftArm: { rotate: -70 },
    rightArm: { rotate: 0 },
    eyeScaleY: 1,
    eyebrowLeft: { y: -8 },
    eyebrowRight: { y: -8 },
    mouth: { d: 'M 230 188 Q 250 220 270 188 Z', fill: '#2E2218', stroke: 'none' },
    cheekOpacity: 0.6,
    cheekScale: 1,
    tracking: true,
    eyeOverride: { dxAdd: 2 },
    showEyebrows: true,
    tongue: false,
  },
  privacy: {
    container: { y: 0 },
    torso: { scale: 1 },
    head: { y: 10 },
    leftArm: { rotate: -140 },
    rightArm: { rotate: 140 },
    eyeScaleY: 1,
    eyebrowLeft: { y: 0 },
    eyebrowRight: { y: 0 },
    mouth: { d: 'M 228 192 Q 250 220 272 192 Z', fill: '#2E2218', stroke: 'none' },
    cheekOpacity: 0.8,
    cheekScale: 1,
    tracking: false,
    eyeOverride: 'covered',
    showEyebrows: false,
    tongue: false,
  },
  celebrate: {
    container: { y: [0, -35, 0], transition: { duration: 0.8, repeat: Infinity, ease: 'easeInOut' } },
    torso: { scale: [1, 1.03, 1], transition: { duration: 0.8, repeat: Infinity, ease: 'easeInOut' } },
    head: { rotate: [-5, 5], transition: { duration: 0.8, repeat: Infinity, ease: 'easeInOut' } },
    leftArm: { rotate: -150 },
    rightArm: { rotate: 150 },
    eyeScaleY: 1,
    eyebrowLeft: { opacity: 0 },
    eyebrowRight: { opacity: 0 },
    mouth: { d: 'M 222 188 Q 250 235 278 188 Z', fill: '#2E2218', stroke: 'none' },
    cheekOpacity: 0.95,
    cheekScale: 1.3,
    tracking: false,
    eyeOverride: 'crescents',
    showEyebrows: false,
    tongue: true,
  },
  waiting: {
    container: { y: [0, -3, 0], transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' } },
    torso: { scale: 1 },
    head: { rotate: [0, 3, 0], transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' } },
    leftArm: { rotate: 0 },
    rightArm: { rotate: 0 },
    eyeScaleY: 1.2,
    eyebrowLeft: { y: -8 },
    eyebrowRight: { y: -8 },
    mouth: { d: 'M 235 190 Q 250 200 265 190', fill: 'none', stroke: '#2E2218' },
    cheekOpacity: 0.5,
    cheekScale: 1,
    tracking: true,
    eyeOverride: null,
    showEyebrows: true,
    tongue: false,
  },
  correct: {
    container: { y: [0, -30, 0], transition: { duration: 0.6, ease: 'easeOut' } },
    torso: { scale: [1, 1.05, 1], transition: { duration: 0.6, ease: 'easeOut' } },
    head: { rotate: [0, -8, 5, 0], transition: { duration: 0.6, ease: 'easeOut' } },
    leftArm: { rotate: -140 },
    rightArm: { rotate: 140 },
    eyeScaleY: 1,
    eyebrowLeft: { y: -14 },
    eyebrowRight: { y: -14 },
    mouth: { d: 'M 222 188 Q 250 235 278 188 Z', fill: '#2E2218', stroke: 'none' },
    cheekOpacity: 0.95,
    cheekScale: 1.3,
    tracking: false,
    eyeOverride: 'crescents',
    showEyebrows: true,
    tongue: true,
  },
  wrong: {
    container: { y: 5 },
    torso: { scale: 0.97 },
    head: { rotate: -10, y: 8 },
    leftArm: { rotate: 5 },
    rightArm: { rotate: -5 },
    eyeScaleY: 1.1,
    eyebrowLeft: { y: -2, rotate: 10 },
    eyebrowRight: { y: -2, rotate: -10 },
    mouth: { d: 'M 235 198 Q 250 188 265 198', fill: 'none', stroke: '#2E2218' },
    cheekOpacity: 0.3,
    cheekScale: 0.9,
    tracking: true,
    eyeOverride: null,
    showEyebrows: true,
    tongue: false,
  },
  victory: {
    container: { y: [0, -40, 0], transition: { duration: 0.7, repeat: Infinity, ease: 'easeInOut' } },
    torso: { scale: [1, 1.04, 1], transition: { duration: 0.7, repeat: Infinity, ease: 'easeInOut' } },
    head: { rotate: [-8, 8], transition: { duration: 0.7, repeat: Infinity, ease: 'easeInOut' } },
    leftArm: { rotate: [-150, -160, -150], transition: { duration: 0.7, repeat: Infinity, ease: 'easeInOut' } },
    rightArm: { rotate: [150, 160, 150], transition: { duration: 0.7, repeat: Infinity, ease: 'easeInOut' } },
    eyeScaleY: 1,
    eyebrowLeft: { opacity: 0 },
    eyebrowRight: { opacity: 0 },
    mouth: { d: 'M 220 188 Q 250 240 280 188 Z', fill: '#2E2218', stroke: 'none' },
    cheekOpacity: 1,
    cheekScale: 1.4,
    tracking: false,
    eyeOverride: 'crescents',
    showEyebrows: false,
    tongue: true,
  },
  consoling: {
    container: { y: 0, rotate: 3 },
    torso: { scale: 1 },
    head: { rotate: 8 },
    leftArm: { rotate: -70 },
    rightArm: { rotate: 0 },
    eyeScaleY: 1.1,
    eyebrowLeft: { y: -4, rotate: 8 },
    eyebrowRight: { y: -4, rotate: -8 },
    mouth: { d: 'M 234 192 Q 250 202 266 192', fill: 'none', stroke: '#2E2218' },
    cheekOpacity: 0.6,
    cheekScale: 1,
    tracking: true,
    eyeOverride: null,
    showEyebrows: true,
    tongue: false,
  },
};

interface SignupBearProps {
  state?: string;
  speechText?: string;
  speechVisible?: boolean;
  size?: number;
}

export default function SignupBear({ state = 'waving', speechText = '', speechVisible = true, size = 320 }: SignupBearProps) {
  const [mousePos, setMousePos] = useState({ x: 250, y: 150 });
  const svgRef = useRef<SVGSVGElement>(null);

  // ── Eye tracking ─────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const svgX = ((e.clientX - rect.left) / rect.width) * 500;
      const svgY = ((e.clientY - rect.top) / rect.height) * 560 - 60;
      setMousePos({ x: svgX, y: svgY });
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  const getEyeOffset = useCallback(
    (eyeCx: number, eyeCy: number) => {
      const cfg = STATE_CONFIGS[state] || STATE_CONFIGS.waving;
      if (!cfg.tracking) return { dx: 0, dy: 0 };

      const dx = mousePos.x - eyeCx;
      const dy = mousePos.y - eyeCy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxOffset = 4.5;
      const factor = Math.min(maxOffset, dist * 0.022);
      const baseDx = (dx / (dist || 1)) * factor;
      const baseDy = (dy / (dist || 1)) * factor;

      const overrideObj = (cfg.eyeOverride && typeof cfg.eyeOverride === 'object') ? cfg.eyeOverride as EyeOverrideConfig : null;
      const dxAdd = overrideObj?.dxAdd || 0;
      return { dx: baseDx + dxAdd, dy: baseDy };
    },
    [mousePos, state],
  );

  const cfg = STATE_CONFIGS[state] || STATE_CONFIGS.waving;
  const leftEye = getEyeOffset(215, 150);
  const rightEye = getEyeOffset(285, 150);

  const svgWidth = size;
  const svgHeight = size * 1.16;

  // ── Transition spring defaults ────────────────────────────────────
  const spring = { type: 'spring', stiffness: 120, damping: 14 } as const;

  return (
    <div
      className="signup-bear-wrapper"
      style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      {/* ── Smooth Bear Component Background Pedestal ──────────────────────── */}
      <motion.div
        className="bear-pedestal-bg"
        style={{
          position: 'absolute',
          width: `${size * 0.9}px`,
          height: `${size * 0.9}px`,
          borderRadius: '50%',
          background: 'radial-gradient(circle at center, rgba(28, 176, 246, 0.22) 0%, rgba(28, 176, 246, 0.10) 60%, transparent 80%)',
          filter: 'blur(16px)',
          pointerEvents: 'none',
          zIndex: 0,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)'
        }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.75, 0.95, 0.75] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* ── Bear SVG ─────────────────────────────────────────────── */}
      <div className="signup-bear-svg-container" style={{ width: svgWidth, height: svgHeight, flexShrink: 0, position: 'relative', zIndex: 1 }}>
        <motion.svg
          ref={svgRef}
          viewBox="0 -60 500 560"
          width="100%"
          height="100%"
          style={{ overflow: 'visible' }}
          animate={cfg.container}
          transition={cfg.container.transition || spring}
        >
          {/* Shadow */}
          <motion.ellipse
            cx="250"
            cy="465"
            rx="145"
            ry="16"
            fill="#000000"
            animate={{ opacity: [0.08, 0.12, 0.08] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* ── Torso group ────────────────────────────────────── */}
          <motion.g
            style={{ transformOrigin: '250px 300px', transformBox: 'view-box' }}
            animate={cfg.torso}
            transition={cfg.torso.transition || spring}
          >
            {/* Body */}
            <path
              d="M 250 120 C 320 120, 360 180, 370 280 C 380 400, 350 460, 250 460 C 150 460, 130 400, 155 280 C 165 180, 180 120, 250 120 Z"
              fill="#FF8247"
            />
            <path
              d="M 360 280 C 370 395, 345 450, 250 450 C 310 440, 340 380, 330 280 C 320 180, 280 140, 250 125 C 315 125, 350 185, 360 280 Z"
              fill="#E06A33"
              opacity="0.4"
            />
            <ellipse cx="250" cy="335" rx="100" ry="92" fill="#FFFBF0" />

            {/* ── Legs ─────────────────────────────────────────── */}
            {/* Right Foot */}
            <path d="M 170 435 C 170 475, 230 480, 235 440 Z" fill="#E06A33" />
            <ellipse cx="184" cy="466" rx="8" ry="12" fill="#E06A33" transform="rotate(15 184 466)" />
            <ellipse cx="202" cy="470" rx="8" ry="12" fill="#E06A33" />
            <ellipse cx="220" cy="465" rx="8" ry="12" fill="#E06A33" transform="rotate(-15 220 465)" />
            <path
              d="M 183 475 L 181 484 M 201 479 L 200 488 M 219 474 L 221 482"
              stroke="#2E2218"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Left Foot */}
            <path d="M 270 440 C 275 480, 335 485, 335 435 Z" fill="#FF8247" />
            <ellipse cx="286" cy="465" rx="8" ry="12" fill="#FF8247" transform="rotate(15 286 465)" />
            <ellipse cx="304" cy="470" rx="8" ry="12" fill="#FF8247" />
            <ellipse cx="322" cy="466" rx="8" ry="12" fill="#FF8247" transform="rotate(-15 322 466)" />
            <path
              d="M 285 474 L 283 483 M 303 479 L 302 488 M 321 475 L 323 483"
              stroke="#2E2218"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* ── Head group ───────────────────────────────────── */}
            <motion.g
              style={{ transformOrigin: '250px 150px', transformBox: 'view-box' }}
              animate={cfg.head}
              transition={cfg.head.transition || spring}
            >
              {/* Ears */}
              <circle cx="190" cy="130" r="18" fill="#FF8247" />
              <circle cx="190" cy="132" r="10" fill="#E06A33" opacity="0.4" />
              <circle cx="310" cy="130" r="18" fill="#FF8247" />
              <circle cx="310" cy="132" r="10" fill="#E06A33" opacity="0.4" />

              {/* Hat */}
              <path
                d="M 215 102 Q 250 108 285 102"
                stroke="#3A754B"
                strokeWidth="18"
                strokeLinecap="round"
                fill="none"
              />
              <path d="M 218 102 C 218 55, 282 55, 282 102 Z" fill="#539C68" />
              <path
                d="M 212 102 Q 250 118 288 102"
                stroke="#539C68"
                strokeWidth="16"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 235 105 L 235 65 M 245 108 L 245 60 M 255 108 L 255 60 M 265 105 L 265 65"
                stroke="#3A754B"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.6"
              />
              <motion.circle cx="250" cy="52" r="12" fill="#539C68" />

              {/* Muzzle */}
              <ellipse cx="250" cy="180" rx="48" ry="36" fill="#FFFBF0" />

              {/* Nose */}
              <ellipse cx="250" cy="162" rx="26" ry="14" fill="#2E2218" />
              <ellipse
                cx="242"
                cy="158"
                rx="8"
                ry="4"
                fill="#FFFBF0"
                fillOpacity="0.4"
                transform="rotate(-15 242 158)"
              />

              {/* Cheeks */}
              <motion.ellipse
                cx="195"
                cy="185"
                rx="12"
                ry="8"
                fill="#FF6B6B"
                animate={{ opacity: cfg.cheekOpacity, scale: cfg.cheekScale }}
                transition={spring}
              />
              <motion.ellipse
                cx="305"
                cy="185"
                rx="12"
                ry="8"
                fill="#FF6B6B"
                animate={{ opacity: cfg.cheekOpacity, scale: cfg.cheekScale }}
                transition={spring}
              />

              {/* ── Eyes ─────────────────────────────────────── */}
              {cfg.eyeOverride === 'crescents' ? (
                /* Celebrate: happy crescent eyes */
                <>
                  <path
                    d="M 207 150 Q 215 140 223 150"
                    stroke="#2E2218"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M 277 150 Q 285 140 293 150"
                    stroke="#2E2218"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </>
              ) : cfg.eyeOverride === 'covered' ? (
                /* Privacy: paw-colored circles covering eyes */
                <>
                  <circle cx="215" cy="150" r="20" fill="#FF8247" />
                  <circle cx="285" cy="150" r="20" fill="#FF8247" />
                </>
              ) : (
                /* Normal tracking eyes */
                <>
                  {/* Left eye */}
                  <motion.g
                    style={{ transformOrigin: '215px 150px' }}
                    animate={{ scaleY: cfg.eyeScaleYLeft ?? cfg.eyeScaleY }}
                    transition={spring}
                  >
                    <ellipse cx="215" cy="150" rx="10" ry="12" fill="#FFFFFF" opacity="0.9" />
                    <motion.ellipse
                      cx={215 + leftEye.dx * 0.7}
                      cy={150 + leftEye.dy * 0.7}
                      rx="7"
                      ry="9"
                      fill="#3D2B1F"
                    />
                    <motion.circle cx={215 + leftEye.dx} cy={150 + leftEye.dy} r="4" fill="#1A0E06" />
                    <motion.circle cx={213 + leftEye.dx} cy={148 + leftEye.dy} r="2" fill="#FFFFFF" />
                    <path
                      d="M 205 144 Q 215 140 225 144"
                      stroke="#2E2218"
                      strokeWidth="2"
                      fill="none"
                      opacity="0.25"
                    />
                  </motion.g>
                  {/* Right eye */}
                  <motion.g
                    style={{ transformOrigin: '285px 150px' }}
                    animate={{ scaleY: cfg.eyeScaleY }}
                    transition={spring}
                  >
                    <ellipse cx="285" cy="150" rx="10" ry="12" fill="#FFFFFF" opacity="0.9" />
                    <motion.ellipse
                      cx={285 + rightEye.dx * 0.7}
                      cy={150 + rightEye.dy * 0.7}
                      rx="7"
                      ry="9"
                      fill="#3D2B1F"
                    />
                    <motion.circle cx={285 + rightEye.dx} cy={150 + rightEye.dy} r="4" fill="#1A0E06" />
                    <motion.circle cx={283 + rightEye.dx} cy={148 + rightEye.dy} r="2" fill="#FFFFFF" />
                    <path
                      d="M 275 144 Q 285 140 295 144"
                      stroke="#2E2218"
                      strokeWidth="2"
                      fill="none"
                      opacity="0.25"
                    />
                  </motion.g>
                </>
              )}

              {/* ── Eyebrows ─────────────────────────────────── */}
              {cfg.showEyebrows && (
                <>
                  <motion.path
                    d="M 205 132 Q 215 125 225 132"
                    stroke="#2E2218"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                    animate={cfg.eyebrowLeft}
                    transition={cfg.eyebrowLeft.transition || spring}
                  />
                  <motion.path
                    d="M 275 132 Q 285 125 295 132"
                    stroke="#2E2218"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                    animate={cfg.eyebrowRight}
                    transition={cfg.eyebrowRight.transition || spring}
                  />
                </>
              )}

              {/* ── Mouth ────────────────────────────────────── */}
              <motion.path
                d={cfg.mouth.d}
                fill={cfg.mouth.fill}
                stroke={cfg.mouth.stroke || 'none'}
                strokeWidth={cfg.mouth.stroke ? 2.5 : 0}
                strokeLinecap="round"
                transition={spring}
              />
              {/* Tongue (celebrate) */}
              {cfg.tongue && (
                <motion.ellipse
                  cx="250"
                  cy="215"
                  rx="15"
                  ry="8"
                  fill="#FF6B6B"
                  initial={{ opacity: 0, scaleY: 0 }}
                  animate={{ opacity: 1, scaleY: 1 }}
                  transition={spring}
                />
              )}
            </motion.g>

            {/* ── Arms ─────────────────────────────────────────── */}
            {/* Right arm (viewer's left) */}
            <motion.g
              style={{ transformOrigin: '180px 235px', transformBox: 'view-box' }}
              animate={cfg.rightArm}
              transition={cfg.rightArm.transition || spring}
            >
              <path
                d="M 170 230 C 100 270, 80 350, 110 420 C 130 450, 160 430, 150 380 C 140 330, 160 270, 190 240 C 195 220, 180 215, 170 230 Z"
                fill="#E06A33"
              />
              <path
                d="M 175 235 C 105 275, 85 355, 115 425 C 135 455, 165 440, 155 395 C 145 345, 165 280, 200 250 C 205 235, 190 225, 175 235 Z"
                fill="#FF8247"
              />
              <path
                d="M 106 415 L 102 422 M 116 422 L 112 430 M 126 418 L 123 426"
                stroke="#2E2218"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </motion.g>
            {/* Left arm (viewer's right / waving arm) */}
            <motion.g
              style={{ transformOrigin: '330px 240px', transformBox: 'view-box' }}
              animate={cfg.leftArm}
              transition={cfg.leftArm.transition || spring}
            >
              <path
                d="M 325 245 C 350 200, 390 190, 420 235 C 435 275, 395 320, 360 310 C 335 300, 320 280, 325 245 Z"
                fill="#E06A33"
              />
              <path
                d="M 330 250 C 355 205, 395 195, 425 240 C 440 280, 400 325, 365 315 C 340 305, 325 285, 330 250 Z"
                fill="#FF8247"
              />
              {/* Paw pads */}
              <ellipse cx="395" cy="255" rx="12" ry="16" fill="#2E2218" transform="rotate(-30 395 255)" />
              <circle cx="415" cy="235" r="4.5" fill="#2E2218" />
              <circle cx="405" cy="225" r="4.5" fill="#2E2218" />
              <circle cx="390" cy="220" r="4.5" fill="#2E2218" />
              <path
                d="M 415 231 L 421 223 M 405 221 L 411 213 M 390 216 L 396 208"
                stroke="#2E2218"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </motion.g>
          </motion.g>
        </motion.svg>
      </div>

      {/* ── Speech bubble ──────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        {speechVisible && speechText && (
          <motion.div
            key={speechText}
            initial={{ opacity: 0, scale: 0.8, x: -10 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: -10 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            style={{
              position: 'absolute',
              bottom: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 'max-content',
              maxWidth: 280,
              background: '#FFFFFF',
              border: '3px solid #FFCE99',
              borderRadius: 16,
              padding: '12px 18px',
              boxShadow: '0 6px 24px rgba(0,0,0,0.08)',
              fontFamily: 'inherit',
              fontSize: '1rem',
              fontWeight: 700,
              color: '#2E2218',
              lineHeight: 1.4,
              zIndex: 10,
              marginBottom: 20,
              textAlign: 'center',
            }}
          >
            {/* Tail pointing down toward the bear */}
            <span
              style={{
                position: 'absolute',
                bottom: -13,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 0,
                height: 0,
                borderLeft: '10px solid transparent',
                borderRight: '10px solid transparent',
                borderTop: '13px solid #FFCE99',
              }}
            />
            {/* Inner tail (white fill) */}
            <span
              style={{
                position: 'absolute',
                bottom: -9,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 0,
                height: 0,
                borderLeft: '8px solid transparent',
                borderRight: '8px solid transparent',
                borderTop: '10px solid #FFFFFF',
              }}
            />
            {speechText}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
