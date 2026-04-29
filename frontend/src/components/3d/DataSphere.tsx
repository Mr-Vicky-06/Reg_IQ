import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function DataSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.1;
      meshRef.current.rotation.y += delta * 0.15;
      
      // Floating animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[2, 16]} />
      <meshPhysicalMaterial
        ref={materialRef}
        color="#0066ff"
        emissive="#002266"
        wireframe={true}
        transparent={true}
        opacity={0.3}
        roughness={0.2}
        metalness={0.8}
        transmission={0.9}
        thickness={1.5}
      />
    </mesh>
  );
}
