import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial, Sparkles, Stars, TorusKnot } from '@react-three/drei';
import * as THREE from 'three';
import { AnimatePresence, motion } from 'framer-motion';
import ParticleWordCanvas from './ParticleWordCanvas';

type IntroProps = { onComplete: () => void };

const TITLE = 'ARADHY SINGHAL';
const TITLE_FONT = '900 176px "DM Sans", Arial, sans-serif';

function ParticleWord({ active, onFormed }: { active: boolean; onFormed: () => void }) {
  const points = useRef<THREE.Points>(null);
  const material = useRef<THREE.PointsMaterial>(null);
  const { camera, size } = useThree();
  const formed = useRef(false);

  const data = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 300;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return { positions: new Float32Array(0), starts: new Float32Array(0), colors: new Float32Array(0), scatter: new Float32Array(0), count: 0 };

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = TITLE_FONT;
    ctx.fillText(TITLE, 700, 150);

    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const targets: number[] = [];
    const step = size.width < 700 ? 4.0 : 3.15;
    const worldWidth = size.width < 700 ? 7.55 : 11.35;
    const worldHeight = worldWidth * (300 / 1400);
    for (let y = 20; y < 280; y += step) {
      for (let x = 12; x < 1388; x += step) {
        const idx = (y * canvas.width + x) * 4;
        if (pixels[idx + 3] > 100 && Math.random() > 0.025) {
          targets.push(((x - 700) / 1400) * worldWidth, -((y - 150) / 300) * worldHeight, 0);
        }
      }
    }

    const count = Math.min(targets.length / 3, size.width < 700 ? 5200 : 10800);
    const positions = new Float32Array(count * 3);
    const starts = new Float32Array(count * 3);
    const scatter = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const ice = new THREE.Color('#edf2ff');
    const blue = new THREE.Color('#6288ff');
    const cyan = new THREE.Color('#8ddcff');
    const lime = new THREE.Color('#b2d75b');

    for (let i = 0; i < count; i++) {
      const j = i * 3;
      positions[j] = targets[j];
      positions[j + 1] = targets[j + 1];
      positions[j + 2] = (Math.random() - 0.5) * 0.04;

      const angle = Math.random() * Math.PI * 2;
      const radius = 5.2 + Math.random() * 5.4;
      starts[j] = Math.cos(angle) * radius + (Math.random() - 0.5) * 4.0;
      starts[j + 1] = Math.sin(angle) * radius * 0.62 + (Math.random() - 0.5) * 3.0;
      starts[j + 2] = (Math.random() - 0.5) * 7.2;

      scatter[j] = starts[j] * 0.42 + (Math.random() - 0.5) * 1.8;
      scatter[j + 1] = starts[j + 1] * 0.42 + (Math.random() - 0.5) * 1.6;
      scatter[j + 2] = starts[j + 2] * 0.55;

      const mix = Math.random();
      const color = mix > 0.965 ? lime : mix > 0.76 ? cyan : ice.clone().lerp(blue, Math.random() * 0.52);
      colors[j] = color.r;
      colors[j + 1] = color.g;
      colors[j + 2] = color.b;
    }
    return { positions, starts, colors, scatter, count };
  }, [size.width]);

  const elapsed = useRef(0);
  const progress = useRef(0);
  const completeAt = useRef(0);
  const phaseJitter = useMemo(() => Float32Array.from({ length: data.count }, () => Math.random()), [data.count]);

  useEffect(() => {
    camera.position.set(0, 0, 10.2);
  }, [camera]);

  useFrame(({ pointer }, delta) => {
    elapsed.current += delta;
    const t = elapsed.current;
    const p = active ? THREE.MathUtils.clamp((t - 0.72) / 3.55, 0, 1) : 1;
    progress.current = p;

    const attr = points.current?.geometry.getAttribute('position') as THREE.BufferAttribute | undefined;
    if (attr) {
      const arr = attr.array as Float32Array;
      for (let i = 0; i < data.count; i++) {
        const j = i * 3;
        const local = THREE.MathUtils.clamp((p - phaseJitter[i] * 0.12) / 0.88, 0, 1);
        const eased = local * local * (3 - 2 * local);
        const flight = 1 - eased;
        const swirl = flight * flight;
        const pulse = Math.sin(t * 2.2 + phaseJitter[i] * 12) * 0.045 * flight;

        arr[j] = THREE.MathUtils.lerp(data.starts[j], data.positions[j], eased) + Math.sin(t * 0.9 + phaseJitter[i] * 10) * 0.18 * swirl;
        arr[j + 1] = THREE.MathUtils.lerp(data.starts[j + 1], data.positions[j + 1], eased) + Math.cos(t * 0.82 + phaseJitter[i] * 9) * 0.14 * swirl;
        arr[j + 2] = THREE.MathUtils.lerp(data.starts[j + 2], data.positions[j + 2], eased) + pulse;
      }
      attr.needsUpdate = true;
    }

    if (points.current) {
      const tilt = 1 - THREE.MathUtils.smoothstep(p, 0.78, 1);
      points.current.rotation.y = THREE.MathUtils.damp(points.current.rotation.y, pointer.x * 0.025 * tilt, 3, delta);
      points.current.rotation.x = THREE.MathUtils.damp(points.current.rotation.x, -pointer.y * 0.018 * tilt, 3, delta);
    }

    if (material.current) {
      const appear = THREE.MathUtils.smoothstep(t, 0.15, 0.95);
      material.current.opacity = appear * (0.78 + THREE.MathUtils.smoothstep(p, 0.7, 1) * 0.22);
      material.current.size = size.width < 700 ? 0.021 : 0.026;
    }

    if (p >= 1 && !formed.current) {
      formed.current = true;
      completeAt.current = t;
      onFormed();
    }
  });

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.starts.slice(), 3]} />
        <bufferAttribute attach="attributes-color" args={[data.colors, 3]} />
      </bufferGeometry>
      <pointsMaterial ref={material} vertexColors size={0.026} sizeAttenuation transparent opacity={0} depthWrite={false} depthTest={false} blending={THREE.AdditiveBlending} toneMapped={false} />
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
      world.current.rotation.y = THREE.MathUtils.damp(world.current.rotation.y, pointer.x * 0.11 + Math.sin(t * 0.12) * 0.2, 1.25, delta);
      world.current.rotation.x = THREE.MathUtils.damp(world.current.rotation.x, -pointer.y * 0.07 + Math.sin(t * 0.15) * 0.065, 1.25, delta);
      world.current.position.x = THREE.MathUtils.damp(world.current.position.x, pointer.x * 0.16, 1.4, delta);
      world.current.position.y = THREE.MathUtils.damp(world.current.position.y, pointer.y * 0.11, 1.4, delta);
    }
    if (inner.current) {
      inner.current.rotation.y += delta * 0.18;
      inner.current.position.y = Math.sin(t * 0.44) * 0.13;
    }
    if (core.current) {
      core.current.rotation.x += delta * 0.15;
      core.current.rotation.y += delta * 0.2;
    }
    if (rings.current) {
      rings.current.rotation.x = 0.84 + Math.sin(t * 0.2) * 0.11;
      rings.current.rotation.y = Math.cos(t * 0.14) * 0.18;
      rings.current.rotation.z += delta * 0.16;
    }
    if (belt.current) belt.current.rotation.z = -t * 0.115;
    if (planet.current) {
      planet.current.position.set(Math.cos(t * 0.2) * 4.35, Math.sin(t * 0.2) * 1.6, -1.5 + Math.sin(t * 0.15) * 0.48);
    }
    if (lightRig.current) {
      lightRig.current.rotation.y = t * 0.12;
      lightRig.current.rotation.x = Math.sin(t * 0.18) * 0.17;
    }
  });

  return (
    <>
      <color attach="background" args={['#010106']} />
      <fog attach="fog" args={['#01030a', 7, 24]} />
      <group ref={world}>
        <group ref={inner} position={[0, 0.1, -0.6]}>
          <Float speed={0.7} rotationIntensity={0.18} floatIntensity={0.22}>
            <mesh ref={core}>
              <icosahedronGeometry args={[1.15, 4]} />
              <MeshDistortMaterial color="#07143d" roughness={0.1} metalness={0.92} distort={0.3} speed={1.35} />
            </mesh>
            <mesh scale={1.012}>
              <icosahedronGeometry args={[1.15, 2]} />
              <meshBasicMaterial color="#6f8dff" wireframe transparent opacity={0.22} />
            </mesh>
          </Float>
          <group ref={rings}>
            <mesh rotation={[0.18, 0.2, 0.1]}>
              <torusGeometry args={[1.65, 0.02, 14, 260]} />
              <meshStandardMaterial color="#263d79" emissive="#101b4a" emissiveIntensity={0.55} metalness={0.98} roughness={0.11} />
            </mesh>
            <mesh rotation={[Math.PI * 0.5, 0.1, 0]}>
              <torusGeometry args={[2.02, 0.012, 10, 260]} />
              <meshStandardMaterial color="#345cff" emissive="#14296e" emissiveIntensity={0.7} metalness={0.96} roughness={0.12} />
            </mesh>
            <mesh rotation={[0.9, 0.4, 0.2]}>
              <torusGeometry args={[2.42, 0.008, 8, 260]} />
              <meshStandardMaterial color="#91a9ed" emissive="#253d85" emissiveIntensity={0.34} metalness={0.95} roughness={0.18} transparent opacity={0.42} />
            </mesh>
          </group>
          <TorusKnot args={[0.56, 0.014, 220, 10, 3, 5]} rotation={[1.2, 0.2, 0]}>
            <meshStandardMaterial color="#6f842d" emissive="#3f5514" emissiveIntensity={0.5} metalness={0.94} roughness={0.13} />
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
                <meshStandardMaterial color={i % 9 === 0 ? '#c7ee68' : '#7695e4'} emissive={i % 9 === 0 ? '#718a2c' : '#193b98'} emissiveIntensity={0.45} metalness={0.65} roughness={0.25} />
              </mesh>
            );
          })}
        </group>

        <mesh ref={planet} position={[4.3, 0, -1.5]}>
          <sphereGeometry args={[0.28, 48, 48]} />
          <meshStandardMaterial color="#809b38" emissive="#4d6420" emissiveIntensity={0.55} metalness={0.86} roughness={0.14} />
        </mesh>
        <mesh position={[-4.2, -1.8, -3]}>
          <sphereGeometry args={[0.48, 48, 48]} />
          <meshStandardMaterial color="#1738a5" emissive="#1738a5" emissiveIntensity={0.62} metalness={0.85} roughness={0.2} />
        </mesh>
        <group ref={lightRig}>
          <pointLight position={[5, 2, 4]} intensity={5} color="#315cff" distance={14} />
          <pointLight position={[-5, -1, 2]} intensity={4} color="#c7ee68" distance={12} />
        </group>
        <Sparkles count={520} scale={[17, 10, 14]} size={2.7} speed={0.62} opacity={0.8} color="#a8bdff" />
      </group>
      <Stars radius={48} depth={38} count={2300} factor={3.5} saturation={0.28} fade speed={0.68} />
    </>
  );
}

