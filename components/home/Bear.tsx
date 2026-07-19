'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useInView, Variants } from 'framer-motion';
import { Sparkle, Star, Heart, CaretLeft, CaretRight } from '@phosphor-icons/react';

const KIDS_MESSAGES = [
  { text: "Hello there, superstar! Welcome to our magical learning platform! ✨", emoji: "🐻" },
  { text: "Are you ready to play, explore, and earn awesome badges? 🏅", emoji: "🎉" },
  { text: "Learning new things every day makes your brain super strong! 💪", emoji: "🧠" },
  { text: "Don't worry about mistakes—they help us grow and get smarter! 🌱", emoji: "💡" },
  { text: "Click on me or wave your mouse to start an exciting adventure! 🚀", emoji: "✨" },
  { text: "Let's discover amazing fun facts together! Ready, set, go! 🌟", emoji: "🎯" },
  { text: "You can do anything you put your mind to, little champ! High five! ✋", emoji: "🥰" }
];

export default function Bear() {
  const [state, setState] = useState("greeting");
  const [mousePos, setMousePos] = useState({ x: 250, y: 150 });
  const [msgIndex, setMsgIndex] = useState(0);
  const svgRef = useRef<HTMLDivElement>(null);
  const msgIndexRef = useRef(0);
  const pointerFrameRef = useRef<number | null>(null);
  const latestPointerRef = useRef({ x: 0, y: 0 });
  const isNearViewport = useInView(svgRef, { margin: '200px 0px' });

  const currentMessage = KIDS_MESSAGES[msgIndex];

  // Auto cycle messages every 6.5 seconds
  useEffect(() => {
    const messageLoop = setInterval(() => {
      msgIndexRef.current = (msgIndexRef.current + 1) % KIDS_MESSAGES.length;
      setMsgIndex(msgIndexRef.current);
    }, 6500);

    return () => clearInterval(messageLoop);
  }, []);

  // Window-wide mouse tracking so eyes follow cursor anywhere on screen
  useEffect(() => {
    if (!isNearViewport) return;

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
  }, [isNearViewport]);

  const getEyeOffset = (eyeCx: number, eyeCy: number) => {
    const dx = mousePos.x - eyeCx;
    const dy = mousePos.y - eyeCy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const maxOffset = 4.5;
    const factor = Math.min(maxOffset, dist * 0.022);
    return { dx: (dx / (dist || 1)) * factor, dy: (dy / (dist || 1)) * factor };
  };

  const leftEye = getEyeOffset(215, 150);
  const rightEye = getEyeOffset(285, 150);

  const handleHoverStart = () => {
    if (state !== "click") setState("hover");
  };
  
  const handleHoverEnd = () => {
    if (state !== "click") setState("greeting");
  };
  
  const handleClick = () => {
    setState("click");
    msgIndexRef.current = (msgIndexRef.current + 1) % KIDS_MESSAGES.length;
    setMsgIndex(msgIndexRef.current);
    setTimeout(() => {
      setState("greeting");
    }, 900);
  };

  const handlePrev = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    if (e) e.stopPropagation();
    setState("click");
    msgIndexRef.current = (msgIndexRef.current - 1 + KIDS_MESSAGES.length) % KIDS_MESSAGES.length;
    setMsgIndex(msgIndexRef.current);
    setTimeout(() => {
      setState("greeting");
    }, 900);
  }, []);

  const handleNext = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    if (e) e.stopPropagation();
    setState("click");
    msgIndexRef.current = (msgIndexRef.current + 1) % KIDS_MESSAGES.length;
    setMsgIndex(msgIndexRef.current);
    setTimeout(() => {
      setState("greeting");
    }, 900);
  }, []);


  // Framer Motion animation variants from ANI 8
  const containerVariants: Variants = {
    greeting: { y: [0, -4, 0], transition: { repeat: Infinity, duration: 2.8, ease: "easeInOut" } },
    hover: { y: [0, -6, 0], transition: { repeat: Infinity, duration: 2.8, ease: "easeInOut" } },
    click: { y: [0, -35, 0], transition: { duration: 0.8, ease: "easeOut" } }
  };

  const shadowVariants: Variants = {
    greeting: { scale: [1, 0.93, 1], opacity: [0.08, 0.05, 0.08], transition: { repeat: Infinity, duration: 2.8, ease: "easeInOut" } },
    hover: { scale: [1, 0.93, 1], opacity: [0.08, 0.05, 0.08], transition: { repeat: Infinity, duration: 2.8, ease: "easeInOut" } },
    click: { scale: [1, 0.6, 1], opacity: [0.08, 0.01, 0.08], transition: { duration: 0.8, ease: "easeOut" } }
  };

  const torsoVariants: Variants = {
    greeting: { scaleY: [1, 1.015, 1], scaleX: [1, 0.99, 1], transition: { repeat: Infinity, duration: 2.8, ease: "easeInOut" } },
    hover: { scaleY: [1, 1.02, 1], scaleX: [1, 0.985, 1], transition: { repeat: Infinity, duration: 2.8, ease: "easeInOut" } },
    click: { scaleY: [1, 0.85, 1.1, 1], scaleX: [1, 1.05, 0.95, 1], transition: { duration: 0.8, ease: "easeInOut" } }
  };

  const headVariants: Variants = {
    greeting: { rotate: [6, 10, 6, 8, 6], y: [-2, 0, -2, 1, -2], x: [4, 6, 4, 5, 4], transition: { repeat: Infinity, duration: 2.8, ease: "easeInOut" } },
    hover: { rotate: [7, 12, 7, 9, 7], y: [-3, -1, -3, 0, -3], x: [5, 7, 5, 6, 5], transition: { repeat: Infinity, duration: 2.8, ease: "easeInOut" } },
    click: { rotate: [0, -10, 10, 0], y: [0, 18, -12, 0], transition: { duration: 0.8, ease: "easeInOut" } }
  };

  const pompomVariants: Variants = {
    greeting: { y: [3, 6, 3], x: [5, 8, 5], transition: { repeat: Infinity, duration: 2.8, ease: "easeInOut" } },
    hover: { y: [4, 7, 4], x: [6, 9, 6], transition: { repeat: Infinity, duration: 2.8, ease: "easeInOut" } },
    click: { y: [0, -25, 0], transition: { duration: 0.6, ease: "easeOut" } }
  };

  const leftArmVariants: Variants = { 
    greeting: { rotate: [0, -25, -10, -25, -10, -25, 0], transition: { repeat: Infinity, duration: 2.8, ease: "easeInOut" } },
    hover: { rotate: [0, -28, -12, -28, -12, -28, 0], transition: { repeat: Infinity, duration: 2.8, ease: "easeInOut" } },
    click: { rotate: -45, transition: { type: "spring", stiffness: 200, damping: 15 } }
  };

  const rightArmVariants: Variants = { 
    greeting: { rotate: 0, x: 0 },
    hover: { rotate: 0, x: 0 },
    click: { rotate: -15, x: 5, transition: { duration: 0.4 } }
  };

  const mouthVariants: Variants = {
    greeting: { d: "M 230 188 Q 250 220 270 188 Z", fill: "#2E2218", stroke: "#2E2218", strokeWidth: 2, strokeLinecap: "round" },
    hover: { d: "M 230 188 Q 250 220 270 188 Z", fill: "#2E2218", stroke: "#2E2218", strokeWidth: 2, strokeLinecap: "round" }, 
    click: { d: "M 235 185 Q 250 180 265 185", fill: "transparent", stroke: "#2E2218", strokeWidth: 3, strokeLinecap: "round" } 
  };

  const eyebrowVariants: Variants = {
    greeting: { y: [-8, -11, -8], rotate: [10, 14, 10], transition: { repeat: Infinity, duration: 2.8, ease: "easeInOut" } },
    hover: { y: [-10, -13, -10], rotate: [12, 16, 12], transition: { repeat: Infinity, duration: 2.8, ease: "easeInOut" } },
    click: { y: 4, rotate: -20, transition: { duration: 0.2 } } 
  };

  const eyeVariants: Variants = {
    greeting: { scaleY: 1.25, scaleX: 1.15, transition: { type: "spring", stiffness: 300 } },
    hover: { scaleY: 1.3, scaleX: 1.2, transition: { type: "spring", stiffness: 300 } }, 
    click: { scaleY: 0.1, transition: { duration: 0.2 } } 
  };

  const catchlightVariants: Variants = {
    greeting: { opacity: 1, scale: 1.2 },
    hover: { opacity: 1, scale: 1.25 },
    click: { opacity: 0 } 
  };

  const cheekVariants: Variants = {
    greeting: { opacity: 0.65, transition: { duration: 0.3 } },
    hover: { opacity: 0.75, transition: { duration: 0.3 } },
    click: { opacity: 0 }
  };

  return (
    <section 
      id="edvay-avatar"
      style={{
        position: 'relative',
        padding: '4.5rem 1.5rem 5.5rem 1.5rem',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #FFF0DC 0%, #FFE2C2 48%, #FFD2A4 100%)',
        borderTop: '2px solid rgba(255, 130, 71, 0.35)',
        borderBottom: '2px solid rgba(255, 130, 71, 0.35)',
      }}
    >
      {/* Subtle tactile polka-dot grid overlay */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(209, 88, 34, 0.16) 1.5px, transparent 1.5px)',
          backgroundSize: '26px 26px',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Floating Background Icons: Larger random sizes, tilted, lowered ~90% visibility (0.09 opacity) */}
      <motion.div
        animate={isNearViewport ? { y: [0, -16, 0], rotate: [-28, -16, -28] } : false}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: 'absolute', top: '10%', left: '5%', color: '#FF8247', zIndex: 1, opacity: 0.09, transform: 'rotate(-28deg)', pointerEvents: 'none' }}
      >
        <Sparkle weight="fill" size={110} />
      </motion.div>

      <motion.div
        animate={isNearViewport ? { y: [0, 18, 0], rotate: [35, 48, 35] } : false}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{ position: 'absolute', bottom: '12%', left: '7%', color: '#58CC02', zIndex: 1, opacity: 0.09, transform: 'rotate(35deg)', pointerEvents: 'none' }}
      >
        <Star weight="fill" size={85} />
      </motion.div>

      <motion.div
        animate={isNearViewport ? { y: [0, -18, 0], rotate: [-45, -30, -45], scale: [1, 1.08, 1] } : false}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        style={{ position: 'absolute', top: '12%', right: '6%', color: '#1CB0F6', zIndex: 1, opacity: 0.09, transform: 'rotate(-45deg)', pointerEvents: 'none' }}
      >
        <Sparkle weight="fill" size={135} />
      </motion.div>

      <motion.div
        animate={isNearViewport ? { y: [0, 14, 0], rotate: [22, 35, 22] } : false}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        style={{ position: 'absolute', bottom: '14%', right: '8%', color: '#FF4B4B', zIndex: 1, opacity: 0.09, transform: 'rotate(22deg)', pointerEvents: 'none' }}
      >
        <Heart weight="fill" size={75} />
      </motion.div>

      <motion.div
        animate={isNearViewport ? { y: [0, -12, 0], rotate: [55, 68, 55] } : false}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        style={{ position: 'absolute', top: '6%', left: '46%', color: '#CE82FF', zIndex: 1, opacity: 0.08, transform: 'rotate(55deg)', pointerEvents: 'none' }}
      >
        <Star weight="fill" size={98} />
      </motion.div>

      <motion.div
        animate={isNearViewport ? { y: [0, 15, 0], rotate: [-18, -6, -18] } : false}
        transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        style={{ position: 'absolute', bottom: '6%', left: '42%', color: '#FF9600', zIndex: 1, opacity: 0.09, transform: 'rotate(-18deg)', pointerEvents: 'none' }}
      >
        <Sparkle weight="fill" size={64} />
      </motion.div>

      <div 
        className="bear-section-layout"
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '4rem',
          flexWrap: 'wrap',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* LEFT-CENTER: ANI 8 Continuous Greeting Bear */}
        <div 
          className="bear-character-container"
          style={{
            flex: '1 1 420px',
            maxWidth: '480px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          {/* Rich glowing pedestal underneath bear */}
          <div 
            style={{
              position: 'absolute',
              width: '360px',
              height: '360px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255, 112, 46, 0.35) 0%, rgba(255, 180, 100, 0) 70%)',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 0,
              pointerEvents: 'none',
            }}
          />

          <motion.div 
            ref={svgRef}
            style={{ 
              width: '100%', 
              maxWidth: '460px',
              height: '460px', 
              cursor: 'pointer', 
              originX: 0.5, 
              originY: 1,
              position: 'relative',
              zIndex: 1,
            }}
            initial="greeting"
            animate={isNearViewport ? state : false}
            onHoverStart={handleHoverStart}
            onHoverEnd={handleHoverEnd}
            onClick={handleClick}
            onTap={handleClick}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            <svg viewBox="0 -60 500 560" width="100%" height="100%" style={{ overflow: 'visible' }}>
              
              <motion.ellipse cx="250" cy="465" rx="145" ry="16" fill="#000000" variants={shadowVariants} />

              <motion.g id="bear" variants={containerVariants}>
                
                {/* LEGS & FEET PAWS */}
                <g id="legs">
                  {/* Right Foot */}
                  <path d="M 170 435 C 170 475, 230 480, 235 440 Z" fill="#E06A33" />
                  <ellipse cx="184" cy="466" rx="8" ry="12" fill="#E06A33" transform="rotate(15 184 466)" />
                  <ellipse cx="202" cy="470" rx="8" ry="12" fill="#E06A33" />
                  <ellipse cx="220" cy="465" rx="8" ry="12" fill="#E06A33" transform="rotate(-15 220 465)" />
                  {/* Child-friendly soft, rounded claws */}
                  <path d="M 183 475 L 181 484 M 201 479 L 200 488 M 219 474 L 221 482" stroke="#2E2218" strokeWidth="5" strokeLinecap="round" />
                  
                  {/* Left Foot */}
                  <path d="M 270 440 C 275 480, 335 485, 335 435 Z" fill="#FF8247" />
                  <ellipse cx="286" cy="465" rx="8" ry="12" fill="#FF8247" transform="rotate(15 286 465)" />
                  <ellipse cx="304" cy="470" rx="8" ry="12" fill="#FF8247" />
                  <ellipse cx="322" cy="466" rx="8" ry="12" fill="#FF8247" transform="rotate(-15 322 466)" />
                  {/* Child-friendly soft, rounded claws */}
                  <path d="M 285 474 L 283 483 M 303 479 L 302 488 M 321 475 L 323 483" stroke="#2E2218" strokeWidth="5" strokeLinecap="round" />
                </g>

                {/* MAIN BODY */}
                <motion.g id="torso" variants={torsoVariants} style={{ transformOrigin: "250px 460px" }}>
                  
                  <path d="M 250 120 C 320 120, 360 180, 370 280 C 380 400, 350 460, 250 460 C 150 460, 130 400, 155 280 C 165 180, 180 120, 250 120 Z" fill="#FF8247" />
                  <path d="M 360 280 C 370 395, 345 450, 250 450 C 310 440, 340 380, 330 280 C 320 180, 280 140, 250 125 C 315 125, 350 185, 360 280 Z" fill="#E06A33" opacity="0.4" />
                  <path d="M 250 125 C 315 125, 350 185, 360 280 C 370 395, 345 450, 250 450 C 155 450, 140 395, 165 280 C 175 185, 185 125, 250 125 Z" fill="none" stroke="#FFFFFF" strokeWidth="4" opacity="0.18" />
                  
                  <ellipse cx="250" cy="335" rx="100" ry="92" fill="#FFFBF0" />
                  
                  {/* Chin/Muzzle Shadow to separate face from belly smoothly */}
                  <ellipse cx="250" cy="205" rx="40" ry="15" fill="#E06A33" opacity="0.2" />
                  <path d="M 170 270 Q 250 310 330 270 Q 250 240 170 270 Z" fill="#E06A33" opacity="0.1" />
                  
                  <motion.g id="head" variants={headVariants} style={{ transformOrigin: "250px 180px" }}>
                    <circle cx="190" cy="130" r="18" fill="#FF8247" />
                    <circle cx="190" cy="132" r="10" fill="#E06A33" opacity="0.4" />
                    <circle cx="310" cy="130" r="18" fill="#FF8247" />
                    <circle cx="310" cy="132" r="10" fill="#E06A33" opacity="0.4" />

                    <g id="hat">
                      <path d="M 215 102 Q 250 108 285 102" stroke="#3A754B" strokeWidth="18" strokeLinecap="round" fill="none" />
                      <path d="M 218 102 C 218 55, 282 55, 282 102 Z" fill="#539C68" />
                      <path d="M 212 102 Q 250 118 288 102" stroke="#539C68" strokeWidth="16" strokeLinecap="round" fill="none" />
                      <path d="M 235 105 L 235 65 M 245 108 L 245 60 M 255 108 L 255 60 M 265 105 L 265 65" stroke="#3A754B" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
                      {/* Tiny stitch details on the beanie base */}
                      <path d="M 225 102 L 225 105 M 240 106 L 240 109 M 260 106 L 260 109 M 275 102 L 275 105" stroke="#3A754B" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
                      
                      <motion.circle cx="250" cy="52" r="12" fill="#539C68" variants={pompomVariants} />
                    </g>

                    <ellipse cx="250" cy="180" rx="48" ry="36" fill="#FFFBF0" />
                    
                    <ellipse cx="250" cy="162" rx="26" ry="14" fill="#2E2218" />
                    <ellipse cx="242" cy="158" rx="8" ry="4" fill="#FFFBF0" fillOpacity="0.4" transform="rotate(-15 242 158)" />
                    
                    <motion.ellipse cx="195" cy="185" rx="12" ry="8" fill="#FF6B6B" variants={cheekVariants} />
                    <motion.ellipse cx="305" cy="185" rx="12" ry="8" fill="#FF6B6B" variants={cheekVariants} />

                    {/* Left eye - Full anatomy with cursor tracking and parallax */}
                    <motion.g variants={eyeVariants} style={{ transformOrigin: "215px 150px" }}>
                      {/* Eye white (sclera) */}
                      <ellipse cx="215" cy="150" rx="10" ry="12" fill="#FFFFFF" opacity="0.9" />
                      {/* Iris */}
                      <motion.ellipse
                        cx={215 + leftEye.dx * 0.7} cy={150 + leftEye.dy * 0.7}
                        rx="7" ry="9" fill="#3D2B1F"
                      />
                      {/* Pupil */}
                      <motion.circle
                        cx={215 + leftEye.dx} cy={150 + leftEye.dy}
                        r="4" fill="#1A0E06"
                      />
                      {/* Catchlight */}
                      <motion.circle cx={213 + leftEye.dx} cy={148 + leftEye.dy} r="2" fill="#FFFFFF" variants={catchlightVariants} />
                      <motion.circle cx={217 + leftEye.dx} cy={152 + leftEye.dy} r="1" fill="#FFFFFF" variants={catchlightVariants} opacity="0.5" />
                      {/* Upper eyelid shadow */}
                      <path d="M 205 144 Q 215 140 225 144" stroke="#2E2218" strokeWidth="2" fill="none" opacity="0.25" />
                    </motion.g>

                    {/* Right eye - Full anatomy with cursor tracking and parallax */}
                    <motion.g variants={eyeVariants} style={{ transformOrigin: "285px 150px" }}>
                      <ellipse cx="285" cy="150" rx="10" ry="12" fill="#FFFFFF" opacity="0.9" />
                      <motion.ellipse
                        cx={285 + rightEye.dx * 0.7} cy={150 + rightEye.dy * 0.7}
                        rx="7" ry="9" fill="#3D2B1F"
                      />
                      <motion.circle
                        cx={285 + rightEye.dx} cy={150 + rightEye.dy}
                        r="4" fill="#1A0E06"
                      />
                      <motion.circle cx={283 + rightEye.dx} cy={148 + rightEye.dy} r="2" fill="#FFFFFF" variants={catchlightVariants} />
                      <motion.circle cx={287 + rightEye.dx} cy={152 + rightEye.dy} r="1" fill="#FFFFFF" variants={catchlightVariants} opacity="0.5" />
                      <path d="M 275 144 Q 285 140 295 144" stroke="#2E2218" strokeWidth="2" fill="none" opacity="0.25" />
                    </motion.g>
                    
                    <motion.path d="M 205 132 Q 215 125 225 132" stroke="#2E2218" strokeWidth="3.5" strokeLinecap="round" fill="none" variants={eyebrowVariants} style={{ transformOrigin: "215px 132px" }} />
                    <motion.path d="M 275 132 Q 285 125 295 132" stroke="#2E2218" strokeWidth="3.5" strokeLinecap="round" fill="none" variants={eyebrowVariants} style={{ transformOrigin: "285px 132px" }} />

                    <motion.path variants={mouthVariants} />
                  </motion.g>

                  {/* RIGHT ARM (Resting Paw) */}
                  <motion.g id="right-arm" variants={rightArmVariants} style={{ transformOrigin: "170px 240px" }}>
                    <path d="M 170 230 C 100 270, 80 350, 110 420 C 130 450, 160 430, 150 380 C 140 330, 160 270, 190 240 Z" fill="#E06A33" />
                    <path d="M 175 235 C 105 275, 85 355, 115 425 C 135 455, 165 440, 155 395 C 145 345, 165 280, 200 250 Z" fill="#FF8247" />
                    {/* Child-friendly soft, rounded claws */}
                    <path d="M 106 415 L 102 422 M 116 422 L 112 430 M 126 418 L 123 426" stroke="#2E2218" strokeWidth="5" strokeLinecap="round" />
                  </motion.g>

                </motion.g>

                {/* LEFT ARM (Waving Paw) */}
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
                  
                  {/* Child-friendly soft, rounded claws */}
                  <path d="M 425 233 L 431 229 M 415 220 L 421 214 M 399 214 L 405 207" stroke="#2E2218" strokeWidth="5" strokeLinecap="round" />
                </motion.g>

              </motion.g>
            </svg>
          </motion.div>

        </div>

        {/* RIGHT SIDE: Text or Message Pop-up */}
        <div 
          className="bear-message-popup"
          onClick={handleClick}
          style={{
            flex: '1 1 450px',
            maxWidth: '540px',
            position: 'relative',
            cursor: 'pointer',
            background: 'linear-gradient(145deg, #FFFFFF 0%, #FFFDFB 100%)',
            borderRadius: '32px',
            padding: '2.5rem 3rem',
            boxShadow: '0 28px 65px rgba(58, 35, 18, 0.16), 0 10px 25px rgba(255, 130, 71, 0.15), inset 0 2px 0 rgba(255, 255, 255, 1)',
            border: '4px solid #FFCE99',
            minHeight: '230px',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Left-pointing speech bubble tail towards the bear (STATIC) */}
          <div 
            className="bear-speech-tail-outer"
            style={{
              position: 'absolute',
              left: '-12px',
              top: '48%',
              transform: 'translateY(-50%)',
              width: 0,
              height: 0,
              borderTop: '10px solid transparent',
              borderBottom: '10px solid transparent',
              borderRight: '12px solid #FFCE99',
            }}
          />
          <div 
            className="bear-speech-tail-inner"
            style={{
              position: 'absolute',
              left: '-9px',
              top: '48%',
              transform: 'translateY(-50%)',
              width: 0,
              height: 0,
              borderTop: '8px solid transparent',
              borderBottom: '8px solid transparent',
              borderRight: '10px solid #FFFFFF',
              zIndex: 2,
            }}
          />

          {/* Top Navigation Control Bar with Back/Next Icons & Indicator Slider (STATIC) */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.85rem', marginBottom: '1.4rem' }}>
            <motion.button
              onClick={handlePrev}
              whileHover={{ scale: 1.15, backgroundColor: '#FF8247', color: '#FFFFFF', borderColor: '#FF8247' }}
              whileTap={{ scale: 0.9 }}
              aria-label="Previous message"
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                border: '2px solid #FFE4CC',
                background: '#FFF9F2',
                color: '#D15822',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background-color 0.2s, color 0.2s, border-color 0.2s',
                padding: 0,
                boxShadow: '0 2px 6px rgba(255, 130, 71, 0.12)'
              }}
            >
              <CaretLeft weight="bold" size={18} />
            </motion.button>

            {/* Indicator Slider Dots */}
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              {KIDS_MESSAGES.map((_, idx) => (
                <span 
                  key={idx}
                  style={{
                    width: idx === msgIndex ? '26px' : '7px',
                    height: '7px',
                    borderRadius: '10px',
                    backgroundColor: idx === msgIndex ? '#FF8247' : '#FFE4CC',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                />
              ))}
            </div>

            <motion.button
              onClick={handleNext}
              whileHover={{ scale: 1.15, backgroundColor: '#FF8247', color: '#FFFFFF', borderColor: '#FF8247' }}
              whileTap={{ scale: 0.9 }}
              aria-label="Next message"
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                border: '2px solid #FFE4CC',
                background: '#FFF9F2',
                color: '#D15822',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background-color 0.2s, color 0.2s, border-color 0.2s',
                padding: 0,
                boxShadow: '0 2px 6px rgba(255, 130, 71, 0.12)'
              }}
            >
              <CaretRight weight="bold" size={18} />
            </motion.button>
          </div>

          {/* Main Message Content (ONLY THIS TRANSITIONS) */}
          <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={msgIndex}
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1.5rem', 
                  width: '100%',
                }}
              >
                <div
                  className="bear-msg-emoji"
                  style={{
                    fontSize: '3.3rem',
                    lineHeight: 1,
                    flexShrink: 0,
                    background: '#FFF8F0',
                    padding: '0.75rem',
                    borderRadius: '24px',
                    boxShadow: '0 6px 16px rgba(255, 130, 71, 0.18)',
                    border: '2px solid #FFE2C2'
                  }}
                >
                  {currentMessage.emoji}
                </div>

                <p className="bear-msg-text" style={{
                  fontSize: '1.45rem',
                  fontWeight: 800,
                  lineHeight: 1.55,
                  color: '#2E2218',
                  fontFamily: "var(--font-nunito), 'Nunito', 'Inter', sans-serif",
                  margin: 0,
                }}>
                  {currentMessage.text}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
