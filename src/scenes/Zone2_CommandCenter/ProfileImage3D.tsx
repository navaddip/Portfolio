import React from 'react';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

export const ProfileImage3D: React.FC<{ position?: [number, number, number] }> = ({ position = [2.2, 0.2, 0.5] }) => {
  // Load the texture from the public folder (using profileimage.jpg)
  const texture = useTexture('/profileimage.jpg');

  return (
    <group position={position} rotation={[0, -0.5, 0]}>
      {/* Outer Metallic Frame */}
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

      {/* Photo Surface */}
      <mesh position={[0, 0, 0.031]}>
        <planeGeometry args={[1.25, 1.55]} />
        <meshBasicMaterial map={texture} side={THREE.DoubleSide} />
      </mesh>

      {/* Subtle Cyan glow backing */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[1.3, 1.6]} />
        <meshBasicMaterial color="#00BFFF" transparent opacity={0.3} />
      </mesh>
    </group>
  );
};
