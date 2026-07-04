'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef, Suspense } from 'react';
import * as THREE from 'three';

/** A cluster of "buildings" — an abstract architectural skyline, light theme. */
function Buildings() {
  const group = useRef<THREE.Group>(null);
  const blocks = useMemo(() => {
    const rng = (n: number) => (Math.sin(n * 999.7) * 43758.5453) % 1;
    return Array.from({ length: 30 }, (_, i) => {
      const h = 1 + Math.abs(rng(i + 1)) * 5.5;
      return {
        pos: [(rng(i + 3) - 0.5) * 16, h / 2 - 2, (rng(i + 7) - 0.5) * 11] as [number, number, number],
        size: [0.6 + Math.abs(rng(i + 2)) * 0.9, h, 0.6 + Math.abs(rng(i + 5)) * 0.9] as [number, number, number],
        lit: rng(i + 11) > 0.66,
      };
    });
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x * 0.32 + state.clock.elapsedTime * 0.035, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.1 + 0.05, 0.05);
  });

  return (
    <group ref={group}>
      {blocks.map((b, i) => (
        <group key={i} position={b.pos}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={b.size} />
            <meshStandardMaterial color={b.lit ? '#F2EEE7' : '#E6E1D8'} roughness={0.78} metalness={0.12} />
          </mesh>
          <lineSegments>
            <edgesGeometry args={[new THREE.BoxGeometry(...b.size)]} />
            <lineBasicMaterial color={b.lit ? '#131417' : '#A29C90'} transparent opacity={b.lit ? 0.85 : 0.4} />
          </lineSegments>
        </group>
      ))}
      <gridHelper args={[36, 36, '#CBC4B8', '#E1DBD1']} position={[0, -2, 0]} />
    </group>
  );
}

/** Drifting dust / particles for subtle atmosphere. */
function Particles({ count = 260 }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { a[i * 3] = (Math.random() - 0.5) * 22; a[i * 3 + 1] = Math.random() * 9 - 2; a[i * 3 + 2] = (Math.random() - 0.5) * 14; }
    return a;
  }, [count]);
  useFrame((state) => { if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.02; });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial size={0.028} color="#A47E4B" transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}

/** A warm light that chases the pointer — the scene visibly reacts to movement. */
function ChaseLight() {
  const ref = useRef<THREE.PointLight>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, state.pointer.x * 9, 0.06);
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, 3 + state.pointer.y * 4, 0.06);
  });
  return <pointLight ref={ref} position={[0, 4, 6]} intensity={38} distance={26} decay={1.6} color="#D8B583" />;
}

function Rig() {
  const { camera } = useThree();
  useFrame((state) => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, state.pointer.x * 1.6, 0.03);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 1.5 + state.pointer.y * 0.7, 0.03);
    camera.lookAt(0, 0.5, 0);
  });
  return null;
}

export function SkylineScene() {
  return (
    <Canvas className="!absolute inset-0" dpr={[1, 1.8]} camera={{ position: [0, 1.5, 12], fov: 42 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
      <Suspense fallback={null}>
        <fog attach="fog" args={['#F5F3EF', 12, 27]} />
        <ambientLight intensity={0.85} />
        <directionalLight position={[5, 9, 4]} intensity={1.05} color="#ffffff" />
        <ChaseLight />
        <Buildings />
        <Particles />
        <Rig />
      </Suspense>
    </Canvas>
  );
}
