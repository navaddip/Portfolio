import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '../../store/usePortfolioStore';

// Define the camera travel spline path (10 core zones)
// Define the camera travel spline path (11 core zones)
export const cameraPoints = [
  new THREE.Vector3(0, 0, 12),       // Zone 0: Clean Landing
  new THREE.Vector3(-1.2, 0.5, 7.5), // Zone 1: About Me
  new THREE.Vector3(1.5, 0.8, 4.0),  // Zone 2: Core AI Research
  new THREE.Vector3(2.5, 0.8, 0.0),  // Zone 3: Technical Skills
  new THREE.Vector3(-2.8, 0.8, -6),  // Zone 4: Project 1 (Grammar)
  new THREE.Vector3(-3.2, 0.8, -11), // Zone 5: Project 2 (Crop Yield)
  new THREE.Vector3(-3.6, 0.8, -16), // Zone 6: Project 3 (Biomedical)
  new THREE.Vector3(-3.0, -1.0, -22),// Zone 7: Education
  new THREE.Vector3(4.0, 1.0, -28),  // Zone 8: Leadership Core
  new THREE.Vector3(-2.0, 0.5, -34), // Zone 9: Contact Terminal
  new THREE.Vector3(2.0, -0.5, -38),  // Zone 10: Direct Feedback Node
];

// Define where the camera is looking at
export const targetPoints = [
  new THREE.Vector3(0, 0, 3),        // Zone 0 target: GPU center
  new THREE.Vector3(1.8, 0.2, 4.0),  // Zone 1 target: Desk & Photo frame
  new THREE.Vector3(-1.5, 0.2, 0.5), // Zone 2 target: GPU (InitiationZone)
  new THREE.Vector3(2, 0.5, -4),     // Zone 3 target: Skills cluster
  new THREE.Vector3(-3, 0.2, -10),   // Zone 4 target: Pedestal 1
  new THREE.Vector3(-3.5, 0.2, -15), // Zone 5 target: Pedestal 2
  new THREE.Vector3(-4, 0.2, -20),   // Zone 6 target: Pedestal 3
  new THREE.Vector3(-3, -1.5, -28),  // Zone 7 target: Education panels
  new THREE.Vector3(3, 0.5, -32),    // Zone 8 target: Leadership core
  new THREE.Vector3(2, 0, -38),      // Zone 9 target: CRT Screen
  new THREE.Vector3(-2, -1.0, -42),  // Zone 10 target: Feedback Terminal
];

const cameraCurve = new THREE.CatmullRomCurve3(cameraPoints);
const targetCurve = new THREE.CatmullRomCurve3(targetPoints);

const TOTAL_ZONES = 11;

export const CameraRig: React.FC = () => {
  const { scrollProgress, setActiveZone, isLoaded, prefersReducedMotion } = usePortfolioStore();
  const { camera } = useThree();
  
  // Keep track of current target point for smooth interpolation
  const currentTarget = useRef(new THREE.Vector3(0, 0, 5));
  const currentPosition = useRef(new THREE.Vector3(0, 0, 12));

  // Determine active zone based on scroll progress
  useEffect(() => {
    if (!isLoaded) return;
    
    const zoneIndex = Math.min(
      TOTAL_ZONES - 1,
      Math.floor(scrollProgress * TOTAL_ZONES)
    );
    setActiveZone(zoneIndex);
  }, [scrollProgress, setActiveZone, isLoaded]);

  useFrame((state) => {
    if (!isLoaded) {
      // Intro orbit animation before entering the laboratory
      const time = state.clock.getElapsedTime();
      camera.position.x = Math.sin(time * 0.1) * 1.5;
      camera.position.y = Math.cos(time * 0.1) * 0.5;
      camera.position.z = 12;
      camera.lookAt(0, 0, 3);
      return;
    }

    // Respect prefers-reduced-motion by snapping to zone keyframes
    if (prefersReducedMotion) {
      const activeIdx = Math.min(TOTAL_ZONES - 1, Math.floor(scrollProgress * TOTAL_ZONES));
      const targetPos = cameraPoints[activeIdx];
      const targetLook = targetPoints[activeIdx];
      
      camera.position.copy(targetPos);
      camera.lookAt(targetLook);
      return;
    }

    // Get position on the curve based on scroll progress (0.0 to 1.0)
    const targetPos = cameraCurve.getPointAt(scrollProgress);
    const targetLook = targetCurve.getPointAt(scrollProgress);

    // Smoothly interpolate (lerp) camera position
    currentPosition.current.lerp(targetPos, 0.08);
    camera.position.copy(currentPosition.current);

    // Smoothly interpolate (lerp) lookAt target
    currentTarget.current.lerp(targetLook, 0.08);
    camera.lookAt(currentTarget.current);
  });

  return null;
};
