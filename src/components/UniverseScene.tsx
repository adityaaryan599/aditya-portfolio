'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Points, PointMaterial, Ring, Sphere } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function Particles({ count = 850 }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.4 + Math.random() * 2.6;
      const a = Math.random() * Math.PI * 2;
      const z = (Math.random() - 0.5) * 2.8;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = Math.sin(a) * r;
      arr[i * 3 + 2] = z;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += delta * 0.025;
    ref.current.rotation.y += delta * 0.02;
  });

  return <Points ref={ref} positions={positions} stride={3} frustumCulled={false}><PointMaterial transparent size={0.018} sizeAttenuation depthWrite={false} color="#8fb6ff" /></Points>;
}

function Core() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.14;
    ref.current.rotation.y += delta * 0.21;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.35}>
      <Sphere ref={ref} args={[0.52, 64, 64]}>
        <meshPhysicalMaterial color="#eef4ff" emissive="#8ea8ff" emissiveIntensity={0.8} roughness={0.2} metalness={0.15} clearcoat={1} />
      </Sphere>
      <Ring args={[0.74, 0.76, 128]} rotation={[Math.PI / 2.5, 0.2, 0]}><meshBasicMaterial color="#79a7ff" transparent opacity={0.6} /></Ring>
      <Ring args={[0.92, 0.925, 128]} rotation={[Math.PI / 2.1, -0.8, 0.4]}><meshBasicMaterial color="#b48bff" transparent opacity={0.34} /></Ring>
    </Float>
  );
}

function Orbiters() {
  const group = useRef<THREE.Group>(null!);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.z += delta * 0.12;
  });
  return (
    <group ref={group}>
      {[0, 1, 2, 3].map((i) => {
        const a = (Math.PI / 2) * i + 0.35;
        return <mesh key={i} position={[Math.cos(a) * 1.7, Math.sin(a) * 1.0, (i - 1.5) * 0.35]}><sphereGeometry args={[0.09, 20, 20]} /><meshBasicMaterial color={['#7eb0ff', '#ab82ff', '#77d5ef', '#b28cff'][i]} /></mesh>;
      })}
    </group>
  );
}

export default function UniverseScene() {
  return (
    <div className="scene-shell">
      <Canvas camera={{ position: [0, 0, 6.5], fov: 38 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={1.3} />
        <pointLight position={[2, 1, 4]} intensity={2.5} color="#83a6ff" />
        <pointLight position={[-2, -1, 3]} intensity={1.8} color="#b88cff" />
        <Particles />
        <Core />
        <Orbiters />
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>
      <div className="grid-overlay" />
      <div className="portrait-center"><img src="/aditya.png" alt="Aditya Prasad" /></div>
      <div className="orbit orbit-one" /><div className="orbit orbit-two" />
    </div>
  );
}
