import React, { useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { CameraRig } from '../camera/CameraRig';
import { InitiationZone } from '../../scenes/Zone1_Initiation/InitiationZone';

interface SceneCanvasProps {
  isMobile: boolean;
  isLowPower: boolean;
}

const SpinningMesh: React.FC<{ children: React.ReactNode; speed?: number; position?: [number, number, number] }> = ({
  children,
  speed = 1,
  position = [0, 0, 0],
}) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.5 * speed;
      ref.current.rotation.y += delta * 0.9 * speed;
    }
  });
  return (
    <mesh ref={ref} position={position}>
      {children}
    </mesh>
  );
};

const ConduitTube: React.FC<{
  from: [number, number, number];
  to: [number, number, number];
  color?: string;
  segments?: number;
}> = ({ from, to, color = '#00BFFF', segments = 20 }) => {
  const pStart = new THREE.Vector3(...from);
  const pEnd = new THREE.Vector3(...to);
  const midPoint = new THREE.Vector3().addVectors(pStart, pEnd).multiplyScalar(0.5);
  midPoint.y += 0.8;

  const curve = new THREE.QuadraticBezierCurve3(pStart, midPoint, pEnd);

  return (
    <mesh>
      <tubeGeometry args={[curve, segments, 0.015, 8, false]} />
      <meshBasicMaterial color={color} opacity={0.35} transparent />
    </mesh>
  );
};

