import React, { useEffect, Suspense, useState } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { usePortfolioStore } from './store/usePortfolioStore';
import { BootSequence } from './scenes/Zone0_Boot/BootSequence';
import { CameraRig } from './components/camera/CameraRig';
import { InitiationZone } from './scenes/Zone1_Initiation/InitiationZone';
import { ProfileImage3D } from './scenes/Zone2_CommandCenter/ProfileImage3D';
import { TerminalCLI } from './components/terminal/TerminalCLI';
import { motion } from 'framer-motion';
import { 
  Code, ChevronDown, Download, Github, Phone, Mail, 
  Linkedin, Award, GraduationCap, Users, Settings, MessageSquare 
} from 'lucide-react';
import { WebGLBoundary } from './components/ui/WebGLBoundary';
import { Perf } from 'r3f-perf';
import { Leva } from 'leva';

// Tube connection mesh between two coordinates representing scientific networking lines
const ConduitTube: React.FC<{ from: [number, number, number]; to: [number, number, number]; color?: string }> = ({ from, to, color = "#00BFFF" }) => {
  const pStart = new THREE.Vector3(...from);
  const pEnd = new THREE.Vector3(...to);
  const midPoint = new THREE.Vector3().addVectors(pStart, pEnd).multiplyScalar(0.5);
  midPoint.y += 0.8; 
  
  const curve = new THREE.QuadraticBezierCurve3(pStart, midPoint, pEnd);
  
  return (
    <mesh>
      <tubeGeometry args={[curve, 20, 0.015, 8, false]} />
      <meshBasicMaterial color={color} opacity={0.35} transparent={true} />
    </mesh>
  );
};

