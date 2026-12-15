import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, ContactShadows, Stars } from '@react-three/drei';
import * as THREE from 'three';

function Crystal() {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.13;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12;
    }
    if (inner.current) inner.current.rotation.y -= delta * 0.22;
  });
  return (
    <group ref={group}>
      <Float speed={1.15} rotationIntensity={0.13} floatIntensity={0.35}>
        <mesh scale={1.18}>
          <icosahedronGeometry args={[1.25, 2]} />
          <MeshTransmissionMaterial backside samples={6} resolution={256} transmission={0.96} thickness={1.2} roughness={0.08} chromaticAberration={0.08} anisotropy={0.25} distortion={0.18} distortionScale={0.25} temporalDistortion={0.12} color="#c8ddff" />
        </mesh>
        <mesh ref={inner} scale={0.68}>
          <octahedronGeometry args={[1.35, 1]} />
          <meshStandardMaterial color="#b9d6ff" metalness={0.92} roughness={0.16} wireframe />
        </mesh>
        <mesh scale={1.82}>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshBasicMaterial color="#9dc6ff" wireframe transparent opacity={0.16} />
        </mesh>
      </Float>
    </group>
  );
}
function Scene() {
  return <>
    <color attach="background" args={['#05070d']} />
    <fog attach="fog" args={['#05070d', 5, 14]} />
    <ambientLight intensity={0.45} />
    <spotLight position={[4, 6, 5]} intensity={90} color="#b4d8ff" angle={0.52} penumbra={1} />
    <pointLight position={[-4, -2, 3]} intensity={35} color="#536dff" />
    <pointLight position={[2, 1, -4]} intensity={45} color="#d5e9ff" />
    <Stars radius={45} depth={24} count={1100} factor={2.2} saturation={0.15} fade speed={0.3} />
    <Crystal />
    <ContactShadows position={[0,-2.3,0]} opacity={0.52} scale={8} blur={2.8} far={4} />
    <Environment preset="night" />
  </>;
}
export default function VideoScene() {
  return <div className="video-scene" aria-label="An illuminated crystal suspended in a dark architectural space">
    <Canvas camera={{ position:[0,0.15,6.5], fov:38 }} dpr={[1,1.5]} gl={{ antialias:true, alpha:false }}>
      <Suspense fallback={null}><Scene /></Suspense>
    </Canvas>
    <div className="scene-grain" />
  </div>;
}
