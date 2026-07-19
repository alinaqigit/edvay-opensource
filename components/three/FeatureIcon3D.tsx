"use client";
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

/* ─── Geometry resolver ─── */
function getGeometry(type: string) {
  switch (type) {
    case 'brain':
      return <sphereGeometry args={[0.8, 32, 32]} />;
    case 'trophy':
      return <octahedronGeometry args={[0.8, 1]} />;
    case 'controller':
      return <boxGeometry args={[1.2, 0.6, 0.4]} />;
    case 'rings':
      return <torusGeometry args={[0.7, 0.2, 16, 32]} />;
    case 'globe':
      return <icosahedronGeometry args={[0.8, 1]} />;
    default:
      return <dodecahedronGeometry args={[0.8, 0]} />;
  }
}

interface IconMeshProps {
  type: string;
  color: string;
}

/* ─── Individual 3D icon mesh ─── */
function IconMesh({ type, color }: IconMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const hovered = useRef(false);
  const speedMultiplier = useRef(1);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    /* Smooth speed interpolation */
    const target = hovered.current ? 3 : 1;
    speedMultiplier.current += (target - speedMultiplier.current) * 0.05;

    meshRef.current.rotation.y += delta * 0.6 * speedMultiplier.current;
    meshRef.current.rotation.x += delta * 0.3 * speedMultiplier.current;
  });

  const usesDistort = type === 'brain';

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.5}>
      <mesh
        ref={meshRef}
        onPointerOver={() => (hovered.current = true)}
        onPointerOut={() => (hovered.current = false)}
      >
        {getGeometry(type)}
        {usesDistort ? (
          <MeshDistortMaterial
            color={color}
            speed={3}
            distort={0.35}
            roughness={0.3}
            metalness={0.5}
            emissive={color}
            emissiveIntensity={0.2}
          />
        ) : (
          <meshPhysicalMaterial
            color={color}
            metalness={0.4}
            roughness={0.25}
            emissive={color}
            emissiveIntensity={0.15}
            clearcoat={0.8}
            clearcoatRoughness={0.2}
            transparent
            opacity={0.9}
          />
        )}
      </mesh>

      {/* Wireframe overlay for globe type */}
      {type === 'globe' && (
        <mesh>
          <icosahedronGeometry args={[0.82, 1]} />
          <meshBasicMaterial
            color={color}
            wireframe
            transparent
            opacity={0.2}
          />
        </mesh>
      )}

      {/* Second ring for the rings type */}
      {type === 'rings' && (
        <mesh rotation={[Math.PI / 2, 0, Math.PI / 4]}>
          <torusGeometry args={[0.6, 0.12, 16, 32]} />
          <meshPhysicalMaterial
            color={color}
            metalness={0.5}
            roughness={0.3}
            emissive={color}
            emissiveIntensity={0.1}
            transparent
            opacity={0.7}
          />
        </mesh>
      )}
    </Float>
  );
}

interface FeatureIcon3DProps {
  type?: string;
  color?: string;
  size?: number;
}

/* ─── Exported wrapper ─── */
export default function FeatureIcon3D({ type = 'brain', color = '#58CC02', size = 64 }: FeatureIcon3DProps) {
  return (
    <div
      className="feature-icon-3d"
      style={{ width: size, height: size }}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 3], fov: 40 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 3, 3]} intensity={0.7} />
        <pointLight position={[-2, 1, 2]} intensity={0.4} color={color} />

        <IconMesh type={type} color={color} />
      </Canvas>
    </div>
  );
}
