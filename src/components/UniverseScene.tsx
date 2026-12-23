'use client';

import Image from 'next/image';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PointMaterial, Points, Ring, Sphere } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { siteConfig } from '@/data/site';

function Particles({ count }: { count: number }) {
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

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        size={0.018}
        sizeAttenuation
        depthWrite={false}
        color="#a50e1c"
      />
    </Points>
  );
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
      <Sphere ref={ref} args={[0.52, 48, 48]}>
        <meshPhysicalMaterial
          color="#fff0dc"
          emissive="#790b13"
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.15}
          clearcoat={1}
        />
      </Sphere>
      <Ring args={[0.74, 0.76, 96]} rotation={[Math.PI / 2.5, 0.2, 0]}>
        <meshBasicMaterial color="#c8102e" transparent opacity={0.6} />
      </Ring>
      <Ring args={[0.92, 0.925, 96]} rotation={[Math.PI / 2.1, -0.8, 0.4]}>
        <meshBasicMaterial color="#e8c9a0" transparent opacity={0.34} />
      </Ring>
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
        return (
          <mesh
            key={i}
            position={[
              Math.cos(a) * 1.7,
              Math.sin(a) * 1.0,
              (i - 1.5) * 0.35,
            ]}
          >
            <sphereGeometry args={[0.09, 20, 20]} />
            <meshBasicMaterial
              color={['#a50e1c', '#790b13', '#e8c9a0', '#c8102e'][i]}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export default function UniverseScene() {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [smallScreen, setSmallScreen] = useState(false);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(shell);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibilityChange = () =>
      setTabVisible(document.visibilityState === 'visible');
    onVisibilityChange();
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () =>
      document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sizeQuery = window.matchMedia('(max-width: 700px)');
    const update = () => {
      setReducedMotion(motionQuery.matches);
      setSmallScreen(sizeQuery.matches);
    };
    update();
    motionQuery.addEventListener('change', update);
    sizeQuery.addEventListener('change', update);
    return () => {
      motionQuery.removeEventListener('change', update);
      sizeQuery.removeEventListener('change', update);
    };
  }, []);

  const animating = inView && tabVisible && !reducedMotion;

  return (
    <div className="scene-shell" ref={shellRef}>
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 38 }}
        dpr={smallScreen ? [1, 1.25] : [1, 1.6]}
        gl={{ antialias: true, alpha: true }}
        frameloop={animating ? 'always' : 'never'}
        aria-hidden="true"
      >
        <ambientLight intensity={1.3} />
        <pointLight position={[2, 1, 4]} intensity={2.5} color="#c8102e" />
        <pointLight position={[-2, -1, 3]} intensity={1.8} color="#e8c9a0" />
        <Particles count={smallScreen ? 350 : 850} />
        <Core />
        <Orbiters />
      </Canvas>
      <div className="grid-overlay" aria-hidden="true" />
      <div className="portrait-center">
        <Image
          src={siteConfig.profileImage}
          alt="Aditya Prasad"
          width={216}
          height={216}
          sizes="108px"
          priority
        />
      </div>
      <div className="orbit orbit-one" aria-hidden="true" />
      <div className="orbit orbit-two" aria-hidden="true" />
      <div className="orbit-ring orbit-ring-code" aria-hidden="true">
        <span className="orbit-badge badge-c" style={{ '--a': '20deg' } as React.CSSProperties}>
          <span className="orbit-badge-inner">C</span>
        </span>
        <span className="orbit-badge badge-py" style={{ '--a': '140deg' } as React.CSSProperties}>
          <span className="orbit-badge-inner">Py</span>
        </span>
        <span className="orbit-badge badge-java" style={{ '--a': '260deg' } as React.CSSProperties}>
          <span className="orbit-badge-inner">Java</span>
        </span>
      </div>
      <div className="orbit-ring orbit-ring-creative" aria-hidden="true">
        <span className="orbit-badge badge-capcut" style={{ '--a': '80deg' } as React.CSSProperties}>
          <span className="orbit-badge-inner" aria-label="CapCut">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" />
              <path d="M8.1 7.9 20 19M8.1 16.1 20 5" />
            </svg>
          </span>
        </span>
        <span className="orbit-badge badge-canva" style={{ '--a': '200deg' } as React.CSSProperties}>
          <span className="orbit-badge-inner">Canva</span>
        </span>
        <span className="orbit-badge badge-davinci" style={{ '--a': '320deg' } as React.CSSProperties}>
          <span className="orbit-badge-inner">DaVinci</span>
        </span>
      </div>
      <div className="scene-hud" aria-hidden="true">
        <span className="vf-rec" />
        REC&nbsp;&nbsp;00:00:00:00
      </div>
      <div className="scene-hud scene-hud-bottom" aria-hidden="true">
        f/1.8&nbsp;&nbsp;ISO 100&nbsp;&nbsp;24 FPS
      </div>
    </div>
  );
}
