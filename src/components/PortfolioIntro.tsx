import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial, Sparkles, Stars, Torus, TorusKnot } from '@react-three/drei';
import * as THREE from 'three';
import { AnimatePresence, motion } from 'framer-motion';

type IntroProps = { onComplete: () => void };

const TITLE = 'ARADHY';

function ParticleWord({ active }: { active: boolean }) {
  const points = useRef<THREE.Points>(null);
  const material = useRef<THREE.PointsMaterial>(null);
  const { camera, size } = useThree();
  const data = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 300;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return { positions: new Float32Array(0), starts: new Float32Array(0), colors: new Float32Array(0) };
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 238px Arial, Helvetica, sans-serif';
    ctx.fillText(TITLE, 700, 152);
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const targets: number[] = [];
    for (let y = 18; y < 282; y += 4) {
      for (let x = 20; x < 1380; x += 4) {
        const idx = (y * canvas.width + x) * 4;
        if (pixels[idx + 3] > 110 && Math.random() > 0.12) {
          targets.push(((x - 700) / 1400) * 8.5, -((y - 150) / 300) * 1.82, 0);
        }
      }
    }
    const count = Math.min(targets.length / 3, 6500);
    const positions = new Float32Array(count * 3);
    const starts = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const c1 = new THREE.Color('#dce6ff');
    const c2 = new THREE.Color('#6489ff');
    const lime = new THREE.Color('#c7ee68');
    for (let i = 0; i < count; i++) {
      const j = i * 3;
      positions[j] = targets[j]; positions[j + 1] = targets[j + 1]; positions[j + 2] = (Math.random() - 0.5) * 0.035;
      const angle = Math.random() * Math.PI * 2;
      const radius = 4.8 + Math.random() * 5.5;
      starts[j] = Math.cos(angle) * radius + (Math.random() - 0.5) * 3.8;
      starts[j + 1] = Math.sin(angle) * radius * 0.58 + (Math.random() - 0.5) * 2.2;
      starts[j + 2] = (Math.random() - 0.5) * 6.5;
      const color = i % 19 === 0 ? lime : c1.clone().lerp(c2, Math.random() * 0.58);
      colors[j] = color.r; colors[j + 1] = color.g; colors[j + 2] = color.b;
    }
    return { positions, starts, colors };
  }, []);
  const progress = useRef(0);
  const drift = useRef(0);

  useEffect(() => {
    camera.position.set(0, 0, 10.2);
  }, [camera]);

  useFrame(({ clock, pointer }, delta) => {
    const target = active ? 1 : 0;
    progress.current = THREE.MathUtils.damp(progress.current, target, active ? 1.45 : 0.8, delta);
    drift.current += delta;
    const p = progress.current;
    const attr = points.current?.geometry.getAttribute('position') as THREE.BufferAttribute | undefined;
    if (attr) {
      const arr = attr.array as Float32Array;
      for (let i = 0; i < arr.length; i += 3) {
        const phase = (i / 3) * 0.013;
        const gather = THREE.MathUtils.smoothstep(p, 0.02 + (Math.sin(phase) * 0.5 + 0.5) * 0.24, 0.82);
        const x = THREE.MathUtils.lerp(data.starts[i], data.positions[i], gather);
        const y = THREE.MathUtils.lerp(data.starts[i + 1], data.positions[i + 1], gather);
        const z = THREE.MathUtils.lerp(data.starts[i + 2], data.positions[i + 2], gather);
        const release = Math.max(0, p - 0.88) * 8;
        arr[i] = x + Math.sin(drift.current * 0.38 + phase) * (0.012 + release * 0.08);
        arr[i + 1] = y + Math.cos(drift.current * 0.32 + phase * 1.7) * (0.012 + release * 0.07);
        arr[i + 2] = z + Math.sin(drift.current * 0.55 + phase) * 0.018;
      }
      attr.needsUpdate = true;
    }
    if (points.current) {
      points.current.rotation.y = THREE.MathUtils.damp(points.current.rotation.y, pointer.x * 0.035, 2, delta);
      points.current.rotation.x = THREE.MathUtils.damp(points.current.rotation.x, -pointer.y * 0.025, 2, delta);
    }
    if (material.current) {
      material.current.opacity = 0.08 + THREE.MathUtils.smoothstep(p, 0.12, 0.72) * 0.92;
      material.current.size = size.width < 700 ? 0.018 : 0.022;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.starts.slice(), 3]} />
        <bufferAttribute attach="attributes-color" args={[data.colors, 3]} />
      </bufferGeometry>
      <pointsMaterial ref={material} vertexColors size={0.022} sizeAttenuation transparent opacity={0.1} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function DeepSpace() {
  const world = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const rings = useRef<THREE.Group>(null);
  const belt = useRef<THREE.Group>(null);
  const planet = useRef<THREE.Mesh>(null);
  const lightRig = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.elapsedTime;
    if (world.current) {
      world.current.rotation.y = THREE.MathUtils.damp(world.current.rotation.y, pointer.x * 0.09 + Math.sin(t * 0.09) * 0.16, 1.25, delta);
      world.current.rotation.x = THREE.MathUtils.damp(world.current.rotation.x, -pointer.y * 0.06 + Math.sin(t * 0.13) * 0.05, 1.25, delta);
      world.current.position.x = THREE.MathUtils.damp(world.current.position.x, pointer.x * 0.18, 1.4, delta);
      world.current.position.y = THREE.MathUtils.damp(world.current.position.y, pointer.y * 0.12, 1.4, delta);
    }
    if (inner.current) {
      inner.current.rotation.y += delta * 0.12;
      inner.current.position.y = Math.sin(t * 0.46) * 0.14;
    }
    if (core.current) { core.current.rotation.x += delta * 0.16; core.current.rotation.y += delta * 0.21; }
    if (rings.current) {
      rings.current.rotation.x = 0.84 + Math.sin(t * 0.2) * 0.12;
      rings.current.rotation.y = Math.cos(t * 0.14) * 0.2;
      rings.current.rotation.z += delta * 0.11;
    }
    if (belt.current) belt.current.rotation.z = -t * 0.075;
    if (planet.current) {
      planet.current.position.set(Math.cos(t * 0.2) * 4.4, Math.sin(t * 0.2) * 1.65, -1.5 + Math.sin(t * 0.15) * 0.5);
    }
    if (lightRig.current) {
      lightRig.current.rotation.y = t * 0.13;
      lightRig.current.rotation.x = Math.sin(t * 0.18) * 0.18;
    }
  });

  return (
    <>
      <color attach="background" args={['#050812']} />
      <fog attach="fog" args={['#070b19', 9, 28]} />
      <group ref={world}>
        <group ref={inner} position={[0, 0.1, -0.6]}>
          <Float speed={0.7} rotationIntensity={0.18} floatIntensity={0.22}>
            <mesh ref={core}>
              <icosahedronGeometry args={[1.15, 4]} />
              <MeshDistortMaterial color="#1237a6" roughness={0.14} metalness={0.84} distort={0.22} speed={1.15} />
            </mesh>
            <mesh scale={1.012}>
              <icosahedronGeometry args={[1.15, 2]} />
              <meshBasicMaterial color="#a8bdff" wireframe transparent opacity={0.16} />
            </mesh>
          </Float>
          <group ref={rings}>
            <mesh rotation={[0.18, 0.2, 0.1]}>
              <torusGeometry args={[1.65, 0.02, 14, 260]} />
              <meshStandardMaterial color="#dce6ff" metalness={0.94} roughness={0.14} />
            </mesh>
            <mesh rotation={[Math.PI * 0.5, 0.1, 0]}>
              <torusGeometry args={[2.02, 0.012, 10, 260]} />
              <meshStandardMaterial color="#426dff" metalness={0.88} roughness={0.18} />
            </mesh>
            <mesh rotation={[0.9, 0.4, 0.2]}>
              <torusGeometry args={[2.42, 0.008, 8, 260]} />
              <meshStandardMaterial color="#d3ddf7" metalness={0.82} roughness={0.24} transparent opacity={0.5} />
            </mesh>
          </group>
          <TorusKnot args={[0.56, 0.014, 220, 10, 3, 5]} rotation={[1.2, 0.2, 0]}>
            <meshStandardMaterial color="#c7ee68" emissive="#728f2c" emissiveIntensity={0.4} metalness={0.8} roughness={0.19} />
          </TorusKnot>
        </group>

        <group ref={belt}>
          {Array.from({ length: 58 }).map((_, i) => {
            const a = i / 58 * Math.PI * 2;
            const r = 3.0 + (i % 6) * 0.22;
            const z = Math.sin(a * 2.7) * 0.8;
            return (
              <mesh key={i} position={[Math.cos(a) * r, Math.sin(a) * r * 0.52, z]} rotation={[a * 0.5, a, a * 0.8]}>
                <octahedronGeometry args={[0.026 + (i % 5) * 0.016, 0]} />
                <meshStandardMaterial color={i % 9 === 0 ? '#c7ee68' : '#7695e4'} emissive={i % 9 === 0 ? '#718a2c' : '#193b98'} emissiveIntensity={0.5} metalness={0.65} roughness={0.25} />
              </mesh>
            );
          })}
        </group>

        <mesh ref={planet} position={[4.3, 0, -1.5]}>
          <sphereGeometry args={[0.28, 48, 48]} />
          <meshStandardMaterial color="#c7ee68" emissive="#91b43b" emissiveIntensity={0.8} metalness={0.72} roughness={0.18} />
        </mesh>
        <mesh position={[-4.2, -1.8, -3]}>
          <sphereGeometry args={[0.48, 48, 48]} />
          <meshStandardMaterial color="#1738a5" emissive="#1738a5" emissiveIntensity={0.65} metalness={0.85} roughness={0.2} />
        </mesh>

        <group ref={lightRig}>
          <pointLight position={[5, 2, 4]} intensity={5} color="#315cff" distance={14} />
          <pointLight position={[-5, -1, 2]} intensity={4} color="#c7ee68" distance={12} />
        </group>
        <Sparkles count={260} scale={[15, 9, 12]} size={2.3} speed={0.42} opacity={0.72} color="#b8c9ff" />
      </group>
      <Stars radius={45} depth={32} count={1500} factor={3} saturation={0.2} fade speed={0.55} />
    </>
  );
}

