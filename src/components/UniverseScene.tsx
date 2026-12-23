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
        color="#4d7cfe"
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
          color="#eef4ff"
          emissive="#2b4acb"
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.15}
          clearcoat={1}
        />
      </Sphere>
      <Ring args={[0.74, 0.76, 96]} rotation={[Math.PI / 2.5, 0.2, 0]}>
        <meshBasicMaterial color="#79a7ff" transparent opacity={0.6} />
      </Ring>
      <Ring args={[0.92, 0.925, 96]} rotation={[Math.PI / 2.1, -0.8, 0.4]}>
        <meshBasicMaterial color="#8fb6ff" transparent opacity={0.34} />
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
              color={['#4d7cfe', '#2b4acb', '#8fb6ff', '#79a7ff'][i]}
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
        <pointLight position={[2, 1, 4]} intensity={2.5} color="#79a7ff" />
        <pointLight position={[-2, -1, 3]} intensity={1.8} color="#8fb6ff" />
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
          <span className="orbit-badge-inner"><svg viewBox="0 0 48 48" className="badge-logo" aria-hidden="true"><polygon points="24,4 41,14 41,34 24,44 7,34 7,14" fill="none" stroke="#fff" strokeWidth="3"/><text x="24" y="31" textAnchor="middle" fontSize="19" fontWeight="800" fill="#fff" fontFamily="Arial,sans-serif">C</text></svg></span>
        </span>
        <span className="orbit-badge badge-py" style={{ '--a': '140deg' } as React.CSSProperties}>
          <span className="orbit-badge-inner"><svg viewBox="0 0 48 48" className="badge-logo" aria-hidden="true"><path d="M24 5c-6 0-9 2.6-9 7v6h10v3H11c-3 0-5 3.4-5 8s2 8 5 8h4v-6c0-4.4 3-7 7-7h8c3.4 0 6-2.6 6-6V12c0-4.4-3-7-7-7h-5z" fill="#3776ab"/><circle cx="19" cy="11" r="2" fill="#fff"/><path d="M33 11v6c0 4.4-3 7-7 7h-8c-3.4 0-6 2.6-6 6v6c0 4.4 3 7 7 7h5c6 0 9-2.6 9-7v-6H23v-3h14c3 0 5-3.4 5-8s-2-8-5-8h-4z" fill="#ffd343" transform="translate(-4 -6) scale(.92)"/><circle cx="29" cy="37" r="2" fill="#10233b"/></svg></span>
        </span>
        <span className="orbit-badge badge-java" style={{ '--a': '260deg' } as React.CSSProperties}>
          <span className="orbit-badge-inner"><svg viewBox="0 0 48 48" className="badge-logo" aria-hidden="true"><path d="M20 6c-3 4 3 6 0 10M28 6c-3 4 3 6 0 10" fill="none" stroke="#e76f00" strokeWidth="3" strokeLinecap="round"/><path d="M10 22h24l-3 14c-.4 2-2 3-4 3H17c-2 0-3.6-1-4-3L10 22z" fill="#5382a1"/><path d="M34 24h3a5 5 0 0 1 0 10h-4" fill="none" stroke="#5382a1" strokeWidth="3"/><ellipse cx="22" cy="43" rx="13" ry="2.4" fill="#e76f00"/></svg></span>
        </span>
      </div>
      <div className="orbit-ring orbit-ring-creative" aria-hidden="true">
        <span className="orbit-badge badge-capcut" style={{ '--a': '80deg' } as React.CSSProperties}>
          <span className="orbit-badge-inner" aria-label="CapCut">
            <svg viewBox="0 0 48 48" className="badge-logo" aria-hidden="true"><path d="M14 10l14 14L14 38V27l7-3-7-3V10z" fill="#fff"/><path d="M34 10L20 24l14 14V27l-7-3 7-3V10z" fill="#fff" opacity=".85"/></svg>
          </span>
        </span>
        <span className="orbit-badge badge-canva" style={{ '--a': '200deg' } as React.CSSProperties}>
          <span className="orbit-badge-inner"><svg viewBox="0 0 48 48" className="badge-logo" aria-hidden="true"><path d="M36 13c-3-4-8-6-12-5C15 10 9 18 10 27c1 8 7 13 14 13 6 0 11-4 13-10" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round"/><path d="M31 24c-2-2-5-3-8-2-4 1-6 5-5 9" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round"/></svg></span>
        </span>
        <span className="orbit-badge badge-davinci" style={{ '--a': '320deg' } as React.CSSProperties}>
          <span className="orbit-badge-inner"><svg viewBox="0 0 48 48" className="badge-logo" aria-hidden="true"><circle cx="24" cy="17" r="10" fill="#f26522" opacity=".92"/><circle cx="16" cy="30" r="10" fill="#00a9ce" opacity=".85"/><circle cx="32" cy="30" r="10" fill="#ec008c" opacity=".8"/><circle cx="24" cy="26" r="5" fill="#14161c"/></svg></span>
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
