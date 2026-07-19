"use client";
import React, { useRef, useMemo, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticlesProps {
  count?: number;
}

/* ─── Particle system with cursor repulsion ─── */
function Particles({ count = 200 }: ParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const mouse = useRef(new THREE.Vector2(9999, 9999));
  const { size } = useThree();

  /* Initial positions + velocities */
  const { positions, basePositions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const cyanColor = new THREE.Color('#58CC02');
    const magentaColor = new THREE.Color('#1CB0F6');
    const limeColor = new THREE.Color('#FF4B4B');
    const palette = [cyanColor, magentaColor, limeColor];

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 12;
      const y = (Math.random() - 0.5) * 6;
      const z = (Math.random() - 0.5) * 4;
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, basePositions: base, colors: col };
  }, [count]);

  /* Track pointer */
  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      mouse.current.x = (e.clientX / size.width) * 2 - 1;
      mouse.current.y = -(e.clientY / size.height) * 2 + 1;
    },
    [size]
  );

  useThree(({ gl }) => {
    const canvas = gl.domElement;
    canvas.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => canvas.removeEventListener('pointermove', handlePointerMove);
  });

  useFrame((state) => {
    if (!pointsRef.current) return;
    const geo = pointsRef.current.geometry;
    const posAttr = geo.attributes.position;
    const array = posAttr.array as Float32Array;
    const t = state.clock.elapsedTime;

    /* Convert mouse to world-space estimate */
    const mouseWorld = new THREE.Vector3(
      mouse.current.x * 6,
      mouse.current.y * 3,
      0
    );

    for (let i = 0; i < count; i++) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const bz = basePositions[i * 3 + 2];

      /* Noise-driven drift */
      const noiseX = Math.sin(t * 0.3 + bx * 0.5) * 0.3;
      const noiseY = Math.cos(t * 0.25 + by * 0.7) * 0.25;
      const noiseZ = Math.sin(t * 0.2 + bz * 0.4) * 0.15;

      let tx = bx + noiseX;
      let ty = by + noiseY;
      let tz = bz + noiseZ;

      /* Cursor repulsion */
      const dx = tx - mouseWorld.x;
      const dy = ty - mouseWorld.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const repulsionRadius = 2.5;

      if (dist < repulsionRadius && dist > 0.01) {
        const force = (1 - dist / repulsionRadius) * 1.8;
        tx += (dx / dist) * force;
        ty += (dy / dist) * force;
      }

      /* Smooth interpolation */
      array[i * 3] += (tx - array[i * 3]) * 0.03;
      array[i * 3 + 1] += (ty - array[i * 3 + 1]) * 0.03;
      array[i * 3 + 2] += (tz - array[i * 3 + 2]) * 0.03;
    }

    posAttr.needsUpdate = true;

    /* Slow global rotation */
    pointsRef.current.rotation.y = t * 0.015;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ─── Gentle ambient glow orbs ─── */
function GlowOrbs() {
  const ref1 = useRef<THREE.Mesh>(null);
  const ref2 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ref1.current) {
      ref1.current.position.x = Math.sin(t * 0.15) * 2;
      ref1.current.position.y = Math.cos(t * 0.1) * 1;
      ref1.current.scale.setScalar(1 + Math.sin(t * 0.3) * 0.15);
    }
    if (ref2.current) {
      ref2.current.position.x = Math.cos(t * 0.12) * 2.5;
      ref2.current.position.y = Math.sin(t * 0.08) * 0.8;
      ref2.current.scale.setScalar(0.8 + Math.cos(t * 0.25) * 0.1);
    }
  });

  return (
    <>
      <mesh ref={ref1}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshBasicMaterial
          color="#00e5c3"
          transparent
          opacity={0.04}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={ref2}>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshBasicMaterial
          color="#e040fb"
          transparent
          opacity={0.03}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}

/* ─── Exported wrapper ─── */
export default function ParticleField() {
  return (
    <div className="r3f-canvas-wrapper cta-particle-field">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 50 }}
        gl={{ alpha: true, antialias: false }}
        style={{ background: 'transparent' }}
      >
        <Particles count={200} />
        <GlowOrbs />
      </Canvas>
    </div>
  );
}