function Scene({ active }: { active: boolean }) {
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}>
      <ambientLight intensity={0.34} />
      <directionalLight position={[4, 6, 6]} intensity={2.1} color="#e6edff" />
      <pointLight position={[-4, -2, 4]} intensity={4.2} color="#315cff" />
      <pointLight position={[3, 3, -4]} intensity={2.4} color="#c7ee68" />
      <Suspense fallback={null}>
        <DeepSpace />
        <ParticleWord active={active} />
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
    const duration = media.matches ? 700 : 7600;
    const start = performance.now();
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
      setProgress(Math.round((1 - Math.pow(1 - raw, 1.8)) * 100));
      if (raw < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);
    const failsafe = window.setTimeout(finish, 9800);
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
          <div className="intro-scene"><Scene active={!reduced} /></div>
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
            <motion.div className="intro-orbit-label" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}>
              <span>COMPUTER SCIENCE</span><i /><span>AI / ML EXPLORATION</span>
            </motion.div>
            <div className="intro-title-anchor" aria-label="Aradhy">
              <span className="intro-title-ghost">ARADHY<span>.</span></span>
              <span className="intro-title-dot">.</span>
            </div>
            <motion.div className="intro-name-sub" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4, duration: 0.9 }}>
              SINGHAL <i /> DESIGNING THROUGH DOING
            </motion.div>
            <motion.p className="intro-statement" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.85, duration: 1 }}>
              A student of code. A builder of ideas.
            </motion.p>
          </main>

          {!reduced && <div className="intro-scene-caption">FIELD / 001 <i /> PARTICLES IN FORMATION</div>}
          {reduced && <div className="intro-reduced-mark">AS / 01</div>}

          <div className="intro-bottom">
            <div className="intro-progress-block">
              <div className="intro-progress-label"><span>FORMING THE EXPERIENCE</span><strong>{String(progress).padStart(2, '0')}<small>%</small></strong></div>
              <div className="intro-progress-track"><motion.span animate={{ width: `${progress}%` }} transition={{ ease: 'linear', duration: 0.12 }} /></div>
              <small>{progress < 30 ? 'GATHERING THE FIELD' : progress < 70 ? 'FORMING THE WORDMARK' : 'SYSTEMS ALIGNED'}</small>
            </div>
            <button className="intro-skip" onClick={enter}>SKIP INTRO <span>↗</span></button>
          </div>
          <div className="intro-corner-mark">FIELDNOTES / VOL. 01</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