function Scene({ active, onFormed }: { active: boolean; onFormed: () => void }) {
  return (
    <>
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }} dpr={[1, 1.35]} gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}>
        <ambientLight intensity={0.18} />
        <directionalLight position={[4, 6, 6]} intensity={1.35} color="#9db5ff" />
        <pointLight position={[-4, -2, 4]} intensity={2.7} color="#173aaf" />
        <pointLight position={[3, 3, -4]} intensity={1.1} color="#788d35" />
        <Suspense fallback={null}>
          <DeepSpace />
          <Environment preset="night" />
        </Suspense>
      </Canvas>

    </>
  );
}

export default function PortfolioIntro({ onComplete }: IntroProps) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [wordFormed, setWordFormed] = useState(false);
  const done = useRef(false);
  const formedAt = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(media.matches);
    if (media.matches) {
      setProgress(100);
      setWordFormed(true);
      const immediateFinish = window.setTimeout(() => {
        if (done.current) return;
        done.current = true;
        setLeaving(true);
        window.setTimeout(onComplete, 450);
      }, 950);
      return () => window.clearTimeout(immediateFinish);
    }

    const start = performance.now();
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
      const elapsed = now - start;
      const assemble = Math.min(1, Math.max(0, (elapsed - 350) / 3550));
      const hold = wordFormed && formedAt.current !== null
        ? Math.min(1, Math.max(0, (now - formedAt.current - 650) / 1450))
        : 0;
      const total = Math.max(assemble * 76, hold * 24 + 76 * (wordFormed ? 1 : 0));
      setProgress(Math.round(Math.min(100, total)));

      if (wordFormed && formedAt.current !== null && now - formedAt.current > 2350) {
        finish();
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    const failsafe = window.setTimeout(finish, 9000);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(failsafe);
      window.clearTimeout(finishTimer);
    };
  }, [onComplete, wordFormed]);

  const handleWordFormed = () => {
    formedAt.current = performance.now();
    setWordFormed(true);
  };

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
        <motion.div className="intro-stage" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.018, filter: 'blur(10px)' }} transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }} aria-label="Portfolio introduction" role="region">
          <div className="intro-scene"><Scene active={!reduced} onFormed={handleWordFormed} /></div>
          <div className="intro-object-halo" aria-hidden="true" />
          <div className="intro-object-shadow" aria-hidden="true" />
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
            <div className="intro-object-index" aria-hidden="true"><span>OBJECT / 001</span><i /> ROTATING CORE IN MOTION</div>
            <motion.div className="intro-orbit-label" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.75 }}>
              <span>COMPUTER SCIENCE</span><i /><span>AI / ML EXPLORATION</span>
            </motion.div>

            <motion.div
              className={`intro-title-anchor ${reduced || wordFormed ? 'is-formed' : 'is-forming'}`}
              aria-label="Aradhy Singhal"
              initial={{ opacity: 1 }}
            >
              <ParticleWordCanvas active={!reduced} onFormed={handleWordFormed} />
              <motion.span
                className="intro-title-ghost"
                aria-hidden="true"
                animate={{ opacity: reduced ? 0.12 : wordFormed ? 0.18 : 0, filter: wordFormed || reduced ? 'blur(0px)' : 'blur(8px)', scale: wordFormed || reduced ? 1 : 0.985 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              >ARADHY SINGHAL</motion.span>
              <motion.span
                className="intro-title-outline"
                aria-hidden="true"
                initial={false}
                animate={{
                  opacity: reduced ? 1 : (wordFormed && formedAt.current !== null ? 1 : 0),
                  y: reduced || wordFormed ? 0 : 9,
                  filter: reduced || wordFormed ? 'blur(0px)' : 'blur(12px)'
                }}
                transition={{ delay: reduced ? 0 : 0.72, duration: reduced ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
              >ARADHY SINGHAL</motion.span>
              <motion.span className="intro-title-kicker" aria-hidden="true"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: wordFormed ? 1 : 0, y: wordFormed ? 0 : 8 }}
                transition={{ delay: 0.18, duration: 0.65 }}
              >ARADHY SINGHAL / 2026</motion.span>
            </motion.div>

            <motion.div className="intro-name-sub" initial={{ opacity: 0, y: 12 }} animate={{ opacity: wordFormed ? 1 : 0, y: wordFormed ? 0 : 12 }} transition={{ delay: 0.2, duration: 0.7 }}>
              <span>COMPUTER SCIENCE / AI &amp; ML</span><i /><span>DESIGNING THROUGH DOING</span>
            </motion.div>
            <motion.p className="intro-statement" initial={{ opacity: 0 }} animate={{ opacity: wordFormed ? 1 : 0 }} transition={{ delay: 0.42, duration: 0.75 }}>
              A student of code. A builder of ideas.
            </motion.p>
          </main>

          {!reduced && <div className="intro-scene-caption"><span>FIELD / 001</span><i /><span>PARTICLES IN FORMATION</span></div>}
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
