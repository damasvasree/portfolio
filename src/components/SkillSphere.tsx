import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, OrbitControls, Float, Stars } from '@react-three/drei';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import * as THREE from 'three';

const skillsData = [
  'Python','React','ML','AI','NLP',
  'Deep Learning','GenAI','Docker','AWS',
  'JavaScript','Tailwind','Node','MongoDB','FastAPI'
];

function Word({ children, position }: any) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ camera }) => {
    if (!ref.current) return;
    ref.current.lookAt(camera.position);

    const worldPos = new THREE.Vector3();
    ref.current.getWorldPosition(worldPos);
    const distance = worldPos.distanceTo(camera.position);
    
    const scale = THREE.MathUtils.clamp(7 / distance, 0.4, 1.1);
    ref.current.scale.set(scale, scale, scale);

    const dir = worldPos.clone().normalize();
    const camDir = camera.position.clone().normalize();
    const dot = dir.dot(camDir);
    const opacity = THREE.MathUtils.clamp(dot * scale, 0.1, 1);

    const material = ref.current.material as THREE.MeshStandardMaterial;
    material.opacity = opacity;
    material.emissiveIntensity = 8; 
  });

  return (
    <Text ref={ref} position={position} fontSize={0.25}>
      <meshStandardMaterial
        color="#22d3ee"
        emissive="#22d3ee"
        transparent
        depthWrite={false}
      />
      {children}
    </Text>
  );
}

function PlexusGeometry({ count = 160, radius = 3.5 }) {
  const linesRef = useRef<THREE.LineSegments>(null);

  const points = useMemo(() => {
    const pts = [];
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      positions.set([x, y, z], i * 3);
      pts.push(new THREE.Vector3(x, y, z));
    }
    return { pts, positions };
  }, [count, radius]);

  useFrame(() => {
    if (!linesRef.current) return;
    const linePositions = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dist = points.pts[i].distanceTo(points.pts[j]);
        if (dist < 1.4) {
          linePositions.push(points.pts[i].x, points.pts[i].y, points.pts[i].z);
          linePositions.push(points.pts[j].x, points.pts[j].y, points.pts[j].z);
        }
      }
    }
    linesRef.current.geometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
  });

  return (
    <group>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={points.positions.length / 3} array={points.positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color="#22d3ee" size={0.06} transparent opacity={0.8} blending={THREE.AdditiveBlending} />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial color="#22d3ee" transparent opacity={0.3} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  );
}

function UnifiedSphere() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += 0.001;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, state.mouse.y * 0.2, 0.05);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, state.mouse.x * 0.2, 0.05);
  });

  return (
    <group ref={groupRef}>
      {skillsData.map((skill, i) => {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / skillsData.length);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const pos = new THREE.Vector3(3.5 * Math.sin(phi) * Math.cos(theta), 3.5 * Math.sin(phi) * Math.sin(theta), 3.5 * Math.cos(phi));
        return <Word key={i} position={pos}>{skill}</Word>;
      })}
      <PlexusGeometry />
    </group>
  );
}

export default function SkillSphere() {
  return (
    <div 
      className="w-full h-[600px] relative overflow-hidden bg-transparent"
      style={{ 
        // This mask forces the edges of the square to fade into transparency
        maskImage: 'radial-gradient(circle, black 40%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 80%)' 
      }}
    >
      <Canvas 
        dpr={[1, 2]} 
        camera={{ position: [0, 0, 9], fov: 45 }}
        gl={{ 
          alpha: true, 
          antialias: true,
          // Removed 'clearColor' to fix your TypeScript error
          powerPreference: "high-performance"
        }}
        // The correct way to set clear color in R3F if needed:
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[0, 0, 0]} intensity={10} color="#22d3ee" />

        <Stars count={500} factor={2} fade speed={1} />
        
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <UnifiedSphere />
        </Float>

        {/* multisampling={0} prevents the "dark box" outline often caused by post-processing */}
        <EffectComposer multisampling={0}>
          <Bloom 
            intensity={1.5} 
            luminanceThreshold={0} 
            luminanceSmoothing={0.9} 
            mipmapBlur 
          />
        </EffectComposer>

        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}