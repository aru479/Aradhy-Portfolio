import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { AnimatePresence, motion } from 'framer-motion';

type IntroProps = { onComplete: () => void };

function OrbitalInstrument() {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const shard = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y += delta * 0.12;
      group.current.rotation.x = Math.sin(t * 0.22) * 0.12;
    }
    if (core.current) {
      core.current.rotation.x += delta * 0.22;
      core.current.rotation.y += delta * 0.32;
    }
    if (ringA.current) {
      ringA.current.rotation.x = Math.PI * 0.35 + Math.sin(t * 0.25) * 0.12;
      ringA.current.rotation.z += delta * 0.16;
    }
    if (ringB.current) {
      ringB.current.rotation.y = Math.PI * 0.5 + Math.cos(t * 0.2) * 0.12;
      ringB.current.rotation.z -= delta * 0.12;
    }
    if (shard.current) {
      shard.current.rotation.z = -t * 0.18;
      shard.current.position.y = Math.sin(t * 0.7) * 0.12;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.28}>
        <mesh ref={core} castShadow>
          <icosahedronGeometry args={[0.86, 1]} />
          <MeshDistortMaterial color="#315bdc" roughness={0.22} metalness={0.58} distort={0.18} speed={1.5} />
        </mesh>
        <mesh scale={0.72}>
          <icosahedronGeometry args={[0.86, 1]} />
          <meshBasicMaterial color="#91aaff" wireframe transparent opacity={0.24} />
        </mesh>
      </Float>
      <mesh ref={ringA}>
        <torusGeometry args={[1.48, 0.012, 10, 180]} />
        <meshStandardMaterial color="#a7ba55" metalness={0.72} roughness={0.28} />
      </mesh>
      <mesh ref={ringB}>
        <torusGeometry args={[1.78, 0.008, 8, 180]} />
        <meshStandardMaterial color="#315bdc" metalness={0.68} roughness={0.3} />
      </mesh>
      <group ref={shard}>
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <group key={i} position={[Math.cos(a) * 2.12, Math.sin(a) * 0.72, Math.sin(a) * 0.75]}>
              <RoundedBox args={[0.16, 0.48, 0.13]} radius={0.035} smoothness={3} rotation={[0, 0, a]}>
                <meshStandardMaterial color={i % 2 ? '#d7f36a' : '#d8dfef'} metalness={0.42} roughness={0.32} />
              </RoundedBox>
            </group>
          );
        })}
      </group>
      <Sparkles count={70} scale={5.8} size={2.2} speed={0.22} opacity={0.55} color="#8aa5ff" />
    </group>
  );
}

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 7.2], fov: 36 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={1.2} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} color="#fff4d7" />
      <pointLight position={[-4, -2, 3]} intensity={3} color="#315bdc" />
      <pointLight position={[3, 2, -2]} intensity={2.2} color="#d7f36a" />
      <Suspense fallback={null}>
        <OrbitalInstrument />
        <Environment preset="studio" />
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
    const duration = media.matches ? 650 : 2850;
    let frame = 0;
    let finishTimer = 0;
    const finish = () => {
      if (done.current) return;
      done.current = true;
      setProgress(100);
      setLeaving(true);
      finishTimer = window.setTimeout(onComplete, 820);
    };
    const tick = (now: number) => {
      const raw = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - raw, 3);
      setProgress(Math.round(eased * 100));
      if (raw < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);
    // A broken or stalled WebGL context must never block the portfolio.
    const failsafe = window.setTimeout(finish, 5200);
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
    window.setTimeout(onComplete, 720);
  };

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          className="intro-stage"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.025, filter: 'blur(10px)' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          aria-label="Portfolio introduction"
          role="region"
        >
          <div className="intro-grain" />
          <div className="intro-topline"><span>AS / FIELDNOTES</span><span>AN INDEPENDENT DIGITAL SPACE · 2026</span></div>
          <div className="intro-index intro-index-left">OBJECT STUDY<br/>NO. 001 — AS</div>
          <div className="intro-index intro-index-right">CURIOUS BY NATURE<br/>BUILT TO EXPLORE</div>

          <motion.div className="intro-object" initial={{ opacity: 0, scale: 0.72, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}>
            {!reduced && <Scene />}
            {reduced && <div className="intro-static-orb"><span>AS</span></div>}
            <div className="intro-object-crosshair crosshair-a" />
            <div className="intro-object-crosshair crosshair-b" />
          </motion.div>

          <div className="intro-title-wrap">
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, duration: .7 }}>A STUDENT OF CODE. A BUILDER OF IDEAS.</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: .55, duration: 1, ease: [0.16, 1, 0.3, 1] }}>ARADHY<span>.</span></motion.h1>
            <motion.div className="intro-subtitle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: .8 }}>SINGHAL <i /> DESIGNING THROUGH DOING</motion.div>
          </div>

          <div className="intro-bottom">
            <div className="intro-progress-block">
              <div className="intro-progress-label"><span>INITIALISING EXPERIENCE</span><strong>{String(progress).padStart(2, '0')}%</strong></div>
              <div className="intro-progress-track"><motion.span animate={{ width: `${progress}%` }} transition={{ ease: 'linear', duration: .12 }} /></div>
              <small>{progress < 34 ? 'CALIBRATING THE SPACE' : progress < 72 ? 'ASSEMBLING IDEAS INTO FORM' : 'READY TO EXPLORE'}</small>
            </div>
            <button className="intro-skip" onClick={enter}>SKIP INTRO <span>↗</span></button>
          </div>
          <div className="intro-corner-mark">FIELDNOTES / VOL. 01</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
