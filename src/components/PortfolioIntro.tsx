import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial, Sparkles, Stars, TorusKnot } from '@react-three/drei';
import * as THREE from 'three';
import { AnimatePresence, motion } from 'framer-motion';

type IntroProps = { onComplete: () => void };

function OrbitalWorld() {
  const world = useRef<THREE.Group>(null);
  const hero = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const rings = useRef<THREE.Group>(null);
  const shards = useRef<THREE.Group>(null);
  const planet = useRef<THREE.Mesh>(null);

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.elapsedTime;
    if (world.current) {
      world.current.rotation.y = THREE.MathUtils.damp(world.current.rotation.y, pointer.x * 0.07 + Math.sin(t * 0.075) * 0.12, 1.4, delta);
      world.current.rotation.x = THREE.MathUtils.damp(world.current.rotation.x, -pointer.y * 0.045 + Math.sin(t * 0.11) * 0.035, 1.4, delta);
    }
    if (hero.current) {
      hero.current.position.y = Math.sin(t * 0.42) * 0.1;
      hero.current.rotation.y += delta * 0.1;
    }
    if (core.current) {
      core.current.rotation.x += delta * 0.12;
      core.current.rotation.y += delta * 0.2;
    }
    if (rings.current) {
      rings.current.rotation.x = 0.78 + Math.sin(t * 0.16) * 0.09;
      rings.current.rotation.y = Math.cos(t * 0.12) * 0.12;
      rings.current.rotation.z += delta * 0.075;
    }
    if (shards.current) shards.current.rotation.z = -t * 0.055;
    if (planet.current) {
      planet.current.position.x = Math.cos(t * 0.24) * 3.05;
      planet.current.position.y = Math.sin(t * 0.24) * 1.05;
    }
  });

  return (
    <>
      <color attach="background" args={['#070A12']} />
      <fog attach="fog" args={['#070A12', 8, 22]} />
      <group ref={world}>
        <group ref={hero} position={[0, 0.05, 0]}>
          <Float speed={0.55} rotationIntensity={0.12} floatIntensity={0.18}>
            <mesh ref={core} castShadow>
              <icosahedronGeometry args={[0.82, 3]} />
              <MeshDistortMaterial color="#244bd5" roughness={0.17} metalness={0.78} distort={0.18} speed={0.8} />
            </mesh>
            <mesh scale={0.805}>
              <icosahedronGeometry args={[0.82, 2]} />
              <meshBasicMaterial color="#afc2ff" wireframe transparent opacity={0.18} />
            </mesh>
          </Float>
          <group ref={rings}>
            <mesh rotation={[0.22, 0.1, 0.14]}>
              <torusGeometry args={[1.36, 0.018, 12, 240]} />
              <meshStandardMaterial color="#cbd8ff" metalness={0.9} roughness={0.18} />
            </mesh>
            <mesh rotation={[Math.PI * 0.5, 0.2, 0]}>
              <torusGeometry args={[1.62, 0.009, 8, 240]} />
              <meshStandardMaterial color="#5278ff" metalness={0.85} roughness={0.22} />
            </mesh>
            <mesh rotation={[0.85, 0.2, 0.42]}>
              <torusGeometry args={[1.94, 0.006, 8, 240]} />
              <meshStandardMaterial color="#d8e0fa" metalness={0.82} roughness={0.24} transparent opacity={0.55} />
            </mesh>
          </group>
          <TorusKnot args={[0.42, 0.012, 180, 8, 2, 5]} rotation={[1.1, 0.3, 0]}>
            <meshStandardMaterial color="#c7ee68" emissive="#526b22" emissiveIntensity={0.32} metalness={0.75} roughness={0.22} />
          </TorusKnot>
        </group>

        <group ref={shards}>
          {Array.from({ length: 34 }).map((_, i) => {
            const a = (i / 34) * Math.PI * 2;
            const radius = 2.7 + (i % 5) * 0.23;
            const y = Math.sin(a * 2.2) * (0.55 + (i % 3) * 0.18);
            return (
              <mesh key={i} position={[Math.cos(a) * radius, y, Math.sin(a) * radius * 0.38]} rotation={[a * 0.4, a, a * 0.7]}>
                <octahedronGeometry args={[0.035 + (i % 4) * 0.018, 0]} />
                <meshStandardMaterial color={i % 7 === 0 ? '#c7ee68' : '#718bc9'} emissive={i % 7 === 0 ? '#718a2e' : '#152c66'} emissiveIntensity={0.3} metalness={0.7} roughness={0.28} />
              </mesh>
            );
          })}
        </group>

        <mesh ref={planet} position={[3, 0, -1.2]}>
          <sphereGeometry args={[0.17, 32, 32]} />
          <meshStandardMaterial color="#c7ee68" emissive="#8aa832" emissiveIntensity={0.65} metalness={0.55} roughness={0.2} />
        </mesh>
        <mesh position={[-3.25, -1.25, -2.2]}>
          <sphereGeometry args={[0.32, 32, 32]} />
          <meshStandardMaterial color="#315cff" emissive="#142e98" emissiveIntensity={0.55} metalness={0.7} roughness={0.24} />
        </mesh>
        <Sparkles count={180} scale={[11, 7, 9]} size={2.1} speed={0.24} opacity={0.52} color="#a8bcff" />
      </group>
      <Stars radius={34} depth={22} count={900} factor={2.2} saturation={0.15} fade speed={0.35} />
    </>
  );
}

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 9], fov: 44 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}>
      <ambientLight intensity={0.42} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} color="#e3eaff" />
      <pointLight position={[-4, -2, 4]} intensity={4.5} color="#315cff" />
      <pointLight position={[3, 3, -3]} intensity={2.1} color="#c7ee68" />
      <Suspense fallback={null}>
        <OrbitalWorld />
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}

