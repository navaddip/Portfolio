import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { usePortfolioStore } from '../../store/usePortfolioStore';

const ZONE2_REVEAL_START = 0.15;
const ZONE2_REVEAL_END = 0.22;
const ZONE2_FADE_START = 0.28;
const ZONE2_FADE_END = 0.35;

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

    let opacity = 0;
    if (scrollProgress >= ZONE2_REVEAL_START && scrollProgress <= ZONE2_FADE_END) {
      if (scrollProgress < ZONE2_REVEAL_END) {
        const t = (scrollProgress - ZONE2_REVEAL_START) / (ZONE2_REVEAL_END - ZONE2_REVEAL_START);
        opacity = prefersReducedMotion ? 1 : t * t * (3 - 2 * t);
      } else if (scrollProgress <= ZONE2_FADE_START) {
        opacity = 1;
      } else {
        const t = 1 - (scrollProgress - ZONE2_FADE_START) / (ZONE2_FADE_END - ZONE2_FADE_START);
        opacity = prefersReducedMotion ? 0 : t * t * (3 - 2 * t);
      }
    }
    const scale = opacity;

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