const Placeholders: React.FC<{ isLowPower: boolean }> = ({ isLowPower }) => {
  const tubeSegments = isLowPower ? 8 : 20;
  const sphereSegments = isLowPower ? 8 : 16;

  return (
    <>
      <gridHelper args={[100, isLowPower ? 50 : 100, '#00BFFF', '#081225']} position={[0, -1.2, -15]} />

      {!isLowPower && (
        <>
          <ConduitTube from={[1, -0.8, 4]} to={[2, 0.5, -4]} color="#00BFFF" segments={tubeSegments} />
          <ConduitTube from={[2, 0.5, -4]} to={[-3, -0.8, -10]} color="#FFD700" segments={tubeSegments} />
          <ConduitTube from={[-3, -0.8, -10]} to={[-3.5, -0.8, -15]} color="#22c55e" segments={tubeSegments} />
          <ConduitTube from={[-3.5, -0.8, -15]} to={[-4, -0.8, -20]} color="#FFD700" segments={tubeSegments} />
          <ConduitTube from={[-4, -0.8, -20]} to={[-3, -1.0, -28]} color="#00BFFF" segments={tubeSegments} />
          <ConduitTube from={[-3, -1.0, -28]} to={[3.5, 0.8, -32]} color="#c084fc" segments={tubeSegments} />
          <ConduitTube from={[3.5, 0.8, -32]} to={[0, -0.8, -38]} color="#22c55e" segments={tubeSegments} />
        </>
      )}

      <group position={[1, -0.8, 4]}>
        <mesh receiveShadow={!isLowPower} castShadow={!isLowPower}>
          <boxGeometry args={[3, 0.08, 1.5]} />
          <meshStandardMaterial color="#0b1329" metalness={0.8} roughness={0.2} />
        </mesh>
        {[[-1.3, 0.5], [1.3, 0.5], [-1.3, -0.5], [1.3, -0.5]].map(([x, z], i) => (
          <mesh key={i} position={[x, -0.5, z]}>
            <cylinderGeometry args={[0.06, 0.06, 1.0]} />
            <meshStandardMaterial color="#1e293b" metalness={0.9} />
          </mesh>
        ))}
        <group position={[0, 0.6, -0.3]}>
          <mesh>
            <boxGeometry args={[1.8, 0.6, 0.04]} />
            <meshStandardMaterial color="#020617" roughness={0.1} />
          </mesh>
          <mesh position={[0, 0, 0.021]}>
            <planeGeometry args={[1.7, 0.5]} />
            <meshBasicMaterial color="#00BFFF" opacity={0.2} transparent />
          </mesh>
          <mesh position={[0, -0.4, -0.05]}>
            <cylinderGeometry args={[0.04, 0.04, 0.3]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
        </group>
      </group>

      <group position={[2, 0.5, -4]}>
        <SpinningMesh speed={0.8}>
          <sphereGeometry args={[1.0, sphereSegments, sphereSegments]} />
          <meshStandardMaterial color="#00BFFF" wireframe emissive="#00BFFF" emissiveIntensity={0.35} />
        </SpinningMesh>
      </group>

      <group position={[0, 0, 0]}>
        {[
          { pos: [-3, -0.8, -10] as const, geo: 'dodecahedron' as const, color: '#22c55e' },
          { pos: [-3.5, -0.8, -15] as const, geo: 'octahedron' as const, color: '#FFD700' },
          { pos: [-4, -0.8, -20] as const, geo: 'icosahedron' as const, color: '#00BFFF' },
        ].map(({ pos, geo, color }) => (
          <group key={geo} position={pos}>
            <mesh castShadow={!isLowPower} receiveShadow={!isLowPower}>
              <cylinderGeometry args={[0.5, 0.6, 1.0, sphereSegments]} />
              <meshStandardMaterial color="#0b1329" metalness={0.7} roughness={0.3} />
            </mesh>
            <SpinningMesh position={[0, 0.7, 0]} speed={1.2}>
              {geo === 'dodecahedron' && <dodecahedronGeometry args={[0.2]} />}
              {geo === 'octahedron' && <octahedronGeometry args={[0.2]} />}
              {geo === 'icosahedron' && <icosahedronGeometry args={[0.2]} />}
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.0} wireframe />
            </SpinningMesh>
          </group>
        ))}
      </group>

      <group position={[-3, -1.2, -28]}>
        {[-1.5, 0, 1.5].map((x, i) => (
          <mesh key={i} position={[x, (i - 1) * 0.4, i === 1 ? -0.8 : 0]}>
            <boxGeometry args={[1.2, 0.9, 0.04]} />
            <meshStandardMaterial
              color="#081225"
              transparent
              opacity={0.5}
              emissive={i === 1 ? '#FFD700' : '#00BFFF'}
              emissiveIntensity={0.2}
            />
          </mesh>
        ))}
      </group>

      <group position={[3.5, 0.8, -32]}>
        <SpinningMesh speed={0.9}>
          <sphereGeometry args={[0.6, isLowPower ? 16 : 32, isLowPower ? 16 : 32]} />
          <meshStandardMaterial color="#FFD700" wireframe emissive="#FFD700" emissiveIntensity={0.6} />
        </SpinningMesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.1, 1.2, isLowPower ? 16 : 32]} />
          <meshBasicMaterial color="#00BFFF" side={THREE.DoubleSide} />
        </mesh>
      </group>

      <group position={[0, -0.8, -38]}>
        <mesh castShadow={!isLowPower} receiveShadow={!isLowPower}>
          <boxGeometry args={[1.8, 1.4, 1.2]} />
          <meshStandardMaterial color="#0a0f1d" metalness={0.7} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.04, 0.61]}>
          <planeGeometry args={[1.6, 1.1]} />
          <meshStandardMaterial color="#052e16" emissive="#22c55e" emissiveIntensity={0.6} roughness={0.1} />
        </mesh>
      </group>
    </>
  );
};

export const SceneCanvas: React.FC<SceneCanvasProps> = ({ isMobile, isLowPower }) => {
  const starCount = isLowPower ? 700 : 2000;
  const enableShadows = !isLowPower;

  return (
    <div className="webgl-canvas-container">
      <Canvas
        shadows={enableShadows}
        dpr={isMobile ? [1, 1.5] : undefined}
        camera={{ position: [0, 0, 12], fov: 60 }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (event) => {
            event.preventDefault();
            window.dispatchEvent(new CustomEvent('webgl-context-lost'));
          });
        }}
      >
        <color attach="background" args={['#050816']} />
        <ambientLight intensity={0.15} />

        {enableShadows && (
          <spotLight
            position={[10, 15, 10]}
            angle={0.3}
            penumbra={1}
            intensity={1.8}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
        )}
        <pointLight position={[-10, -10, -10]} color="#00BFFF" intensity={1} />
        <pointLight position={[10, 5, -15]} color="#FFD700" intensity={0.8} />

        <CameraRig />
        <Stars radius={80} depth={40} count={starCount} factor={3.5} saturation={0.5} fade speed={1} />

        <InitiationZone position={[0, 0, 0.5]} isLowPower={isLowPower} />

        <Placeholders isLowPower={isLowPower} />
      </Canvas>
    </div>
  );
};