export default function PortfolioIntro({ onComplete }: IntroProps) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [reduced, setReduced] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(media.matches);
    const start = performance.now();
    const duration = media.matches ? 650 : 5200;
    let frame = 0;
    let finishTimer = 0;
    const finish = () => {
      if (done.current) return;
      done.current = true;
      setProgress(100);
      setLeaving(true);
      finishTimer = window.setTimeout(onComplete, 950);
    };
    const tick = (now: number) => {
      const raw = Math.min(1, (now - start) / duration);
      setProgress(Math.round((1 - Math.pow(1 - raw, 2.2)) * 100));
      if (raw < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);
    const failsafe = window.setTimeout(finish, 7200);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(failsafe);
      window.clearTimeout(finishTimer);
    };
  }, [onComplete]);

  const enter = () => {
    if (done.current) return;
    done.current = true;
    setProgress(100);
    setLeaving(true);
    window.setTimeout(onComplete, 820);
  };

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div className="intro-stage" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.025, filter: 'blur(12px)' }} transition={{ duration: 0.82, ease: [0.76, 0, 0.24, 1] }} aria-label="Portfolio introduction" role="region">
          <div className="intro-scene"><Scene /></div>
          <div className="intro-atmosphere" />
          <div className="intro-vignette" />
          <div className="intro-grain" />
          <header className="intro-topline">
            <span className="intro-brand"><i /> AS / FIELDNOTES</span>
            <span>INDEPENDENT DIGITAL SPACE <b>·</b> 2026</span>
          </header>

          <div className="intro-side intro-side-left"><span>OBJECT STUDY / 001</span><i /><span>ARADHY SINGHAL</span></div>
          <div className="intro-side intro-side-right"><span>CURIOUS BY NATURE</span><i /><span>BUILT TO EXPLORE</span></div>

          <main className="intro-center">
            <motion.div className="intro-orbit-label" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }}>
              <span>COMPUTER SCIENCE</span><i /><span>AI / ML EXPLORATION</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 42, filter: 'blur(18px)', letterSpacing: '0.02em' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)', letterSpacing: '-0.105em' }} transition={{ delay: 0.7, duration: 1.35, ease: [0.16, 1, 0.3, 1] }}>
              ARADHY<span>.</span>
            </motion.h1>
            <motion.div className="intro-name-sub" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, duration: 0.9 }}>
              SINGHAL <i /> DESIGNING THROUGH DOING
            </motion.div>
            <motion.p className="intro-statement" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.75, duration: 1 }}>
              A student of code. A builder of ideas.
            </motion.p>
          </main>

          {!reduced && <div className="intro-scene-caption">FIELD / 001 <i /> A SYSTEM IN MOTION</div>}
          {reduced && <div className="intro-reduced-mark">AS / 01</div>}

          <div className="intro-bottom">
            <div className="intro-progress-block">
              <div className="intro-progress-label"><span>ENTERING THE EXPERIENCE</span><strong>{String(progress).padStart(2, '0')}<small>%</small></strong></div>
              <div className="intro-progress-track"><motion.span animate={{ width: `${progress}%` }} transition={{ ease: 'linear', duration: 0.12 }} /></div>
              <small>{progress < 35 ? 'ESTABLISHING THE FIELD' : progress < 72 ? 'ORBITAL SYSTEMS ONLINE' : 'READY TO EXPLORE'}</small>
            </div>
            <button className="intro-skip" onClick={enter}>SKIP INTRO <span>↗</span></button>
          </div>
          <div className="intro-corner-mark">FIELDNOTES / VOL. 01</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
