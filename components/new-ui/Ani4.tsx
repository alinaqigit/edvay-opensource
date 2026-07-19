"use client";
import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView, Variants } from 'framer-motion';

interface Ani4Props {
  externalState?: string;
}

export default function Ani4({ externalState }: Ani4Props) {
  const [internalState, setInternalState] = useState("idle");
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: "-50px" });

  // Use external state if provided, otherwise use internal
  const state = externalState || internalState;

  useEffect(() => {
    if (externalState) return; // Skip internal management when externally controlled

    let intervalId: NodeJS.Timeout;
    
    if (isInView) {
      setInternalState(prev => (prev === "click" ? prev : "hover"));
      
      intervalId = setInterval(() => {
        setInternalState(prev => {
          if (prev === "click") return prev;
          return prev === "hover" ? "idle" : "hover";
        });
      }, 2000);
    } else {
      setInternalState(prev => (prev === "click" ? prev : "idle"));
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isInView, externalState]);

  const handleClick = () => {
    if (externalState) return; // No click handling when externally controlled
    setInternalState("click");
    setTimeout(() => {
      setInternalState(isInView ? "hover" : "idle");
    }, 1800);
  };

  const containerVariants: Variants = {
    idle: { y: 0 },
    hover: { y: -2, transition: { type: "spring", stiffness: 120, damping: 20 } },
    click: { y: [0, -15, 0], transition: { duration: 0.6, ease: "easeOut" } }
  };

  const shadowVariants: Variants = {
    idle: { scale: 1, opacity: 0.08 },
    hover: { scale: 0.9, opacity: 0.06, transition: { type: "spring", stiffness: 120, damping: 20 } },
    click: { scale: [1, 0.8, 1], opacity: [0.08, 0.04, 0.08], transition: { duration: 0.6, ease: "easeOut" } }
  };

  const torsoVariants: Variants = {
    idle: { scaleY: [1, 1.01, 1], scaleX: [1, 0.995, 1], transition: { repeat: Infinity, duration: 3, ease: "easeInOut" } },
    hover: { scaleY: 1, scaleX: 1, transition: { type: "spring", stiffness: 150, damping: 15 } },
    click: { scaleY: [1, 0.95, 1.05, 1], scaleX: [1, 1.02, 0.98, 1], transition: { duration: 0.6, ease: "easeInOut" } }
  };

  const headVariants: Variants = {
    idle: { rotate: [2, 3, 2], y: [18, 20, 18], transition: { repeat: Infinity, duration: 3, ease: "easeInOut" } },
    hover: { rotate: 0, y: -4, x: 0, transition: { type: "spring", stiffness: 150, damping: 15 } }, 
    click: { rotate: [0, -5, 5, 0], y: [0, -10, 0], transition: { duration: 0.6, ease: "easeInOut" } }
  };

  const pompomVariants: Variants = {
    idle: { y: [0, 1, 0], transition: { repeat: Infinity, duration: 3, ease: "easeInOut" } },
    hover: { y: 2, x: 3, transition: { type: "spring", stiffness: 250, damping: 8 } },
    click: { y: [0, -15, 0], transition: { duration: 0.5, ease: "easeOut" } }
  };

  const rightArmVariants: Variants = { 
    idle: { rotate: [0, -1, 0], transition: { repeat: Infinity, duration: 3, ease: "easeInOut" } },
    hover: { rotate: -2, transition: { type: "spring" } },
    click: { rotate: 90, transition: { type: "spring", stiffness: 120, damping: 12 } } 
  };

  const leftArmVariants: Variants = { 
    idle: { rotate: [0, 1, 0], transition: { repeat: Infinity, duration: 3, ease: "easeInOut" } },
    hover: { rotate: 2, transition: { type: "spring" } },
    click: { rotate: -15, transition: { duration: 0.4 } }
  };

  const bookVariants: Variants = {
    idle: { y: [0, 2, 0], scaleY: [1, 1.01, 1], transition: { repeat: Infinity, duration: 3, ease: "easeInOut" } },
    hover: { y: 5, rotate: -2, transition: { type: "spring" } },
    click: { y: 15, rotate: 8, transition: { type: "spring" } }
  };

  const pupilVariants: Variants = {
    idle: { x: [0, -3, 3, 0], y: 6, transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" } },
    hover: { x: 0, y: 0, transition: { type: "spring" } }, 
    click: { x: 0, y: -2, transition: { duration: 0.2 } }
  };

  const glassesVariants: Variants = {
    idle: { y: 5, rotate: 0 },
    hover: { y: -2, rotate: 0 },
    click: { y: -5, rotate: -2 }
  };

  const mouthVariants: Variants = {
    idle: { d: "M 235 185 Q 250 200 265 185 Z", fill: "#2E2218", stroke: "#2E2218", strokeWidth: 2, strokeLinecap: "round" },
    hover: { d: "M 230 185 Q 250 215 270 185 Z", fill: "#2E2218", stroke: "#2E2218", strokeWidth: 2, strokeLinecap: "round" }, 
    click: { d: "M 238 185 Q 250 205 262 185 Z", fill: "#2E2218", stroke: "#2E2218", strokeWidth: 2, strokeLinecap: "round" } 
  };

  const eyebrowVariants: Variants = {
    idle: { y: 6, rotate: 0 },
    hover: { y: -8, rotate: 10, transition: { type: "spring", stiffness: 200, damping: 15 } },
    click: { y: -12, rotate: 15, transition: { duration: 0.2 } } 
  };

  const eyeVariants: Variants = {
    idle: { scaleY: 1 },
    hover: { scaleY: 1.1, scaleX: 1.1, transition: { type: "spring", stiffness: 300 } }, 
    click: { scaleY: 1.2, scaleX: 1.2, transition: { duration: 0.2 } } 
  };

  const catchlightVariants: Variants = {
    idle: { opacity: 0.8 },
    hover: { opacity: 1, scale: 1.2 },
    click: { opacity: 1, scale: 1.3 } 
  };

  const cheekVariants: Variants = {
    idle: { opacity: 0.7 },
    hover: { opacity: 0.9, transition: { duration: 0.3 } },
    click: { opacity: 0.9 }
  };

  const bulbVariants: Variants = {
    idle: { opacity: 0, y: 10, scale: 0.5 },
    hover: { opacity: 0, y: 10, scale: 0.5 },
    click: { opacity: [0, 1, 1, 0], y: [10, -30, -30, -50], scale: [0.5, 1.2, 1, 0.5], transition: { duration: 1.8, times: [0, 0.15, 0.8, 1] } }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', width: '100%' }}>
      <motion.div 
        ref={containerRef}
        style={{ width: '100%', height: '100%', cursor: 'pointer', originX: 0.5, originY: 1 }}
        initial="idle"
        animate={state}
        onClick={handleClick}
      >
        <svg viewBox="0 0 500 500" width="100%" height="100%" style={{ overflow: 'visible' }}>
          
          <motion.ellipse cx="250" cy="465" rx="145" ry="16" fill="#000000" variants={shadowVariants} />

          <motion.g id="bear" variants={containerVariants}>
            
            <g id="legs">
              <path d="M 170 435 C 170 475, 230 480, 235 440 Z" fill="#E06A33" />
              <ellipse cx="184" cy="466" rx="8" ry="12" fill="#E06A33" transform="rotate(15 184 466)" />
              <ellipse cx="202" cy="470" rx="8" ry="12" fill="#E06A33" />
              <ellipse cx="220" cy="465" rx="8" ry="12" fill="#E06A33" transform="rotate(-15 220 465)" />
              <path d="M 183 475 L 181 484 M 201 479 L 200 488 M 219 474 L 221 482" stroke="#2E2218" strokeWidth="5" strokeLinecap="round" />
              
              <path d="M 270 440 C 275 480, 335 485, 335 435 Z" fill="#FF8247" />
              <ellipse cx="286" cy="465" rx="8" ry="12" fill="#FF8247" transform="rotate(15 286 465)" />
              <ellipse cx="304" cy="470" rx="8" ry="12" fill="#FF8247" />
              <ellipse cx="322" cy="466" rx="8" ry="12" fill="#FF8247" transform="rotate(-15 322 466)" />
              <path d="M 285 474 L 283 483 M 303 479 L 302 488 M 321 475 L 323 483" stroke="#2E2218" strokeWidth="5" strokeLinecap="round" />
            </g>

            <motion.g id="torso" variants={torsoVariants} style={{ transformOrigin: "250px 460px" }}>
              
              <path d="M 250 120 C 320 120, 360 180, 370 280 C 380 400, 350 460, 250 460 C 150 460, 130 400, 155 280 C 165 180, 180 120, 250 120 Z" fill="#FF8247" />
              <path d="M 360 280 C 370 395, 345 450, 250 450 C 310 440, 340 380, 330 280 C 320 180, 280 140, 250 125 C 315 125, 350 185, 360 280 Z" fill="#E06A33" opacity="0.4" />
              <path d="M 250 125 C 315 125, 350 185, 360 280 C 370 395, 345 450, 250 450 C 155 450, 140 395, 165 280 C 175 185, 185 125, 250 125 Z" fill="none" stroke="#FFFFFF" strokeWidth="4" opacity="0.18" />
              
              <ellipse cx="250" cy="335" rx="100" ry="92" fill="#FFFBF0" />
              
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
                  <path d="M 225 102 L 225 105 M 240 106 L 240 109 M 260 106 L 260 109 M 275 102 L 275 105" stroke="#3A754B" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
                  <motion.circle cx="250" cy="52" r="12" fill="#539C68" variants={pompomVariants} />
                </g>

                <ellipse cx="250" cy="180" rx="48" ry="36" fill="#FFFBF0" />
                
                <ellipse cx="250" cy="162" rx="26" ry="14" fill="#2E2218" />
                <ellipse cx="242" cy="158" rx="8" ry="4" fill="#FFFBF0" fillOpacity="0.4" transform="rotate(-15 242 158)" />
                
                <motion.ellipse cx="195" cy="185" rx="12" ry="8" fill="#FF6B6B" variants={cheekVariants} />
                <motion.ellipse cx="305" cy="185" rx="12" ry="8" fill="#FF6B6B" variants={cheekVariants} />

                <motion.g variants={eyeVariants} style={{ transformOrigin: "215px 150px" }}>
                  <motion.g variants={pupilVariants}>
                    <ellipse cx="215" cy="150" rx="5" ry="7" fill="#2E2218" />
                    <motion.circle cx="213" cy="148" r="1.5" fill="#FFFFFF" variants={catchlightVariants} />
                  </motion.g>
                </motion.g>

                <motion.g variants={eyeVariants} style={{ transformOrigin: "285px 150px" }}>
                  <motion.g variants={pupilVariants}>
                    <ellipse cx="285" cy="150" rx="5" ry="7" fill="#2E2218" />
                    <motion.circle cx="283" cy="148" r="1.5" fill="#FFFFFF" variants={catchlightVariants} />
                  </motion.g>
                </motion.g>
                
                <motion.path d="M 205 132 Q 215 125 225 132" stroke="#2E2218" strokeWidth="3.5" strokeLinecap="round" fill="none" variants={eyebrowVariants} style={{ transformOrigin: "215px 132px" }} />
                <motion.path d="M 275 132 Q 285 125 295 132" stroke="#2E2218" strokeWidth="3.5" strokeLinecap="round" fill="none" variants={eyebrowVariants} style={{ transformOrigin: "285px 132px" }} />

                <motion.g variants={glassesVariants}>
                  <circle cx="215" cy="150" r="16" fill="rgba(255,255,255,0.15)" stroke="#1A1A1A" strokeWidth="3.5" />
                  <circle cx="285" cy="150" r="16" fill="rgba(255,255,255,0.15)" stroke="#1A1A1A" strokeWidth="3.5" />
                  <path d="M 231 150 Q 250 145 269 150" fill="none" stroke="#1A1A1A" strokeWidth="3.5" />
                  <path d="M 199 150 L 175 145 M 301 150 L 325 145" fill="none" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round" />
                </motion.g>

                <motion.path variants={mouthVariants} />
              </motion.g>
            </motion.g>

            <motion.g id="right-arm-behind" variants={rightArmVariants} style={{ transformOrigin: "170px 315px" }}>
              <path d="M 165 310 C 130 350, 90 350, 125 285 C 135 265, 155 285, 145 305 C 135 325, 155 320, 165 310 Z" fill="#E06A33" />
              <path d="M 170 315 C 135 355, 95 355, 130 290 C 140 270, 160 290, 150 310 C 140 330, 160 325, 170 315 Z" fill="#FF8247" />
            </motion.g>

            <motion.g id="left-arm-behind" variants={leftArmVariants} style={{ transformOrigin: "330px 315px" }}>
              <path d="M 330 315 C 365 355, 405 355, 370 290 C 360 270, 340 290, 350 310 C 360 330, 340 325, 330 315 Z" fill="#E06A33" />
              <path d="M 325 310 C 360 350, 400 350, 365 285 C 355 265, 335 285, 345 305 C 355 325, 335 320, 325 310 Z" fill="#FF8247" />
            </motion.g>

            <motion.g id="book" variants={bookVariants} style={{ transformOrigin: "250px 320px" }}>
              {/* Back covers */}
              <path d="M 235 260 L 130 230 L 150 340 L 235 380 Z" fill="#A47C59" stroke="#3A2A1A" strokeWidth="4" strokeLinejoin="round" />
              <path d="M 265 260 L 370 230 L 350 340 L 265 380 Z" fill="#A47C59" stroke="#3A2A1A" strokeWidth="4" strokeLinejoin="round" />
              
              {/* Page stack thicknesses (fills the distance between top page and cover) */}
              <path d="M 130 230 L 135 245 Q 185 240 250 275 L 250 260 Q 180 225 130 230 Z" fill="#FFFFFF" stroke="#3A2A1A" strokeWidth="3" strokeLinejoin="round" />
              <path d="M 370 230 L 365 245 Q 315 240 250 275 L 250 260 Q 320 225 370 230 Z" fill="#FFFFFF" stroke="#3A2A1A" strokeWidth="3" strokeLinejoin="round" />

              {/* Left pages */}
              <path d="M 130 230 L 135 210 Q 190 220 250 255 L 250 260 Q 180 225 130 230 Z" fill="#FFFFFF" stroke="#3A2A1A" strokeWidth="3" strokeLinejoin="round" />
              
              {/* Right pages */}
              <path d="M 370 230 L 365 210 Q 310 220 250 255 L 250 260 Q 320 225 370 230 Z" fill="#FFFFFF" stroke="#3A2A1A" strokeWidth="3" strokeLinejoin="round" />
              
              {/* Spine */}
              <path d="M 235 260 L 235 380 Q 250 385 265 380 L 265 260 Q 250 255 235 260 Z" fill="#8B6343" stroke="#3A2A1A" strokeWidth="4" strokeLinejoin="round" />
              <path d="M 235 285 Q 250 290 265 285" fill="none" stroke="#3A2A1A" strokeWidth="4" />
              <path d="M 235 355 Q 250 360 265 355" fill="none" stroke="#3A2A1A" strokeWidth="4" />
              <path d="M 235 320 Q 250 325 265 320" fill="none" stroke="#3A2A1A" strokeWidth="2" opacity="0.5" />
              <line x1="243" y1="262" x2="243" y2="382" stroke="#3A2A1A" strokeWidth="2" opacity="0.3" />
              <line x1="257" y1="262" x2="257" y2="382" stroke="#3A2A1A" strokeWidth="2" opacity="0.3" />

              {/* Bookmark Ribbon */}
              <path d="M 250 260 Q 280 245 305 270 T 295 300" fill="none" stroke="#3A2A1A" strokeWidth="10" strokeLinecap="round" />
              <path d="M 250 260 Q 280 245 305 270 T 295 300" fill="none" stroke="#FF5C5C" strokeWidth="7" strokeLinecap="round" />
            </motion.g>

            <motion.g id="right-paw-front" variants={rightArmVariants} style={{ transformOrigin: "170px 315px" }}>
              <path d="M 125 285 C 120 275, 140 270, 145 285 C 150 300, 130 295, 125 285 Z" fill="#FF8247" stroke="#E06A33" strokeWidth="2.5" />
              <path d="M 130 290 C 125 295, 125 305, 130 310" stroke="#E06A33" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </motion.g>

            <motion.g id="left-paw-front" variants={leftArmVariants} style={{ transformOrigin: "330px 315px" }}>
              <path d="M 375 285 C 380 275, 360 270, 355 285 C 350 300, 370 295, 375 285 Z" fill="#FF8247" stroke="#E06A33" strokeWidth="2.5" />
              <path d="M 370 290 C 375 295, 375 305, 370 310" stroke="#E06A33" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </motion.g>

            <motion.g id="lightbulb" variants={bulbVariants} style={{ transformOrigin: "250px 80px" }}>
              <circle cx="250" cy="30" r="15" fill="#FFD700" />
              <path d="M 242 40 L 258 40 L 255 50 L 245 50 Z" fill="#CCCCCC" />
              <path d="M 245 50 L 255 50 L 253 55 L 247 55 Z" fill="#333333" />
              <path d="M 250 5 L 250 -5 M 225 30 L 215 30 M 275 30 L 285 30 M 232 12 L 225 5 M 268 12 L 275 5" stroke="#FFD700" strokeWidth="3" strokeLinecap="round" />
            </motion.g>

          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}
