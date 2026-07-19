'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, animate, useMotionValue } from 'framer-motion';

const COLORS = {
  brandGreen: '#63bc1b',
  brandGreenGlow: '#8ce63d',
  trailFire: '#f97316',
  trailSpark: '#facc15',
  trailSmoke: '#cbd5e1'
};

const PARTICLE_COLORS = [
  COLORS.trailFire,
  COLORS.trailSpark,
  COLORS.brandGreenGlow,
  COLORS.trailSmoke,
];

interface PreloaderProps {
  onComplete?: () => void;
}

interface Particle {
  id: string;
  x: number;
  y: number;
  size: number;
  color: string;
  vx: number;
  vy: number;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const particlesLayerRef = useRef<SVGGElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const particleNodesRef = useRef<Map<string, SVGCircleElement>>(new Map());
  const [state, setState] = useState<'idle' | 'launch' | 'orbit' | 'landing'>('idle');
  const [dismissed, setDismissed] = useState(false);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rRotate = useMotionValue(-14);
  const rScaleX = useMotionValue(1);
  const rScaleY = useMotionValue(1);

  const speed = 1.4;
  const flameIntensity = 1.0;

  useEffect(() => {
    const markAsSeen = () => {
      try {
        sessionStorage.setItem('edvay-preloader-seen', 'true');
      } catch {
        // Storage can be unavailable in hardened browser contexts.
      }
      document.body.classList.remove('preloader-pending');
      document.body.classList.add('preloader-seen');
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      markAsSeen();
      document.body.classList.add('preloader-skipped');
      setDismissed(true);
      onComplete?.();
      return;
    }

    let active = true;

    const runAnimation = async () => {
      // initial wait so user sees the logo
      await new Promise(resolve => setTimeout(resolve, 100));
      if (!active) return;

      setState('launch');
      // Pre-launch anticipation buoyant squash
      await Promise.all([
        animate(rScaleY, 0.82, { duration: 0.14, ease: 'easeOut' }),
        animate(rScaleX, 1.18, { duration: 0.14, ease: 'easeOut' }),
        animate(ry, 8, { duration: 0.14, ease: 'easeOut' })
      ]);

      if (!active) return;
      setState('orbit');

      const flightTimes = [
        0, 0.05, 0.11, 0.17, 0.23, 0.29, 0.35, 0.41, 0.47, 0.53,
        0.59, 0.65, 0.71, 0.77, 0.83, 0.89, 0.94, 0.98, 1.0
      ];
      const flightEasings = [
        'easeIn', 'linear', 'linear', 'linear', 'linear', 'linear', 'linear', 'linear', 'linear',
        'linear', 'linear', 'linear', 'linear', 'linear', 'linear', 'linear', 'linear', 'easeOut'
      ];

      const rxPoints = [0, 2, 8, 12, 8, -5, -45, -100, -160, -215, -255, -268, -258, -220, -165, -100, -40, -10, 0];
      const ryPoints = [8, -15, -45, -80, -115, -140, -155, -158, -152, -136, -105, -60, -15, 25, 52, 62, 45, 18, 0];
      const rRotPoints = [-14, -8, -18, -32, -50, -70, -92, -112, -132, -154, -176, -198, -222, -248, -274, -300, -332, -356, -374];
      const rScaleYPoints = [1.18, 1.08, 1.02, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.06, 1];
      const rScaleXPoints = [1, 0.96, 0.99, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0.95, 1];

      await Promise.all([
        animate(rx, rxPoints, { duration: speed, times: flightTimes, ease: flightEasings as any }),
        animate(ry, ryPoints, { duration: speed, times: flightTimes, ease: flightEasings as any }),
        animate(rRotate, rRotPoints, { duration: speed, times: flightTimes, ease: flightEasings as any }),
        animate(rScaleY, rScaleYPoints, { duration: speed, times: flightTimes, ease: flightEasings as any }),
        animate(rScaleX, rScaleXPoints, { duration: speed, times: flightTimes, ease: flightEasings as any })
      ]);

      if (!active) return;
      setState('landing');
      rRotate.set(-14);

      await Promise.all([
        animate(rScaleY, [1, 0.84, 1.1, 0.96, 1], { duration: 0.2, ease: 'easeOut' }),
        animate(rScaleX, [1, 1.16, 0.9, 1.04, 1], { duration: 0.2, ease: 'easeOut' }),
        animate(ry, [0, 0, 0, 0, 0], { duration: 0.2, ease: 'easeOut' })
      ]);

      if (!active) return;
      setState('idle');

      // tiny wait to let them see it landed
      await new Promise(resolve => setTimeout(resolve, 50));
      if (!active) return;

      const element = ref.current;
      if (!element) return;

      const exitAnimation = element.animate(
        [
          { opacity: 1, transform: 'scale(1)' },
          { opacity: 0, transform: 'scale(0.95)' },
        ],
        {
          duration: 300,
          easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
          fill: 'forwards',
        }
      );

      await exitAnimation.finished.catch(() => {});
      if (!active) return;
      element.style.display = 'none';
      markAsSeen();
      setDismissed(true);
      onComplete?.();
    };

    runAnimation();

    return () => { active = false; };
  }, [onComplete, rx, ry, rRotate, rScaleX, rScaleY]);

