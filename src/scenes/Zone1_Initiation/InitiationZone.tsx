import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Line } from '@react-three/drei';
import { useControls } from 'leva';

export const InitiationZone: React.FC<{ position?: [number, number, number] }> = ({ position = [0, 0, 5] }) => {
  const fanRef1 = useRef<THREE.Mesh>(null);
  const fanRef2 = useRef<THREE.Mesh>(null);
  const gpuGroupRef = useRef<THREE.Group>(null);

  // Leva controls for tuning on the fly
  const { gpuColor, emissiveColor, emissiveIntensity } = useControls('Zone 1 GPU', {
    gpuColor: '#081225',
    emissiveColor: '#00BFFF',
    emissiveIntensity: { value: 0.05, min: 0, max: 1.0, step: 0.01 }
  });

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Spin GPU fans
    if (fanRef1.current) {
      fanRef1.current.rotation.z = time * 8;
    }
    if (fanRef2.current) {
      fanRef2.current.rotation.z = time * 8;
    }

    // Gentle floating motion for the GPU group
    if (gpuGroupRef.current) {
      gpuGroupRef.current.position.y = Math.sin(time * 1.5) * 0.15;
      gpuGroupRef.current.rotation.y = Math.sin(time * 0.5) * 0.05;
    }
  });

  return (
    <group position={position} ref={gpuGroupRef}>
      {/* Outer GPU Shroud (Semi-transparent dark metallic box) */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[4.2, 2.2, 0.8]} />
        <meshStandardMaterial
          color={gpuColor}
          metalness={0.9}
          roughness={0.1}
          transparent={true}
          opacity={0.85}
          emissive={emissiveColor}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>

      {/* Internal Cooling Fins (Procedural arrays of thin meshes) */}
      {Array.from({ length: 24 }).map((_, i) => (
        <mesh key={i} position={[-1.9 + i * 0.165, 0, 0]}>
          <boxGeometry args={[0.03, 1.8, 0.6]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}

      {/* GPU Fan 1 Structure */}
      <group position={[-1.1, 0, 0.42]}>
        {/* Fan Ring */}
        <mesh>
          <torusGeometry args={[0.75, 0.05, 8, 32]} />
          <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.5} />
        </mesh>
        {/* Fan Hub and Blades */}
        <mesh ref={fanRef1}>
          <cylinderGeometry args={[0.75, 0.75, 0.05, 32]} />
          <meshStandardMaterial
            color="#0f172a"
            transparent={true}
            opacity={0.6}
            wireframe={true}
          />
        </mesh>
      </group>

      {/* GPU Fan 2 Structure */}
      <group position={[1.1, 0, 0.42]}>
        {/* Fan Ring */}
        <mesh>
          <torusGeometry args={[0.75, 0.05, 8, 32]} />
          <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.5} />
        </mesh>
        {/* Fan Hub and Blades */}
        <mesh ref={fanRef2}>
          <cylinderGeometry args={[0.75, 0.75, 0.05, 32]} />
          <meshStandardMaterial
            color="#0f172a"
            transparent={true}
            opacity={0.6}
            wireframe={true}
          />
        </mesh>
      </group>

      {/* Cybernetic Edge Highlights (Neon lines tracing the GPU shape) */}
      <Line
        points={[
          [-2.1, 1.1, 0.41],
          [2.1, 1.1, 0.41],
          [2.1, -1.1, 0.41],
          [-2.1, -1.1, 0.41],
          [-2.1, 1.1, 0.41],
        ]}
        color="#00BFFF"
        lineWidth={1.5}
      />
      <Line
        points={[
          [-2.1, 1.1, -0.41],
          [2.1, 1.1, -0.41],
          [2.1, -1.1, -0.41],
          [-2.1, -1.1, -0.41],
          [-2.1, 1.1, -0.41],
        ]}
        color="#00BFFF"
        lineWidth={1}
      />

      {/* RGB Backplate Logo Glow */}
      <mesh position={[0, 0.6, -0.42]}>
        <planeGeometry args={[1.5, 0.4]} />
        <meshBasicMaterial color="#FFD700" toneMapped={false} />
      </mesh>

      {/* Power Cables Socket Detail */}
      <mesh position={[1.8, 1.1, 0]}>
        <boxGeometry args={[0.4, 0.2, 0.4]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>

      {/* Digital Dust / Particle Field Localized */}
      <FloatingParticles count={60} radius={8} />
    </group>
  );
};

// Localized particle field around the GPU
const FloatingParticles: React.FC<{ count: number; radius: number }> = ({ count, radius }) => {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate random coordinates inside a sphere
  const positions = React.useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = Math.cbrt(Math.random()) * radius;
      
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi) - 2; // Offset slightly behind GPU
    }
    return arr;
  }, [count, radius]);

  useFrame((state) => {
    if (pointsRef.current) {
      // Rotate particles slowly
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#00BFFF"
        transparent={true}
        opacity={0.6}
        sizeAttenuation={true}
      />
    </points>
  );
};
