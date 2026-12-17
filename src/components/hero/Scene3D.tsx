import React, { useMemo, useRef } from 'react';
import { Canvas, ThreeEvent, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

const blockColors = ['#6FAE77', '#78B87F', '#4E9468', '#A2C989', '#C4A77B'];

function Block({ position, color, size = 1 }: { position: [number, number, number]; color: string; size?: number }) {
  return <mesh position={position} castShadow receiveShadow><boxGeometry args={[size, size, size]} /><meshStandardMaterial color={color} roughness={0.9} /></mesh>;
}

function Tree({ position }: { position: [number, number, number] }) {
  return <group position={position}>
    <Block position={[0, .45, 0]} color="#79543B" size={.4} />
    <Block position={[0, 1.1, 0]} color="#37865E" size={1.25} />
    <Block position={[-.3, 1.45, .1]} color="#4A9B6E" size={.75} />
    <Block position={[.28, 1.48, -.08]} color="#2F7955" size={.7} />
  </group>;
}

function BlockWorld({ active, onSelect }: { active: string | null; onSelect: (id: string) => void }) {
  const island = useRef<THREE.Group>(null!);
  const avatar = useRef<THREE.Group>(null!);
  const tiles = useMemo(() => Array.from({ length: 45 }, (_, i) => {
    const x = (i % 9) - 4;
    const z = Math.floor(i / 9) - 2;
    return { x, z, color: blockColors[(i * 7 + 3) % blockColors.length] };
  }), []);

  useFrame((state) => {
    if (island.current) {
      island.current.rotation.y = Math.sin(state.clock.elapsedTime * .12) * .035;
      island.current.position.y = Math.sin(state.clock.elapsedTime * .5) * .06;
    }
    if (avatar.current) {
      avatar.current.position.y = .15 + Math.sin(state.clock.elapsedTime * 2.1) * .045;
      avatar.current.rotation.y = Math.sin(state.clock.elapsedTime * .6) * .12;
    }
  });

  const choose = (id: string) => (event: ThreeEvent<MouseEvent>) => { event.stopPropagation(); onSelect(id); };

  return <>
    <color attach="background" args={['#A8C9E8']} />
    <fog attach="fog" args={['#B9D4ED', 12, 27]} />
    <ambientLight intensity={1.35} />
    <hemisphereLight args={['#DDEEFF', '#667F67', .85]} />
    <directionalLight position={[7, 12, 8]} intensity={2.2} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
    <Stars radius={32} depth={20} count={280} factor={2} saturation={0} fade speed={.2} />
    <Float speed={.6} rotationIntensity={.025} floatIntensity={.1}>
      <group ref={island}>
        <Block position={[0, -.35, 0]} size={9.2} color="#6FAD73" />
        <Block position={[0, -1.05, 0]} size={8.7} color="#987052" />
        <Block position={[0, -1.65, 0]} size={7.6} color="#6F513B" />
        {tiles.map((tile, i) => <Block key={i} position={[tile.x, .12, tile.z]} size={1.01} color={tile.color} />)}
        {[-3.35, 3.35].map((x) => [-3.1, 3.1].map((z) => <Tree key={x + ':' + z} position={[x, .1, z]} />))}
        <group position={[-3.05, .25, -.2]} onClick={choose('microgrid')} onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}>
          <Block position={[0, .35, 0]} color="#314C70" size={1.28} />
          <Block position={[0, 1.08, 0]} color="#78B9F2" size={.78} />
          <Block position={[0, 1.62, 0]} color="#3D6798" size={.36} />
          <Block position={[-.55, .8, 0]} color="#B5E1FF" size={.22} />
          <Block position={[.55, .8, 0]} color="#B5E1FF" size={.22} />
        </group>
        <group position={[3.05, .25, -.2]} onClick={choose('roamnet')} onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}>
          <Block position={[0, .38, 0]} color="#8B6445" size={1.3} />
          <Block position={[0, 1.1, 0]} color="#E6A45F" size={.85} />
          <Block position={[0, 1.67, 0]} color="#B87843" size={.36} />
          <Block position={[-.55, .82, 0]} color="#FFE0A6" size={.22} />
          <Block position={[.55, .82, 0]} color="#FFE0A6" size={.22} />
        </group>
        <group position={[0, .2, -3.25]} onClick={choose('lab')} onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}>
          <Block position={[0, .42, 0]} color="#615689" size={1.3} />
          <Block position={[0, 1.14, 0]} color="#B49CEB" size={.82} />
          <Block position={[0, 1.68, 0]} color="#7B69B4" size={.35} />
        </group>
        <Tree position={[-3.25, .1, 2.6]} /><Tree position={[3.25, .1, 2.6]} />
        {[-2.3, 2.3].map((x) => <group key={x} position={[x, .2, 1.4]}><Block position={[0, .45, 0]} color="#6D6251" size={.15} /><Block position={[0, .85, 0]} color="#FFDB88" size={.28} /></group>)}
        {Array.from({ length: 5 }, (_, i) => <Block key={i} position={[-2 + i, -2.15, 0]} size={1.1} color="#76543E" />)}
      </group>
    </Float>
    <group ref={avatar} position={[0, .15, 1.55]}>
      <Block position={[0, .42, 0]} color="#263B5A" size={.38} />
      <Block position={[0, .82, 0]} color="#D6A47E" size={.3} />
      <Block position={[0, 1.07, 0]} color="#263246" size={.3} />
      <Block position={[-.11, .08, 0]} color="#4F6EA1" size={.17} />
      <Block position={[.11, .08, 0]} color="#4F6EA1" size={.17} />
    </group>
    {active && <mesh position={[active === 'microgrid' ? -3.05 : active === 'roamnet' ? 3.05 : 0, 2.5, active === 'lab' ? -3.25 : -.2]}>
      <ringGeometry args={[.34, .42, 4]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={.85} />
    </mesh>}
  </>;
}

export function Scene3D({ active, onSelect }: { active: string | null; onSelect: (id: string) => void }) {
  return <div className="block-world-canvas" aria-label="Interactive block world. Select a landmark to explore.">
    <Canvas camera={{ position: [9, 8.2, 10], fov: 38 }} dpr={[1, 1.5]} shadows gl={{ antialias: true, alpha: false, powerPreference: 'low-power' }} onCreated={({ camera }) => camera.lookAt(0, 0, 0)}>
      <BlockWorld active={active} onSelect={onSelect} />
    </Canvas>
    <div className="block-world-hud"><span>WORLD 01 / BUILD MODE</span><span>SELECT A LANDMARK ↗</span></div>
  </div>;
}

export default Scene3D;