// Placeholders for subsequent zones to make the travel path visually concrete
const Placeholders: React.FC = () => {
  return (
    <>
      {/* Sci-Fi Floor Grid extending under the entire laboratory to anchor the elements visually */}
      <gridHelper args={[100, 100, '#00BFFF', '#081225']} position={[0, -1.2, -15]} />

      {/* Networking Conduit Pipes connecting all the floating nodes in space to remove empty visual gaps */}
      <ConduitTube from={[1, -0.8, 4]} to={[2, 0.5, -4]} color="#00BFFF" />     {/* Desk to Skills */}
      <ConduitTube from={[2, 0.5, -4]} to={[-3, -0.8, -10]} color="#FFD700" />    {/* Skills to Project 1 */}
      <ConduitTube from={[-3, -0.8, -10]} to={[-3.5, -0.8, -15]} color="#22c55e" /> {/* Project 1 to Project 2 */}
      <ConduitTube from={[-3.5, -0.8, -15]} to={[-4, -0.8, -20]} color="#FFD700" /> {/* Project 2 to Project 3 */}
      <ConduitTube from={[-4, -0.8, -20]} to={[-3, -1.0, -28]} color="#00BFFF" /> {/* Project 3 to Education */}
      <ConduitTube from={[-3, -1.0, -28]} to={[3.5, 0.8, -32]} color="#c084fc" />   {/* Education to Leadership */}
      <ConduitTube from={[3.5, 0.8, -32]} to={[0, -0.8, -38]} color="#22c55e" />    {/* Leadership to Contact Terminal */}

      {/* Zone 1: Command Center Desk */}
      <group position={[1, -0.8, 4]}>
        {/* Table Top */}
        <mesh receiveShadow castShadow>
          <boxGeometry args={[3, 0.08, 1.5]} />
          <meshStandardMaterial color="#0b1329" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Table Legs */}
        <mesh position={[-1.3, -0.5, 0.5]}>
          <cylinderGeometry args={[0.06, 0.06, 1.0]} />
          <meshStandardMaterial color="#1e293b" metalness={0.9} />
        </mesh>
        <mesh position={[1.3, -0.5, 0.5]}>
          <cylinderGeometry args={[0.06, 0.06, 1.0]} />
          <meshStandardMaterial color="#1e293b" metalness={0.9} />
        </mesh>
        <mesh position={[-1.3, -0.5, -0.5]}>
          <cylinderGeometry args={[0.06, 0.06, 1.0]} />
          <meshStandardMaterial color="#1e293b" metalness={0.9} />
        </mesh>
        <mesh position={[1.3, -0.5, -0.5]}>
          <cylinderGeometry args={[0.06, 0.06, 1.0]} />
          <meshStandardMaterial color="#1e293b" metalness={0.9} />
        </mesh>
        {/* Curved Monitor representation */}
        <group position={[0, 0.6, -0.3]}>
          <mesh>
            <boxGeometry args={[1.8, 0.6, 0.04]} />
            <meshStandardMaterial color="#020617" roughness={0.1} />
          </mesh>
          {/* Glowing screen */}
          <mesh position={[0, 0, 0.021]}>
            <planeGeometry args={[1.7, 0.5]} />
            <meshBasicMaterial color="#00BFFF" opacity={0.2} transparent={true} />
          </mesh>
          {/* Stand */}
          <mesh position={[0, -0.4, -0.05]}>
            <cylinderGeometry args={[0.04, 0.04, 0.3]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
        </group>
      </group>

      {/* Zone 3: Skills suspended cluster */}
      <group position={[2, 0.5, -4]}>
        <mesh>
          <sphereGeometry args={[1.0, 16, 16]} />
          <meshStandardMaterial color="#00BFFF" wireframe emissive="#00BFFF" emissiveIntensity={0.35} />
        </mesh>
        <group position={[-1.5, 0.8, 0]}>
          <mesh><boxGeometry args={[0.22, 0.22, 0.22]} /><meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.5} wireframe /></mesh>
        </group>
        <group position={[1.5, -0.8, 0.8]}>
          <mesh><boxGeometry args={[0.22, 0.22, 0.22]} /><meshStandardMaterial color="#c084fc" emissive="#c084fc" emissiveIntensity={0.5} wireframe /></mesh>
        </group>
      </group>

      {/* Zone 4, 5, 6: Projects Pedestals */}
      <group position={[0, 0, 0]}>
        <group position={[-3, -0.8, -10]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.5, 0.6, 1.0, 16]} />
            <meshStandardMaterial color="#0b1329" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.7, 0]}>
            <dodecahedronGeometry args={[0.2]} />
            <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={1.0} wireframe />
          </mesh>
        </group>

        <group position={[-3.5, -0.8, -15]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.5, 0.6, 1.0, 16]} />
            <meshStandardMaterial color="#0b1329" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.7, 0]}>
            <octahedronGeometry args={[0.2]} />
            <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={1.0} wireframe />
          </mesh>
        </group>

        <group position={[-4, -0.8, -20]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.5, 0.6, 1.0, 16]} />
            <meshStandardMaterial color="#0b1329" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.7, 0]}>
            <icosahedronGeometry args={[0.2]} />
            <meshStandardMaterial color="#00BFFF" emissive="#00BFFF" emissiveIntensity={1.0} wireframe />
          </mesh>
        </group>
      </group>

      {/* Zone 7: Education floating panels */}
      <group position={[-3, -1.2, -28]}>
        <mesh position={[-1.5, 0.4, 0]}>
          <boxGeometry args={[1.2, 0.9, 0.04]} />
          <meshStandardMaterial color="#081225" transparent opacity={0.5} emissive="#00BFFF" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[0, 0, -0.8]}>
          <boxGeometry args={[1.2, 0.9, 0.04]} />
          <meshStandardMaterial color="#081225" transparent opacity={0.5} emissive="#FFD700" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[1.5, -0.4, 0]}>
          <boxGeometry args={[1.2, 0.9, 0.04]} />
          <meshStandardMaterial color="#081225" transparent opacity={0.5} emissive="#00BFFF" emissiveIntensity={0.2} />
        </mesh>
      </group>

      {/* Zone 8: Leadership core */}
      <group position={[3.5, 0.8, -32]}>
        <mesh>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshStandardMaterial color="#FFD700" wireframe emissive="#FFD700" emissiveIntensity={0.6} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.1, 1.2, 32]} />
          <meshBasicMaterial color="#00BFFF" side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Zone 9: CRT Terminal */}
      <group position={[0, -0.8, -38]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.8, 1.4, 1.2]} />
          <meshStandardMaterial color="#0a0f1d" metalness={0.7} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.04, 0.61]}>
          <planeGeometry args={[1.6, 1.1]} />
          <meshStandardMaterial
            color="#052e16"
            emissive="#22c55e"
            emissiveIntensity={0.6}
            roughness={0.1}
          />
        </mesh>
      </group>
    </>
  );
};

