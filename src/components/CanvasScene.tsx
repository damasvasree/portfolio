import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import {
  Float,
  MeshDistortMaterial,
  Stars,
  PerspectiveCamera,
  ContactShadows,
  Torus,
  Icosahedron,
  Points,
  PointMaterial
} from '@react-three/drei';
import * as THREE from 'three';

function Particles({ count = 1500 }) {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 30;
      p[i * 3 + 1] = (Math.random() - 0.5) * 30;
      p[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return p;
  }, [count]);

  const ref = useRef<THREE.Points>(null);

  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.0005;
  });

  return (
    <Points ref={ref} positions={points} stride={3}>
      <PointMaterial
        transparent
        color="#ffffff"     // 🔥 WHITE DOTS
        size={0.05}         // 🔥 BIGGER SIZE
        sizeAttenuation={true}
        depthWrite={false}
      />
    </Points>
  );
}

function AnimatedShape({ color, position, speed, distort, radius }: any) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.cos(t / 4) / 2;
    meshRef.current.rotation.y = Math.sin(t / 4) / 2;
  });

  return (
    <Float speed={speed}>
      <Icosahedron ref={meshRef} args={[1, 10]} position={position} scale={radius}>
        <MeshDistortMaterial color={color} speed={speed} distort={distort} />
      </Icosahedron>
    </Float>
  );
}

function FloatingRings() {
  const ref = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.z += 0.0015;
  });

  return (
    <group ref={ref}>
      {[...Array(3)].map((_, i) => (
        <Torus key={i} args={[4 + i * 1.5, 0.02, 16, 100]}>
          <meshStandardMaterial color="#7c3aed" transparent opacity={0.1} />
        </Torus>
      ))}
    </group>
  );
}

export default function CanvasScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        dpr={[1, 1]}
        frameloop="demand"
        
      >
        <PerspectiveCamera makeDefault position={[0, 0, 10]} />
        <ambientLight intensity={0.15} />

        <AnimatedShape color="#7c3aed" position={[-4, 2, 0]} speed={1.5} distort={0.3} radius={1.1} />
        <AnimatedShape color="#22d3ee" position={[4, -2, -2]} speed={1.2} distort={0.2} radius={0.9} />

        <FloatingRings />
        <Particles count={2000}/>

        <OrbitControls
    enableZoom={false}
    enablePan={false}
  />

        <Stars
          radius={50}
          depth={40}
          count={800}
          factor={2}
          saturation={0}
          fade
          speed={0.2}
        />

        <ContactShadows position={[0, -4.5, 0]} opacity={0.15} />
      </Canvas>
    </div>
  );
}