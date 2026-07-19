"use client";
import React, { useRef, useMemo, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface TiltCardProps {
  children: React.ReactNode;
}

/* ─── Cursor-tracking card tilt ─── */
function TiltCard({ children }: TiltCardProps) {
  const groupRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const smoothed = useRef({ x: 0, y: 0 });
  const hovered = useRef(false);
  const { size } = useThree();

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      mouse.current.x = (e.clientX / size.width - 0.5) * 2;
      mouse.current.y = -(e.clientY / size.height - 0.5) * 2;
    },
    [size]
  );

  useThree(({ gl }) => {
    const canvas = gl.domElement;
    canvas.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => canvas.removeEventListener('pointermove', handlePointerMove);
  });

  useFrame(() => {
    if (!groupRef.current) return;
    smoothed.current.x += (mouse.current.x - smoothed.current.x) * 0.04;
    smoothed.current.y += (mouse.current.y - smoothed.current.y) * 0.04;

    groupRef.current.rotation.y = smoothed.current.x * 0.2;
    groupRef.current.rotation.x = smoothed.current.y * 0.12;
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={() => (hovered.current = true)}
      onPointerOut={() => (hovered.current = false)}
    >
      {children}
    </group>
  );
}

/* ─── Main dashboard card surface ─── */
function DashboardCard() {
  const edgeRef = useRef<THREE.Mesh>(null);
  const hoverGlow = useRef(0);
  const hovered = useRef(false);

  useFrame(() => {
    if (!edgeRef.current) return;
    const target = hovered.current ? 0.35 : 0.1;
    hoverGlow.current += (target - hoverGlow.current) * 0.05;
    const material = edgeRef.current.material as THREE.MeshStandardMaterial;
    if (material) {
      material.emissiveIntensity = hoverGlow.current;
    }
  });

  return (
    <group>
      {/* Card body */}
      <RoundedBox
        args={[4.2, 2.8, 0.08]}
        radius={0.12}
        smoothness={4}
        onPointerOver={() => (hovered.current = true)}
        onPointerOut={() => (hovered.current = false)}
      >
        <meshPhysicalMaterial
          color="#0f1424"
          metalness={0.1}
          roughness={0.4}
          clearcoat={0.5}
          clearcoatRoughness={0.3}
        />
      </RoundedBox>

      {/* Edge glow frame */}
      <RoundedBox
        ref={edgeRef}
        args={[4.3, 2.9, 0.02]}
        radius={0.13}
        smoothness={4}
        position={[0, 0, -0.05]}
      >
        <meshStandardMaterial
          color="#00e5c3"
          emissive="#00e5c3"
          emissiveIntensity={0.1}
          transparent
          opacity={0.3}
        />
      </RoundedBox>

      {/* On-card UI elements — progress bars, labels, metrics */}
      <CardUI />
    </group>
  );
}

/* ─── On-card UI mockup (rendered as 3D elements) ─── */
function CardUI() {
  const barData = useMemo(() => [
    { w: 0.35, h: 0.7, x: -1.2, color: '#58CC02' },
    { w: 0.35, h: 1.0, x: -0.7, color: '#58CC02' },
    { w: 0.35, h: 0.5, x: -0.2, color: '#1CB0F6' },
    { w: 0.35, h: 1.3, x: 0.3, color: '#58CC02' },
    { w: 0.35, h: 0.8, x: 0.8, color: '#1CB0F6' },
    { w: 0.35, h: 1.1, x: 1.3, color: '#FF4B4B' },
  ], []);

  const metricData = useMemo(() => [
    { y: 0.5, label: '98%', color: '#58CC02' },
    { y: 0, label: '42d', color: '#FF9600' },
    { y: -0.5, label: '12', color: '#1CB0F6' },
  ], []);

  const dotPositions = useMemo(() => [
    [-1.6, 1.1, 0] as [number, number, number],
    [-1.45, 1.1, 0] as [number, number, number],
    [-1.3, 1.1, 0] as [number, number, number]
  ], []);

  return (
    <group position={[0, 0, 0.06]}>
      {/* Header bar */}
      <mesh position={[0, 1.1, 0]}>
        <planeGeometry args={[3.6, 0.25]} />
        <meshBasicMaterial color="#141a30" transparent opacity={0.8} />
      </mesh>

      {/* Title dots (traffic-light style) */}
      {dotPositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <circleGeometry args={[0.04, 16]} />
          <meshBasicMaterial
            color={['#FF4B4B', '#FF9600', '#FF4B4B'][i]}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}

      {/* Progress chart bar area */}
      {barData.map((bar, i) => (
        <mesh key={i} position={[bar.x, -0.3 + bar.h / 2, 0]}>
          <planeGeometry args={[bar.w, bar.h]} />
          <meshBasicMaterial color={bar.color} transparent opacity={0.5} />
        </mesh>
      ))}

      {/* Side panel metric blocks */}
      {metricData.map((metric, i) => (
        <group key={i} position={[1.55, metric.y, 0]}>
          <mesh>
            <planeGeometry args={[0.45, 0.35]} />
            <meshBasicMaterial color="#141a30" transparent opacity={0.6} />
          </mesh>
          <mesh position={[0, 0, 0.01]}>
            <circleGeometry args={[0.06, 16]} />
            <meshBasicMaterial color={metric.color} transparent opacity={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

interface OrbitingChipProps {
  color: string;
  label: string;
  radius: number;
  speed: number;
  offset: number;
  emoji: string;
}

/* ─── Orbiting UI chips ─── */
function OrbitingChip({ color, label, radius, speed, offset, emoji }: OrbitingChipProps) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * radius * 0.3;
    ref.current.position.y = Math.sin(t * 0.7) * 0.4;
    /* Always face camera */
    ref.current.lookAt(state.camera.position);
  });

  return (
    <group ref={ref}>
      <RoundedBox args={[0.7, 0.35, 0.04]} radius={0.06} smoothness={2}>
        <meshPhysicalMaterial
          color="#0f1424"
          metalness={0.1}
          roughness={0.4}
          clearcoat={0.3}
        />
      </RoundedBox>
      {/* Accent dot */}
      <mesh position={[-0.22, 0, 0.03]}>
        <circleGeometry args={[0.05, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

/* ─── Exported scene ─── */
export default function DashboardScene() {
  return (
    <div className="r3f-canvas-wrapper dashboard-3d-scene">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.6} color="#f0f4ff" />
        <pointLight position={[-3, 2, 3]} intensity={0.5} color="#00e5c3" />
        <pointLight position={[3, -1, 2]} intensity={0.3} color="#e040fb" />

        <TiltCard>
          <DashboardCard />

          <OrbitingChip
            color="#ff6b6b"
            label="streak"
            radius={3}
            speed={0.35}
            offset={0}
            emoji="🔥"
          />
          <OrbitingChip
            color="#ffc857"
            label="badge"
            radius={2.8}
            speed={0.45}
            offset={Math.PI * 0.7}
            emoji="🏅"
          />
          <OrbitingChip
            color="#00e5c3"
            label="alert"
            radius={3.2}
            speed={0.3}
            offset={Math.PI * 1.4}
            emoji="📊"
          />
        </TiltCard>
      </Canvas>
    </div>
  );
}
