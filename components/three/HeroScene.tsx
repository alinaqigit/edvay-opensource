"use client";
import React, { useRef, useMemo, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface TiltGroupProps {
  children: React.ReactNode;
}

/* ─── Cursor-tracking tilt for the entire scene ─── */
function TiltGroup({ children }: TiltGroupProps) {
  const groupRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const smoothed = useRef({ x: 0, y: 0 });
  const { size } = useThree();

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      mouse.current.x = (e.clientX / size.width - 0.5) * 2;
      mouse.current.y = -(e.clientY / size.height - 0.5) * 2;
    },
    [size]
  );

  useFrame(() => {
    if (!groupRef.current) return;
    smoothed.current.x += (mouse.current.x - smoothed.current.x) * 0.04;
    smoothed.current.y += (mouse.current.y - smoothed.current.y) * 0.04;
    groupRef.current.rotation.y = smoothed.current.x * 0.25;
    groupRef.current.rotation.x = smoothed.current.y * 0.15;
  });

  /* Attach pointer listener at the canvas level */
  useThree(({ gl }) => {
    const canvas = gl.domElement;
    canvas.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => canvas.removeEventListener('pointermove', handlePointerMove);
  });

  return <group ref={groupRef}>{children}</group>;
}

/* ─── Central iridescent torus knot ─── */
function CoreShape() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={meshRef} scale={1.6}>
        <torusKnotGeometry args={[1, 0.35, 128, 32]} />
        <meshPhysicalMaterial
          {...{
            color: "#00e5c3",
            metalness: 0.1,
            roughness: 0.08,
            transmission: 0.92,
            thickness: 1.5,
            ior: 1.5,
            chromaticAberration: 0.06,
            envMapIntensity: 1.5,
            clearcoat: 1,
            clearcoatRoughness: 0.1,
            transparent: true,
            opacity: 0.85
          } as any}
        />
      </mesh>
    </Float>
  );
}

interface OrbiterShapeProps {
  geometry: React.ReactNode;
  color: string;
  radius: number;
  speed: number;
  offset: number;
  size?: number;
}

/* ─── Orbiting geometric shape ─── */
function OrbiterShape({ geometry, color, radius, speed, offset, size = 0.35 }: OrbiterShapeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const hovered = useRef(false);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    meshRef.current.position.x = Math.cos(t) * radius;
    meshRef.current.position.z = Math.sin(t) * radius;
    meshRef.current.position.y = Math.sin(t * 0.7) * 0.6;
    meshRef.current.rotation.x = t * 0.5;
    meshRef.current.rotation.y = t * 0.3;
    const targetScale = hovered.current ? size * 1.3 : size;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.08
    );
  });

  return (
    <mesh
      ref={meshRef}
      onPointerOver={() => (hovered.current = true)}
      onPointerOut={() => (hovered.current = false)}
    >
      {geometry}
      <MeshDistortMaterial
        color={color}
        speed={2}
        distort={0.2}
        roughness={0.3}
        metalness={0.6}
        emissive={color}
        emissiveIntensity={0.15}
      />
    </mesh>
  );
}

interface FloatingParticlesProps {
  count?: number;
}

/* ─── Ambient floating particles ─── */
function FloatingParticles({ count = 60 }: FloatingParticlesProps) {
  const meshRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  }, [count]);

  const sizes = useMemo(() => {
    const arr = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      arr[i] = 0.02 + Math.random() * 0.04;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.05;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#00e5c3"
        transparent
        opacity={0.5}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ─── Main exported scene ─── */
export default function HeroScene() {
  return (
    <div className="r3f-canvas-wrapper hero-3d-scene">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} color="#f0f4ff" />
        <pointLight position={[-4, 3, 2]} intensity={0.6} color="#00e5c3" />
        <pointLight position={[4, -2, -3]} intensity={0.4} color="#e040fb" />

        <TiltGroup>
          <CoreShape />

          <OrbiterShape
            geometry={<icosahedronGeometry args={[1, 0]} />}
            color="#00e5c3"
            radius={3.2}
            speed={0.4}
            offset={0}
            size={0.38}
          />
          <OrbiterShape
            geometry={<octahedronGeometry args={[1, 0]} />}
            color="#e040fb"
            radius={2.8}
            speed={0.55}
            offset={Math.PI * 0.66}
            size={0.3}
          />
          <OrbiterShape
            geometry={<dodecahedronGeometry args={[1, 0]} />}
            color="#b4f847"
            radius={3.5}
            speed={0.3}
            offset={Math.PI * 1.33}
            size={0.28}
          />

          <FloatingParticles count={60} />
        </TiltGroup>

        <Environment preset="night" />
      </Canvas>
    </div>
  );
}