const App: React.FC = () => {
  const { isLoaded, scrollProgress, setScrollProgress, setPrefersReducedMotion } = usePortfolioStore();

  // Feedback form states
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // Listen to prefers-reduced-motion OS preference on mount
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionQueryChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleMotionQueryChange);
    return () => mediaQuery.removeEventListener('change', handleMotionQueryChange);
  }, [setPrefersReducedMotion]);

  // Scroll handler mapping page scroll to Zustand store
  useEffect(() => {
    const handleScroll = () => {
      if (!isLoaded) return;
      const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScrollHeight <= 0) return;
      const progress = window.scrollY / totalScrollHeight;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setScrollProgress, isLoaded]);

  // Lock body scroll during boot loader
  useEffect(() => {
    document.body.style.overflow = isLoaded ? 'auto' : 'hidden';
  }, [isLoaded]);

  // Handle direct feedback submission to Gmail
  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackMsg.trim()) return;

    const email = 'chowdarynavaddip@gmail.com';
    const subject = encodeURIComponent(`Portfolio Feedback from ${feedbackName || 'Anonymous Visitor'}`);
    const body = encodeURIComponent(
      `Hello Navaddip,\n\nYou have received a new feedback submission on your portfolio:\n\nSender Name: ${feedbackName || 'Anonymous'}\nMessage:\n${feedbackMsg}\n\nBest regards,\nPortfolio Feedback Hub`
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <WebGLBoundary>
      {/* Leva controller gui - hidden in production */}
      <Leva hidden={!import.meta.env.DEV} theme={{ colors: { accent1: '#FFD700' } }} />

      {/* Boot sequence overlay */}
      <BootSequence />

      {/* R3F Canvas Viewport */}
      <div className="webgl-canvas-container">
        <Canvas 
          shadows 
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
          
          {/* Key spotlight on elements */}
          <spotLight
            position={[10, 15, 10]}
            angle={0.3}
            penumbra={1}
            intensity={1.8}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <pointLight position={[-10, -10, -10]} color="#00BFFF" intensity={1} />
          <pointLight position={[10, 5, -15]} color="#FFD700" intensity={0.8} />

          {/* R3F Performance monitor - only visible during local development */}
          {import.meta.env.DEV && <Perf position="bottom-right" />}

          {/* Core scene components */}
          <CameraRig />
          <Stars radius={80} depth={40} count={2000} factor={3.5} saturation={0.5} fade speed={1} />
          
          {/* Zone meshes */}
          <InitiationZone position={[0, 0, 0.5]} />
          
          {/* 3D Profile Photo Frame in Zone 1 (About Me) */}
          <Suspense fallback={null}>
            <ProfileImage3D position={[2.2, 0.2, 3.5]} />
          </Suspense>

          <Placeholders />
        </Canvas>
      </div>

      {/* HTML Overlay scrolling sections - rendered in-flow to glide naturally up/down */}
      {isLoaded && (
        <div className="scroll-container">
          
          {/* Zone 0: Clean Landing Page (THE SPATIAL NAVADDIP CHOWDARY) - Left-aligned */}
          <div className="zone-section" style={{ alignItems: 'flex-start', paddingLeft: '8%' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', maxWidth: '650px' }}
            >
              <span className="accent-text" style={{ fontSize: '1rem', letterSpacing: '6px', fontWeight: 700 }}>
                THE SPATIAL
              </span>
              <h1 className="display-title" style={{ fontSize: '3.6rem', lineHeight: 1.1, margin: '0.4rem 0' }}>
                NAVADDIP CHOWDARY
              </h1>
              <p style={{ color: 'var(--text-gray)', fontSize: '1rem', lineHeight: 1.6, maxWidth: '420px' }}>
                Applied AI/ML Engineer building intelligent systems across vision, language, and automation.
              </p>

              <motion.div 
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                style={{ marginTop: '2rem', color: 'var(--gold-accent)', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}
              >
                <span>SCROLL TO REVEAL PROFILE</span>
                <ChevronDown size={16} />
              </motion.div>
            </motion.div>
          </div>

          {/* Zone 1: About Me (Main Bio Card - Right-aligned) - Hidden until scroll */}
          {scrollProgress > 0.05 && (
            <motion.div
              className="zone-section"
              style={{ alignItems: 'flex-end', paddingRight: '8%' }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: scrollProgress > 0.08 ? 1 : 0, y: scrollProgress > 0.08 ? 0 : 40 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              {/* Card 1: Main Bio with profileimage.jpg */}
              <div className="glass-panel" style={{ maxWidth: '440px', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                <img
                  src="/profileimage.jpg"
                  alt="Navaddip Chowdary"
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '8px',
                    objectFit: 'cover',
                    border: '2px solid var(--gold-accent)',
                    boxShadow: '0 0 12px rgba(255, 215, 0, 0.3)',
                  }}
                />
                <div>
                  <h2 className="display-title" style={{ fontSize: '1.25rem', margin: 0 }}>Navaddip Chowdary</h2>
                  <span className="accent-text" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Applied AI/ML Engineer</span>
                </div>
              </div>

              <p style={{ color: 'var(--text-gray)', fontSize: '0.8rem', lineHeight: 1.55 }}>
                Applied AI/ML student building explainable, end-to-end AI systems across computer vision, NLP, and multimodal deep learning. Experienced in taking projects from model design through deployment (Flask/Streamlit/Docker), with a formal-methods foundation.
              </p>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.25rem' }}>
                <a
                  href="/resume.pdf"
                  download="Navaddip_Chowdary_Resume.pdf"
                  className="btn-neon"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.75rem',
                    textDecoration: 'none',
                    padding: '0.45rem 0.9rem',
                  }}
                >
                  <Download size={13} /> Resume PDF
                </a>
                <a
                  href="https://github.com/navaddip"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-neon"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.75rem',
                    textDecoration: 'none',
                    padding: '0.45rem 0.9rem',
                  }}
                >
                  <Github size={13} /> GitHub
                </a>
              </div>
            </div>
            </motion.div>
          )}

          {/* Zone 2: Core AI Research (Core Focus Card - Left-aligned) */}
          <div className="zone-section" style={{ alignItems: 'flex-start', paddingLeft: '8%' }}>
            {/* Card 2: Core Focus */}
            <div className="glass-panel" style={{ maxWidth: '440px', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Code className="blue-glow" size={20} />
                <div>
                  <h2 className="display-title" style={{ fontSize: '1.25rem', margin: 0 }}>Core AI Research</h2>
                  <span className="blue-glow" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Multimodal Systems & NLP</span>
                </div>
              </div>

              <p style={{ color: 'var(--text-gray)', fontSize: '0.8rem', lineHeight: 1.55 }}>
                Currently designing an explainable multimodal medical AI system combining vision-language model fine-tuning, retrieval-augmented generation (RAG), and agentic reasoning. Focused on explainable inference layers and robust clinical domain adapting.
              </p>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={14} color="var(--gold-accent)" />
                <span style={{ fontSize: '0.78rem', color: 'var(--text-gray)' }}>
                  Data Analytics Professional Certificate (Coursera)
                </span>
              </div>
            </div>
          </div>

          {/* Zone 3: Technical Skills - Right-aligned */}
          <div className="zone-section" style={{ alignItems: 'flex-end', paddingRight: '8%' }}>
            <div className="glass-panel" style={{ maxWidth: '480px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Settings className="accent-text" size={20} />
                <h2 className="display-title" style={{ fontSize: '1.2rem', margin: 0 }}>Technical Skills</h2>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div>
                  <h3 className="blue-glow" style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.3rem' }}>Programming Languages</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {['Python', 'Java', 'C', 'C++', 'MATLAB', 'SQL'].map(s => (
                      <span key={s} style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'rgba(0,191,255,0.08)', border: '1px solid rgba(0,191,255,0.15)', color: 'var(--electric-blue)' }}>{s}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="blue-glow" style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.3rem' }}>Frameworks & Libraries</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {['TensorFlow', 'PyTorch', 'Scikit-learn', 'OpenCV', 'Flask', 'Streamlit'].map(s => (
                      <span key={s} style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'rgba(255,215,0,0.08)', border: '1px solid rgba(255,215,0,0.15)', color: 'var(--gold-accent)' }}>{s}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="blue-glow" style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.3rem' }}>Databases & Tools</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {['MySQL', 'SQLite', 'Git', 'GitHub', 'Docker', 'Linux'].map(s => (
                      <span key={s} style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'rgba(192,132,252,0.08)', border: '1px solid rgba(192,132,252,0.15)', color: '#c084fc' }}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Zone 4: Project 1 - Grammar Error Detection - Left-aligned */}
          <div className="zone-section" style={{ alignItems: 'flex-start', paddingLeft: '8%' }}>
            <div className="glass-panel" style={{ maxWidth: '480px', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 className="blue-glow" style={{ fontSize: '1.15rem', fontWeight: 700, margin: 0 }}>Grammar Error Detection & Correction</h2>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)', fontWeight: 600 }}>2025</span>
              </div>
              <span style={{ fontSize: '0.7rem', color: 'var(--gold-accent)', display: 'block' }}>
                Technologies: Python, Context-Free Grammars (CFG), Pushdown Automata (PDA)
              </span>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.85)', margin: 0 }}>
                A formal-methods checking system that parses sentence syntactic structures to detect and isolate grammatical errors:
              </p>
              <ul style={{ paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-gray)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                <li>Designed a real-time checking system modeling English grammar rules via CFG.</li>
                <li>Implemented PDA simulations to localize structural errors in input sentences.</li>
                <li>Analyzed parsing accuracy and latency to ensure feasibility for real-time applications.</li>
              </ul>
            </div>
          </div>

          {/* Zone 5: Project 2 - Crop Yield Prediction - Right-aligned */}
          <div className="zone-section" style={{ alignItems: 'flex-end', paddingRight: '8%' }}>
            <div className="glass-panel" style={{ maxWidth: '480px', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 className="blue-glow" style={{ fontSize: '1.15rem', fontWeight: 700, margin: 0 }}>Smart IoT Crop Yield Prediction</h2>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)', fontWeight: 600 }}>Feb 2025</span>
              </div>
              <span style={{ fontSize: '0.7rem', color: 'var(--gold-accent)', display: 'block' }}>
                Technologies: Python, C++, Random Forest, XGBoost, Flask, Streamlit
              </span>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.85)', margin: 0 }}>
                An agricultural monitoring setup that leverages machine learning to forecast crop yield from live sensor feeds:
              </p>
              <ul style={{ paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-gray)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                <li>Engineered an IoT-driven system integrating sensor data (soil moisture, temperature) to boost prediction accuracy by 18%.</li>
                <li>Architected a Flask API serving real-time predictions and alerts.</li>
                <li>Developed a Streamlit dashboard displaying historical graphs and future yield forecasts.</li>
              </ul>
            </div>
          </div>

          {/* Zone 6: Project 3 - Biomedical Image Analytics - Left-aligned */}
          <div className="zone-section" style={{ alignItems: 'flex-start', paddingLeft: '8%' }}>
            <div className="glass-panel" style={{ maxWidth: '480px', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 className="blue-glow" style={{ fontSize: '1.15rem', fontWeight: 700, margin: 0 }}>Biomedical Image Analytics</h2>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)', fontWeight: 600 }}>Feb 2025</span>
              </div>
              <span style={{ fontSize: '0.7rem', color: 'var(--gold-accent)', display: 'block' }}>
                Technologies: Python, OpenCV, TensorFlow, CNN, FFT
              </span>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.85)', margin: 0 }}>
                A medical analytics framework performing automated classification and segmenting of diseases in diagnostic scans:
              </p>
              <ul style={{ paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-gray)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                <li>Designed and trained a deep CNN achieving 92% validation accuracy on clinical datasets.</li>
                <li>Applied Fast Fourier Transform (FFT) preprocessing to increase structural model robustness.</li>
              </ul>
            </div>
          </div>

          {/* Zone 7: Education - Right-aligned */}
          <div className="zone-section" style={{ alignItems: 'flex-end', paddingRight: '8%' }}>
            <div className="glass-panel" style={{ maxWidth: '480px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <GraduationCap className="accent-text" size={22} />
                <h2 className="display-title" style={{ fontSize: '1.2rem', margin: 0 }}>Education</h2>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ borderLeft: '2px solid var(--gold-accent)', paddingLeft: '0.65rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h3 className="blue-glow" style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>Amrita Vishwa Vidyapeetham</h3>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-gray)' }}>2023 - Present</span>
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.9)', marginTop: '0.1rem' }}>
                    Coimbatore, India<br />
                    <strong>B.Tech in CSE (AI)</strong> — CGPA: 6.2
                  </p>
                </div>

                <div style={{ borderLeft: '2px solid var(--gold-accent)', paddingLeft: '0.65rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h3 className="blue-glow" style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>Sri Chaitanya Junior College</h3>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-gray)' }}>2021 - 2023</span>
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.9)', marginTop: '0.1rem' }}>
                    Tirupati, India<br />
                    <strong>Intermediate (MPC)</strong> — Percentage: 84%
                  </p>
                </div>

                <div style={{ borderLeft: '2px solid var(--gold-accent)', paddingLeft: '0.65rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h3 className="blue-glow" style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>ST. Mary EM High School</h3>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-gray)' }}>2020 - 2021</span>
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.9)', marginTop: '0.1rem' }}>
                    Bangarupalyam, India<br />
                    <strong>High School</strong> — Percentage: 94%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Zone 8: Leadership - Left-aligned */}
          <div className="zone-section" style={{ alignItems: 'flex-start', paddingLeft: '8%' }}>
            <div className="glass-panel" style={{ maxWidth: '480px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Users className="accent-text" size={22} />
                <h2 className="display-title" style={{ fontSize: '1.2rem', margin: 0 }}>Leadership</h2>
              </div>

              <div style={{ borderLeft: '2px solid var(--electric-blue)', paddingLeft: '0.65rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 className="blue-glow" style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>AI Branch Coordinator</h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)' }}>Amrita Vishwa Vidyapeetham</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--gold-accent)', fontWeight: 700 }}>2025</span>
                </div>
                
                <h4 style={{ fontSize: '0.78rem', marginTop: '0.25rem', color: 'rgba(255,255,255,0.9)' }}>Gokulastami 2025 Festival Organization</h4>

                <ul style={{ paddingLeft: '1.1rem', marginTop: '0.4rem', fontSize: '0.8rem', color: 'var(--text-gray)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <li>Led a team of 40 volunteers, coordinating technical and cultural initiatives for 1000+ students.</li>
                  <li>Improved student participation by 60% through structured outreach and planning.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Zone 9: Contact & Feedback Form */}
          <div className="zone-section" style={{ pointerEvents: 'auto' }}>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'stretch', width: '100%', maxWidth: '980px' }}>
              {/* Terminal CLI */}
              <div style={{ flex: 1.1 }}>
                <TerminalCLI />
              </div>

              {/* Direct Feedback & Contact Card */}
              <div className="glass-panel" style={{ flex: 0.9, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div>
                  <h3 className="display-title" style={{ fontSize: '1.2rem', margin: 0 }}>Direct Feedback Node</h3>
                  <span className="accent-text" style={{ fontSize: '0.7rem', fontWeight: 700 }}>Send message straight to chowdarynavaddip@gmail.com</span>
                </div>

                <form onSubmit={handleFeedbackSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={feedbackName}
                    onChange={(e) => setFeedbackName(e.target.value)}
                    style={{
                      padding: '0.55rem',
                      background: 'rgba(5, 8, 22, 0.7)',
                      border: '1.5px solid var(--glass-border)',
                      borderRadius: '5px',
                      color: 'var(--white)',
                      fontSize: '0.8rem',
                      fontFamily: 'var(--font-body)',
                      outline: 'none',
                    }}
                  />
                  <textarea
                    placeholder="Your Feedback / Message"
                    required
                    rows={3}
                    value={feedbackMsg}
                    onChange={(e) => setFeedbackMsg(e.target.value)}
                    style={{
                      padding: '0.55rem',
                      background: 'rgba(5, 8, 22, 0.7)',
                      border: '1.5px solid var(--glass-border)',
                      borderRadius: '5px',
                      color: 'var(--white)',
                      fontSize: '0.8rem',
                      fontFamily: 'var(--font-body)',
                      outline: 'none',
                      resize: 'none',
                    }}
                  />
                  <button
                    type="submit"
                    className="btn-neon"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      fontSize: '0.8rem',
                      padding: '0.5rem',
                      width: '100%',
                      cursor: 'pointer',
                    }}
                  >
                    <MessageSquare size={14} /> Submit Feedback
                  </button>
                </form>

                {/* Direct quick contacts */}
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.6rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem', fontSize: '0.75rem' }}>
                  <a href="mailto:chowdarynavaddip@gmail.com" style={{ color: 'var(--electric-blue)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.2rem', marginRight: '0.4rem' }}>
                    <Mail size={12} /> Email
                  </a>
                  <a href="tel:9012636465" style={{ color: 'var(--gold-accent)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.2rem', marginRight: '0.4rem' }}>
                    <Phone size={12} /> Call
                  </a>
                  <a href="https://github.com/navaddip" target="_blank" rel="noreferrer" style={{ color: 'var(--white)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.2rem', marginRight: '0.4rem' }}>
                    <Github size={12} /> GitHub
                  </a>
                  <a href="https://linkedin.com/in/navaddip" target="_blank" rel="noreferrer" style={{ color: 'var(--electric-blue)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                    <Linkedin size={12} /> LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}
    </WebGLBoundary>
  );
};

export default App;