  // Particle trail: imperative SVG updates (no React re-renders per frame)
  useEffect(() => {
    if (state !== 'orbit') {
      particlesRef.current = [];
      particleNodesRef.current.forEach((node) => node.remove());
      particleNodesRef.current.clear();
      return;
    }

    const layer = particlesLayerRef.current;
    if (!layer) return;

    let animId: number | null = null;
    let active = true;
    let lastEmit = 0;

    const syncNodes = () => {
      const live = new Set<string>();
      for (const particle of particlesRef.current) {
        live.add(particle.id);
        let node = particleNodesRef.current.get(particle.id);
        if (!node) {
          node = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          node.setAttribute('fill', particle.color);
          node.setAttribute('opacity', '0.8');
          layer.appendChild(node);
          particleNodesRef.current.set(particle.id, node);
        }
        node.setAttribute('cx', String(particle.x));
        node.setAttribute('cy', String(particle.y));
        node.setAttribute('r', String(particle.size));
      }

      for (const [id, node] of particleNodesRef.current) {
        if (!live.has(id)) {
          node.remove();
          particleNodesRef.current.delete(id);
        }
      }
    };

    const tick = (now: number) => {
      if (!active) return;

      if (now - lastEmit >= 25) {
        lastEmit = now;
        const currentX = rx.get();
        const currentY = ry.get();
        const angle = rRotate.get() * (Math.PI / 180);
        const nozzleOffsetX = -Math.sin(angle) * 38;
        const nozzleOffsetY = Math.cos(angle) * 38;
        const pX = 360 + currentX + nozzleOffsetX;
        const pY = 100 + currentY + nozzleOffsetY;

        particlesRef.current.push(
          {
            id: `${now}-a`,
            x: pX + (Math.random() * 6 - 3),
            y: pY + (Math.random() * 6 - 3),
            size: Math.random() * 8 + 4,
            color: PARTICLE_COLORS[Math.floor(Math.random() * 4)],
            vx: Math.sin(angle) * (Math.random() * 2.5 + 1) + (Math.random() - 0.5),
            vy: -Math.cos(angle) * (Math.random() * 2.5 + 1) + (Math.random() - 0.5),
          },
          {
            id: `${now}-b`,
            x: pX + (Math.random() * 6 - 3),
            y: pY + (Math.random() * 6 - 3),
            size: Math.random() * 8 + 4,
            color: PARTICLE_COLORS[Math.floor(Math.random() * 4)],
            vx: Math.sin(angle) * (Math.random() * 2.5 + 1) + (Math.random() - 0.5),
            vy: -Math.cos(angle) * (Math.random() * 2.5 + 1) + (Math.random() - 0.5),
          }
        );

        if (particlesRef.current.length > 47) {
          particlesRef.current = particlesRef.current.slice(-45);
        }
      }

      particlesRef.current = particlesRef.current
        .map((p) => ({
          ...p,
          x: p.x + (p.vx || 0),
          y: p.y + (p.vy || 0),
          size: Math.max(0, p.size - 0.22),
        }))
        .filter((p) => p.size > 0.4);

      syncNodes();
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      active = false;
      if (animId !== null) cancelAnimationFrame(animId);
      particlesRef.current = [];
      particleNodesRef.current.forEach((node) => node.remove());
      particleNodesRef.current.clear();
    };
  }, [state, rx, ry, rRotate]);

  if (dismissed) return null;

