import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Interactive Geometric Neural Core
function NeuralCore({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const wireframeRef = useRef<THREE.Mesh>(null!);
  const outerRingRef = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.3;
      meshRef.current.rotation.y += delta * 0.4;
      // Gentle mouse tracking
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, mouse.current.x * 0.5, 0.05);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, mouse.current.y * 0.5, 0.05);
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.x -= delta * 0.2;
      wireframeRef.current.rotation.y += delta * 0.25;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.15;
      outerRingRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group>
      {/* Outer floating orbital ring */}
      <group ref={outerRingRef}>
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[2.5, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#3B82F6"
            emissive="#1D4ED8"
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.8}
            transparent
            opacity={0.7}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
          <torusGeometry args={[2.9, 0.015, 16, 100]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#6D28D9"
            emissiveIntensity={0.5}
            roughness={0.3}
            metalness={0.7}
            transparent
            opacity={0.5}
          />
        </mesh>
      </group>

      {/* Main Icosahedron Core */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
        <mesh ref={meshRef} scale={1.4}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshDistortMaterial
            color="#2563EB"
            emissive="#1E3A8A"
            emissiveIntensity={0.3}
            roughness={0.2}
            metalness={0.9}
            distort={0.25}
            speed={2}
          />
        </mesh>

        {/* Outer subtle wireframe overlay */}
        <mesh ref={wireframeRef} scale={1.75}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial
            color="#93C5FD"
            wireframe
            transparent
            opacity={0.35}
            roughness={0.1}
          />
        </mesh>
      </Float>
    </group>
  );
}

// Particle Constellation Cloud
function ParticleField({ count = 180 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null!);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const color1 = new THREE.Color('#3B82F6');
    const color2 = new THREE.Color('#8B5CF6');
    const color3 = new THREE.Color('#60A5FA');

    for (let i = 0; i < count; i++) {
      // Sphere distribution
      const r = 3.5 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const mixed = Math.random() > 0.5 ? (Math.random() > 0.5 ? color1 : color2) : color3;
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.05;
      pointsRef.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

export function Scene3D() {
  const mouse = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    mouse.current = { x, y };
  };

  return (
    <div 
      onPointerMove={handlePointerMove}
      className="w-full h-full min-h-[380px] lg:min-h-[500px] relative cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D Neural Geometric Core"
    >
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#FFFFFF" />
        <pointLight position={[-10, -5, -5]} intensity={2} color="#3B82F6" />
        <pointLight position={[5, -5, 5]} intensity={2.5} color="#8B5CF6" />
        <pointLight position={[0, 8, 2]} intensity={1.8} color="#60A5FA" />

        <NeuralCore mouse={mouse} />
        <ParticleField count={140} />
      </Canvas>

      {/* Floating 3D Badge / Hint */}
      <div className="absolute bottom-4 right-4 pointer-events-none">
        <div className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-white/70 dark:bg-stone-900/70 backdrop-blur-md border border-stone-200 dark:border-stone-800 text-stone-500 dark:text-stone-400 flex items-center gap-1.5 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Interactive 3D Neural Core</span>
        </div>
      </div>
    </div>
  );
}

export default Scene3D;
