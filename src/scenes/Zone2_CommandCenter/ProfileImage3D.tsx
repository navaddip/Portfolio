import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { usePortfolioStore } from '../../store/usePortfolioStore';

const ZONE1_REVEAL_START = 0.03;
const ZONE1_REVEAL_END = 0.08;

export const ProfileImage3D: React.FC<{ position?: [number, number, number] }> = ({
  position = [2.2, 0.2, 0.5],
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const photoMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const glowMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const { scrollProgress, prefersReducedMotion } = usePortfolioStore();
  const texture = useTexture('/profileimage.jpg');

  useFrame(() => {
    if (!groupRef.current) return;

    const t = THREE.MathUtils.clamp(
      (scrollProgress - ZONE1_REVEAL_START) / (ZONE1_REVEAL_END - ZONE1_REVEAL_START),
      0,
      1
    );
    const eased = prefersReducedMotion ? (t > 0 ? 1 : 0) : t * t * (3 - 2 * t);
    const scale = eased;
    const opacity = eased;

    groupRef.current.scale.setScalar(scale);
    groupRef.current.visible = opacity > 0.001;

    if (photoMatRef.current) photoMatRef.current.opacity = opacity;
    if (glowMatRef.current) glowMatRef.current.opacity = opacity * 0.3;
  });

  return (
    <group ref={groupRef} position={position} rotation={[0, -0.5, 0]} scale={0} visible={false}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.4, 1.7, 0.06]} />
        <meshStandardMaterial
          color="#D4AF37"
          metalness={0.9}
          roughness={0.2}
          emissive="#D4AF37"
          emissiveIntensity={0.05}
        />
      </mesh>

      <mesh position={[0, 0, 0.031]}>
        <planeGeometry args={[1.25, 1.55]} />
        <meshBasicMaterial ref={photoMatRef} map={texture} side={THREE.DoubleSide} transparent opacity={0} />
      </mesh>

      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[1.3, 1.6]} />
        <meshBasicMaterial ref={glowMatRef} color="#00BFFF" transparent opacity={0} />
      </mesh>
    </group>
  );
};