  const fontStyle = {
    fontFamily: "var(--font-fredoka), var(--font-nunito), 'Fredoka', 'Nunito', system-ui, -apple-system, sans-serif",
    fontSize: '96px',
    fontWeight: 700,
    fill: COLORS.brandGreen,
    userSelect: 'none' as const
  };

  return (
    <div ref={ref} className="preloader" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FFFFFF' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ width: '100%', maxWidth: '500px', display: 'flex', justifyContent: 'center' }}
      >
        <svg
          viewBox="0 0 580 220"
          style={{
            width: '100%',
            overflow: 'visible',
            filter: 'drop-shadow(0 6px 14px rgba(99, 188, 27, 0.18))'
          }}
        >
          <g id="particles-trail" ref={particlesLayerRef} />

          <motion.g
            id="rocket-a"
            style={{
              x: rx,
              y: ry,
              rotate: rRotate,
              scaleX: rScaleX,
              scaleY: rScaleY,
              transformOrigin: '360px 100px',
            }}
          >
            <g id="exhaust-blocks" fill={COLORS.brandGreen}>
              <motion.path
                d="M 333 144 L 343 144 L 340 162 L 329 162 Z"
                rx="3"
                animate={{
                  scaleY: state === 'orbit' ? [1.5 * flameIntensity, 1.1 * flameIntensity, 1.5 * flameIntensity] : state === 'launch' ? 2.2 * flameIntensity : [1, 1.15, 1],
                  fill: state === 'orbit' || state === 'launch' ? COLORS.trailFire : COLORS.brandGreen
                }}
                style={{ transformOrigin: '336px 144px' }}
                transition={{ duration: 0.14, repeat: Infinity }}
              />
              <motion.path
                d="M 353 144 L 367 144 L 365 166 L 355 166 Z"
                animate={{
                  scaleY: state === 'orbit' ? [1.8 * flameIntensity, 1.3 * flameIntensity, 1.8 * flameIntensity] : state === 'launch' ? 2.5 * flameIntensity : [1, 1.2, 1],
                  fill: state === 'orbit' || state === 'launch' ? COLORS.trailSpark : COLORS.brandGreen
                }}
                style={{ transformOrigin: '360px 144px' }}
                transition={{ duration: 0.11, repeat: Infinity }}
              />
              <motion.path
                d="M 377 144 L 387 144 L 391 162 L 380 162 Z"
                animate={{
                  scaleY: state === 'orbit' ? [1.5 * flameIntensity, 1.1 * flameIntensity, 1.5 * flameIntensity] : state === 'launch' ? 2.2 * flameIntensity : [1, 1.15, 1],
                  fill: state === 'orbit' || state === 'launch' ? COLORS.trailFire : COLORS.brandGreen
                }}
                style={{ transformOrigin: '382px 144px' }}
                transition={{ duration: 0.14, repeat: Infinity }}
              />
            </g>

            <path
              d="M 360 56
                 C 343 70, 333 94, 329 138
                 C 339 138, 349 138, 360 124
                 C 371 138, 381 138, 391 138
                 C 387 94, 377 70, 360 56 Z"
              fill={COLORS.brandGreen}
            />

            <circle cx="360" cy="94" r="11" fill="#ffffff" />
          </motion.g>

          <motion.g
            animate={state === 'idle' ? { y: [0, -3, 0] } : { y: 0 }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.0 }}
            style={{ transformOrigin: '150px 100px' }}
          >
            <text x="150" y="142" textAnchor="middle" style={fontStyle}>E</text>
          </motion.g>

          <motion.g
            animate={state === 'idle' ? { y: [0, -4, 0] } : { y: 0 }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            style={{ transformOrigin: '220px 100px' }}
          >
            <text x="220" y="142" textAnchor="middle" style={fontStyle}>D</text>
          </motion.g>

          <motion.g
            animate={state === 'idle' ? { y: [0, -3.5, 0] } : { y: 0 }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            style={{ transformOrigin: '290px 100px' }}
          >
            <text x="290" y="142" textAnchor="middle" style={fontStyle}>V</text>
          </motion.g>

          <motion.g
            animate={state === 'idle' ? { y: [0, -3, 0] } : { y: 0 }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
            style={{ transformOrigin: '430px 100px' }}
          >
            <text x="430" y="142" textAnchor="middle" style={fontStyle}>Y</text>
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}
