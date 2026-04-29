import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Float, Sparkles, Line } from '@react-three/drei';

const HELIX_POINTS = 120;
const HELIX_RADIUS = 2;
const HELIX_HEIGHT = 10;
const HELIX_TWIST = Math.PI * 6;

export function HeroScene() {
  const groupRef = useRef<THREE.Group>(null);

  // Generate DNA coordinates
  const { strand1, strand2, connections } = useMemo(() => {
    const s1: THREE.Vector3[] = [];
    const s2: THREE.Vector3[] = [];
    const conns: [THREE.Vector3, THREE.Vector3][] = [];

    for (let i = 0; i < HELIX_POINTS; i++) {
      const t = i / HELIX_POINTS;
      const angle = t * HELIX_TWIST;
      const y = (t - 0.5) * HELIX_HEIGHT;

      const p1 = new THREE.Vector3(
        Math.cos(angle) * HELIX_RADIUS,
        y,
        Math.sin(angle) * HELIX_RADIUS
      );

      const p2 = new THREE.Vector3(
        Math.cos(angle + Math.PI) * HELIX_RADIUS,
        y,
        Math.sin(angle + Math.PI) * HELIX_RADIUS
      );

      s1.push(p1);
      s2.push(p2);

      // Connect base pairs every few points
      if (i % 4 === 0) {
        conns.push([p1, p2]);
      }
    }
    return { strand1: s1, strand2: s2, connections: conns };
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        
        {/* Strand 1 Nodes */}
        {strand1.map((p, i) => (
          <mesh key={`s1-${i}`} position={p}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial 
              color={i % 7 === 0 ? "#ff453a" : "#0a84ff"} 
              emissive={i % 7 === 0 ? "#ff453a" : "#0a84ff"} 
              emissiveIntensity={1.5} 
            />
          </mesh>
        ))}

        {/* Strand 2 Nodes */}
        {strand2.map((p, i) => (
          <mesh key={`s2-${i}`} position={p}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial 
              color={i % 11 === 0 ? "#ff9f0a" : "#0a84ff"} 
              emissive={i % 11 === 0 ? "#ff9f0a" : "#0a84ff"} 
              emissiveIntensity={1.5} 
            />
          </mesh>
        ))}

        {/* Base Pair Connections */}
        {connections.map((pair, i) => (
          <Line
            key={`conn-${i}`}
            points={[pair[0], pair[1]]}
            color="rgba(255,255,255,0.15)"
            lineWidth={1}
            transparent
          />
        ))}

        {/* Sugar-Phosphate Backbones */}
        <Line points={strand1} color="#0a84ff" lineWidth={2} transparent opacity={0.4} />
        <Line points={strand2} color="#0a84ff" lineWidth={2} transparent opacity={0.4} />

      </Float>

      {/* Floating ambient particles representing chemical environment */}
      <Sparkles count={200} scale={12} size={1.5} speed={0.4} opacity={0.2} color="#ffffff" />
      <Sparkles count={50} scale={10} size={3} speed={0.2} opacity={0.5} color="#0a84ff" />
    </group>
  );
}
