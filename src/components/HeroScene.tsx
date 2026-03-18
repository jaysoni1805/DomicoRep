import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, TorusKnot, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedGeometry() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.15;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <TorusKnot ref={meshRef} args={[1.4, 0.4, 128, 16]}>
        <meshStandardMaterial
          color="#8b5cf6"
          roughness={0.1}
          metalness={0.8}
          envMapIntensity={2}
        />
      </TorusKnot>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <div className="w-full h-full absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full block"
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 10]} intensity={1.5} color="#c4b5fd" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#4c1d95" />
        
        <AnimatedGeometry />
        <Sparkles count={100} scale={15} size={2} speed={0.4} opacity={0.4} color="#a78bfa" />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
