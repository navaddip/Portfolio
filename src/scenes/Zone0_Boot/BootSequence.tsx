import React, { useEffect, useState } from 'react';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { motion, AnimatePresence } from 'framer-motion';

export const BootSequence: React.FC = () => {
  const { isLoaded, loadingProgress, setLoadingProgress, setLoaded } = usePortfolioStore();
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [showButton, setShowButton] = useState(false);

  const logs = [
    'SYSTEM READY. INITIALIZING...',
    'DETECTING GRAPHICS ENGINE...',
    'WEBGL 2.0 ACTIVATED [GPU ACCELERATION: ON]',
    'ALLOCATING NEURAL MEMORY (16GB VRAM PROXED)...',
    'COMPILING CUSTOM GLSL HOLOGRAPHIC SHADERS...',
    'RESOLVING DYNAMIC DUST PARTICLE FIELDS...',
    'LOADING SPATIAL COMPONENT: COMMAND DESK...',
    'LOADING SPATIAL COMPONENT: NEURAL NEXUS...',
    'CALIBRATING CAMERA TRAVEL PATH...',
    'SECURE HOLOGRAPHIC CONNECTION ESTABLISHED.'
  ];

  // Simulating loading progress and logs
  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 8) + 4;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setLoadingProgress(100);
        setShowButton(true);
      } else {
        setLoadingProgress(progress);
      }
    }, 180);

    return () => clearInterval(interval);
  }, [setLoadingProgress]);

  useEffect(() => {
    const logInterval = setInterval(() => {
      const currentLogCount = bootLogs.length;
      if (currentLogCount < logs.length) {
        setBootLogs((prev) => [...prev, logs[currentLogCount]]);
      } else {
        clearInterval(logInterval);
      }
    }, 400);

    return () => clearInterval(logInterval);
  }, [bootLogs]);

  const handleInitialize = () => {
    setLoaded(true);
  };

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          key="boot-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.0, ease: 'easeInOut' } }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: '#050816',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            fontFamily: "'Space Grotesk', sans-serif",
            padding: '2rem',
            overflow: 'hidden',
          }}
        >
          {/* Cyber grid background layer */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage: 'radial-gradient(circle, rgba(0, 191, 255, 0.05) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              opacity: 0.8,
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '2.5rem',
              width: '100%',
              maxWidth: '550px',
              zIndex: 10,
            }}
          >
            {/* Holographic Circular Loading Spinner */}
            <div style={{ position: 'relative', width: '150px', height: '150px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              {/* Outer spinning ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
                style={{
                  position: 'absolute',
                  width: '140px',
                  height: '140px',
                  borderRadius: '50%',
                  border: '1.5px dashed rgba(0, 191, 255, 0.4)',
                  boxShadow: '0 0 15px rgba(0, 191, 255, 0.1)',
                }}
              />
              
              {/* Inner counter-spinning ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                style={{
                  position: 'absolute',
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  border: '2px dashed rgba(255, 215, 0, 0.3)',
                }}
              />

              {/* Core SVG Progress Ring */}
              <svg width="150" height="150" viewBox="0 0 150 150" style={{ transform: 'rotate(-90deg)', position: 'absolute' }}>
                <circle cx="75" cy="75" r="64" fill="none" stroke="rgba(0,191,255,0.05)" strokeWidth="4" />
                <motion.circle
                  cx="75"
                  cy="75"
                  r="64"
                  fill="none"
                  stroke={showButton ? 'var(--gold-accent)' : 'var(--electric-blue)'}
                  strokeWidth="4"
                  strokeDasharray={2 * Math.PI * 64}
                  strokeDashoffset={2 * Math.PI * 64 * (1 - loadingProgress / 100)}
                  strokeLinecap="round"
                  style={{
                    filter: showButton 
                      ? 'drop-shadow(0 0 8px var(--gold-accent))' 
                      : 'drop-shadow(0 0 8px var(--electric-blue))',
                    transition: 'stroke 0.3s ease',
                  }}
                />
              </svg>

              {/* Center digital counter */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 5 }}>
                <span style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: showButton ? 'var(--gold-accent)' : 'var(--white)', textShadow: '0 0 10px rgba(255,255,255,0.2)' }}>
                  {loadingProgress}%
                </span>
                <span style={{ fontSize: '0.65rem', letterSpacing: '2px', color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase', marginTop: '-3px' }}>
                  System
                </span>
              </div>
            </div>

            {/* Glowing diagnostics logger block */}
            <div
              className="glass-panel"
              style={{
                width: '100%',
                padding: '1.25rem',
                borderColor: showButton ? 'rgba(255, 215, 0, 0.3)' : 'rgba(0, 191, 255, 0.2)',
                background: 'rgba(5, 8, 22, 0.85)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
                boxShadow: showButton 
                  ? '0 0 25px rgba(255, 215, 0, 0.15)' 
                  : '0 8px 32px 0 rgba(0, 0, 0, 0.4)',
              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.5rem', marginBottom: '0.2rem' }}>
                <span className="accent-text" style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '2px' }}>
                  LAB MODULE INITIALIZER v1.2
                </span>
                <span className="blue-glow" style={{ fontSize: '0.75rem', fontFamily: 'monospace' }}>
                  ONLINE
                </span>
              </div>

              {/* Logs */}
              <div
                style={{
                  height: '110px',
                  fontFamily: 'monospace',
                  fontSize: '0.78rem',
                  color: 'rgba(255,255,255,0.65)',
                  overflowY: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                }}
              >
                {bootLogs.map((log, index) => (
                  <div key={index} style={{ display: 'flex', gap: '0.4rem' }}>
                    <span style={{ color: 'var(--electric-blue)' }}>&gt;</span>
                    <span>{log}</span>
                  </div>
                ))}
                {bootLogs.length < logs.length && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    style={{ color: 'var(--gold-accent)' }}
                  >
                    █
                  </motion.span>
                )}
              </div>
            </div>

            {/* Launch button */}
            <div style={{ width: '100%', minHeight: '50px', display: 'flex', justifyContent: 'center' }}>
              <AnimatePresence>
                {showButton && (
                  <motion.button
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleInitialize}
                    className="btn-neon"
                    style={{
                      width: '100%',
                      padding: '0.85rem',
                      textTransform: 'uppercase',
                      fontSize: '0.85rem',
                      letterSpacing: '3px',
                      borderColor: 'var(--gold-accent)',
                      color: 'var(--gold-accent)',
                    }}
                  >
                    ENTER LABORATORY
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
