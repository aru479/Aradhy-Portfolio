import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { AnimatePresence, motion } from 'framer-motion';

type IntroProps = { onComplete: () => void };

function OrbitalInstrument() {
  const rig = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const rings = useRef<THREE.Group>(null);
  const satellites = useRef<THREE.Group>(null);
  const needle = useRef<THREE.Mesh>(null);

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.elapsedTime;
    if (rig.current) {
      rig.current.rotation.y += delta * 0.075;
      rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, pointer.y * 0.12 + Math.sin(t * 0.19) * 0.045, 2.2, delta);
      rig.current.rotation.z = THREE.MathUtils.damp(rig.current.rotation.z, -pointer.x * 0.1, 2.2, delta);
    }
    if (core.current) {
      core.current.rotation.x += delta * 0.12;
      core.current.rotation.y += delta * 0.19;
    }
    if (rings.current) {
      rings.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.22) * 0.08;
      rings.current.rotation.y = Math.cos(t * 0.16) * 0.1;
      rings.current.rotation.z += delta * 0.085;
    }
    if (satellites.current) satellites.current.rotation.z = -t * 0.105;
    if (needle.current) needle.current.rotation.y = Math.sin(t * 0.5) * 0.25;
  });

  return (
    <group ref={rig}>
      <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.18}>
        <mesh ref={core} castShadow>
          <icosahedronGeometry args={[0.78, 2]} />
          <MeshDistortMaterial color="#254ee8" roughness={0.2} metalness={0.7} distort={0.12} speed={1.1} />
        </mesh>
        <mesh scale={0.79}>
          <icosahedronGeometry args={[0.78, 2]} />
          <meshBasicMaterial color="#a8bcff" wireframe transparent opacity={0.13} />
        </mesh>
      </Float>

      <group ref={rings}>
        <mesh rotation={[0.1, 0, 0]}>
          <torusGeometry args={[1.34, 0.014, 10, 240]} />
          <meshStandardMaterial color="#d9e2ff" metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh rotation={[Math.PI * 0.5, 0.2, 0]}>
          <torusGeometry args={[1.57, 0.009, 8, 240]} />
          <meshStandardMaterial color="#557cff" metalness={0.75} roughness={0.26} />
        </mesh>
        <mesh rotation={[0.6, 0.2, 0.4]}>
          <torusGeometry args={[1.83, 0.006, 8, 240]} />
          <meshStandardMaterial color="#b4c5ff" metalness={0.8} roughness={0.28} transparent opacity={0.55} />
        </mesh>
      </group>

      <group ref={satellites}>
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * Math.PI * 2;
          const radius = i % 2 ? 2.02 : 1.9;
          return (
            <group key={i} position={[Math.cos(a) * radius, Math.sin(a) * 0.8, Math.sin(a) * 0.7]}>
              <RoundedBox args={[0.105, 0.3, 0.1]} radius={0.025} smoothness={3} rotation={[0, 0, a]}>
                <meshStandardMaterial color={i % 3 === 0 ? '#c7ee68' : '#b7c5e6'} metalness={0.72} roughness={0.24} />
              </RoundedBox>
            </group>
          );
        })}
      </group>

      <mesh ref={needle} position={[0, 2.18, 0]}>
        <octahedronGeometry args={[0.09, 0]} />
        <meshStandardMaterial color="#d6f078" emissive="#8aa832" emissiveIntensity={0.5} metalness={0.4} />
      </mesh>
      <Sparkles count={54} scale={5.6} size={1.6} speed={0.16} opacity={0.42} color="#a9beff" />
    </group>
  );
}

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 7.2], fov: 36 }} dpr={[1, 1.4]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
      <ambientLight intensity={0.48} />
      <directionalLight position={[4, 5, 6]} intensity={2.4} color="#e3eaff" />
      <pointLight position={[-3, -2, 3]} intensity={3.2} color="#315cff" />
      <pointLight position={[3, 2, -2]} intensity={1.5} color="#d3eb70" />
      <Suspense fallback={null}>
        <OrbitalInstrument />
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
    const duration = media.matches ? 550 : 3150;
    let frame = 0;
    let finishTimer = 0;
    const finish = () => {
      if (done.current) return;
      done.current = true;
      setProgress(100);
      setLeaving(true);
      finishTimer = window.setTimeout(onComplete, 900);
    };
    const tick = (now: number) => {
      const raw = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - raw, 3);
      setProgress(Math.round(eased * 100));
      if (raw < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);
    const failsafe = window.setTimeout(finish, 5600);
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
    window.setTimeout(onComplete, 780);
  };

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          className="intro-stage"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.018, filter: 'blur(14px)' }}
          transition={{ duration: 0.88, ease: [0.76, 0, 0.24, 1] }}
          aria-label="Portfolio introduction"
          role="region"
        >
          <div className="intro-atmosphere" />
          <div className="intro-grid" />
          <div className="intro-vignette" />
          <header className="intro-topline"><span className="intro-brand"><i /> AS / FIELDNOTES</span><span>INDEPENDENT DIGITAL SPACE <b>·</b> 2026</span></header>

          <div className="intro-side intro-side-left"><span>OBJECT STUDY / 001</span><i /><span>ARADHY SINGHAL</span></div>
          <div className="intro-side intro-side-right"><span>CURIOUS BY NATURE</span><i /><span>BUILT TO EXPLORE</span></div>

          <motion.div className="intro-object" initial={{ opacity: 0, scale: 0.62, rotate: -14, y: 38 }} animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }} transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}>
            {!reduced && <Scene />}
            {reduced && <div className="intro-static-orb"><span>AS</span></div>}
            <span className="intro-crosshair crosshair-a" /><span className="intro-crosshair crosshair-b" />
          </motion.div>

          <div className="intro-title-wrap">
            <motion.div className="intro-kicker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.7 }}>
              <span>COMPUTER SCIENCE</span><i /><span>AI / ML EXPLORATION</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 38, filter: 'blur(15px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 0.82, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>ARADHY<span>.</span></motion.h1>
            <motion.div className="intro-subtitle" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, duration: 0.75 }}>SINGHAL <i /> DESIGNING THROUGH DOING</motion.div>
          </div>

          <div className="intro-bottom">
            <div className="intro-progress-block">
              <div className="intro-progress-label"><span>PREPARING YOUR EXPERIENCE</span><strong>{String(progress).padStart(2, '0')}<small>%</small></strong></div>
              <div className="intro-progress-track"><motion.span animate={{ width: `${progress}%` }} transition={{ ease: 'linear', duration: 0.12 }} /></div>
              <small>{progress < 28 ? 'MAPPING THE SPACE' : progress < 68 ? 'ASSEMBLING THE INSTRUMENT' : 'READY WHEN YOU ARE'}</small>
            </div>
            <button className="intro-skip" onClick={enter}>ENTER PORTFOLIO <span>↗</span></button>
          </div>
          <div className="intro-corner-mark">FIELDNOTES / VOL. 01</div>
          <div className="intro-bottom-center">A STUDENT OF CODE. A BUILDER OF IDEAS.</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
