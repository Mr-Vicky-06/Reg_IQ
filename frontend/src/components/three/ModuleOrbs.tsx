import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Float, Text, Sphere } from '@react-three/drei';

interface OrbProps {
  position: [number, number, number];
  color: string;
  label: string;
  status: 'APPROVED' | 'IN_REVIEW' | 'AI_PENDING' | 'DRAFT' | 'EMPTY';
}

function Orb({ position, color, label, status }: OrbProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
      meshRef.current.rotation.x += delta * 0.2;
    }
    if (ringRef.current && (status === 'IN_REVIEW' || status === 'AI_PENDING')) {
      ringRef.current.rotation.x += delta;
      ringRef.current.rotation.y += delta * 1.5;
    }
  });

  const getOpacity = () => {
    if (status === 'EMPTY') return 0.2;
    if (status === 'DRAFT') return 0.6;
    return 0.9;
  };

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1} floatingRange={[-0.2, 0.2]}>
      <group position={position}>
        {/* The Core Orb */}
        <Sphere ref={meshRef} args={[0.8, 32, 32]}>
          <meshPhysicalMaterial
            color={color}
            emissive={color}
            emissiveIntensity={status === 'EMPTY' ? 0.1 : 0.8}
            transparent
            opacity={getOpacity()}
            roughness={0.1}
            transmission={0.9}
            thickness={1}
          />
        </Sphere>

        {/* Orbiting Ring for Active States */}
        {(status === 'IN_REVIEW' || status === 'AI_PENDING') && (
          <mesh ref={ringRef}>
            <torusGeometry args={[1.2, 0.02, 16, 100]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
          </mesh>
        )}

        {/* Label */}
        <Text
          position={[0, -1.5, 0]}
          fontSize={0.3}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000000"
        >
          {label}
        </Text>
      </group>
    </Float>
  );
}

export function ModuleOrbs() {
  return (
    <group>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      
      {/* M1: Admin (Empty) */}
      <Orb position={[-4, 0, 0]} color="#4b5563" label="M1: Admin" status="EMPTY" />
      
      {/* M2: Summaries (AI Pending) */}
      <Orb position={[-2, 1, 0]} color="#0a84ff" label="M2: Summaries" status="AI_PENDING" />
      
      {/* M3: Quality (Draft) */}
      <Orb position={[0, 0, 2]} color="#ff9f0a" label="M3: Quality" status="DRAFT" />
      
      {/* M4: Nonclinical (In Review) */}
      <Orb position={[2, 1, 0]} color="#bf5af2" label="M4: Nonclinical" status="IN_REVIEW" />
      
      {/* M5: Clinical (Approved) */}
      <Orb position={[4, 0, 0]} color="#30d158" label="M5: Clinical" status="APPROVED" />
      
    </group>
  );
}
