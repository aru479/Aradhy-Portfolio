import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles, Stars, TorusKnot } from '@react-three/drei';
import * as THREE from 'three';

function DeepSpace() {
  const frameClock = useRef(0);
  const world = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const rings = useRef<THREE.Group>(null);
  const belt = useRef<THREE.Group>(null);
  const planet = useRef<THREE.Mesh>(null);
  const lightRig = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }, delta) => {
    frameClock.current += delta;
    if (frameClock.current < 1 / 30) return;
    const frameDelta = Math.min(frameClock.current, 0.05);
    frameClock.current = 0;
    const t = clock.elapsedTime;
    if (world.current) {
      world.current.rotation.y = THREE.MathUtils.damp(world.current.rotation.y, pointer.x * 0.11 + Math.sin(t * 0.12) * 0.2, 1.25, delta);
      world.current.rotation.x = THREE.MathUtils.damp(world.current.rotation.x, -pointer.y * 0.07 + Math.sin(t * 0.15) * 0.065, 1.25, delta);
      world.current.position.x = THREE.MathUtils.damp(world.current.position.x, pointer.x * 0.16, 1.4, delta);
      world.current.position.y = THREE.MathUtils.damp(world.current.position.y, pointer.y * 0.11, 1.4, delta);
    }
    if (inner.current) {
      inner.current.rotation.y += frameDelta * 0.18;
      inner.current.position.y = Math.sin(t * 0.44) * 0.13;
    }
    if (core.current) {
      core.current.rotation.x += frameDelta * 0.15;
      core.current.rotation.y += frameDelta * 0.2;
    }
    if (rings.current) {
      rings.current.rotation.x = 0.84 + Math.sin(t * 0.2) * 0.11;
      rings.current.rotation.y = Math.cos(t * 0.14) * 0.18;
      rings.current.rotation.z += frameDelta * 0.16;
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
          <Float speed={0.55} rotationIntensity={0.12} floatIntensity={0.16}>
            <mesh ref={core}>
              <icosahedronGeometry args={[1.15, 2]} />
              <MeshDistortMaterial color="#07143d" roughness={0.1} metalness={0.92} distort={0.3} speed={1.35} />
            </mesh>
            <mesh scale={1.012}>
              <icosahedronGeometry args={[1.15, 2]} />
              <meshBasicMaterial color="#6f8dff" wireframe transparent opacity={0.22} />
            </mesh>
          </Float>
          <group ref={rings}>
            <mesh rotation={[0.18, 0.2, 0.1]}>
              <torusGeometry args={[1.65, 0.02, 8, 128]} />
              <meshStandardMaterial color="#263d79" emissive="#101b4a" emissiveIntensity={0.55} metalness={0.98} roughness={0.11} />
            </mesh>
            <mesh rotation={[Math.PI * 0.5, 0.1, 0]}>
              <torusGeometry args={[2.02, 0.012, 8, 128]} />
              <meshStandardMaterial color="#345cff" emissive="#14296e" emissiveIntensity={0.7} metalness={0.96} roughness={0.12} />
            </mesh>
            <mesh rotation={[0.9, 0.4, 0.2]}>
              <torusGeometry args={[2.42, 0.008, 6, 128]} />
              <meshStandardMaterial color="#91a9ed" emissive="#253d85" emissiveIntensity={0.34} metalness={0.95} roughness={0.18} transparent opacity={0.42} />
            </mesh>
          </group>
          <TorusKnot args={[0.56, 0.014, 96, 6, 3, 5]} rotation={[1.2, 0.2, 0]}>
            <meshStandardMaterial color="#6f842d" emissive="#3f5514" emissiveIntensity={0.5} metalness={0.94} roughness={0.13} />
          </TorusKnot>
        </group>

        <group ref={belt}>
          {Array.from({ length: 34 }).map((_, i) => {
            const a = i / 34 * Math.PI * 2;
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
          <sphereGeometry args={[0.28, 24, 24]} />
          <meshStandardMaterial color="#809b38" emissive="#4d6420" emissiveIntensity={0.55} metalness={0.86} roughness={0.14} />
        </mesh>
        <mesh position={[-4.2, -1.8, -3]}>
          <sphereGeometry args={[0.48, 24, 24]} />
          <meshStandardMaterial color="#1738a5" emissive="#1738a5" emissiveIntensity={0.62} metalness={0.85} roughness={0.2} />
        </mesh>
        <group ref={lightRig}>
          <pointLight position={[5, 2, 4]} intensity={5} color="#315cff" distance={14} />
          <pointLight position={[-5, -1, 2]} intensity={4} color="#c7ee68" distance={12} />
        </group>
        <Sparkles count={220} scale={[17, 10, 14]} size={2.2} speed={0.42} opacity={0.68} color="#a8bdff" />
      </group>
      <Stars radius={48} depth={38} count={900} factor={3.0} saturation={0.2} fade speed={0.38} />
    </>
  );
}

export default function RevolvingScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 45 }}
      dpr={[0.65, 0.85]}
      gl={{ antialias: false, alpha: false, powerPreference: 'low-power', stencil: false, depth: true }}
      frameloop="always"
    >
      <ambientLight intensity={0.18} />
      <directionalLight position={[4, 6, 6]} intensity={1.35} color="#9db5ff" />
      <pointLight position={[-4, -2, 4]} intensity={2.7} color="#173aaf" />
      <pointLight position={[3, 3, -4]} intensity={1.1} color="#788d35" />
      <DeepSpace />
    </Canvas>
  );
}
