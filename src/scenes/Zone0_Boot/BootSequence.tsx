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
    'LOADING SPATIAL COMPONENTS...',
    'CALIBRATING CAMERA TRAVEL PATH...',
    'SECURE HOLOGRAPHIC CONNECTION ESTABLISHED.',
  ];

  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 12) + 8;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setLoadingProgress(100);
        setShowButton(true);
      } else {
        setLoadingProgress(progress);
      }
    }, 90);

    return () => clearInterval(interval);
  }, [setLoadingProgress]);

  useEffect(() => {
    const logInterval = setInterval(() => {
      setBootLogs((prev) => {
        if (prev.length >= logs.length) {
          clearInterval(logInterval);
          return prev;
        }
        return [...prev, logs[prev.length]];
      });
    }, 220);

    return () => clearInterval(logInterval);
  }, [logs.length]);

  const handleInitialize = () => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    setLoaded(true);
  };

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          key="boot-screen"
          className="boot-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            backgroundColor: '#050816',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            fontFamily: 'var(--font-body)',
            padding: '2rem',
            overflow: 'hidden',
          }}
        >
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
              gap: '2rem',
              width: '100%',
              maxWidth: '550px',
              zIndex: 10,
            }}
          >
            <div style={{ position: 'relative', width: '130px', height: '130px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
                style={{
                  position: 'absolute',
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  border: '1.5px dashed rgba(0, 191, 255, 0.4)',
                }}
              />

              <svg width="130" height="130" viewBox="0 0 130 130" style={{ transform: 'rotate(-90deg)', position: 'absolute' }}>
                <circle cx="65" cy="65" r="54" fill="none" stroke="rgba(0,191,255,0.05)" strokeWidth="4" />
                <motion.circle
                  cx="65"
                  cy="65"
                  r="54"
                  fill="none"
                  stroke={showButton ? 'var(--gold-accent)' : 'var(--electric-blue)'}
                  strokeWidth="4"
                  strokeDasharray={2 * Math.PI * 54}
                  strokeDashoffset={2 * Math.PI * 54 * (1 - loadingProgress / 100)}
                  strokeLinecap="round"
                  style={{
                    filter: showButton
                      ? 'drop-shadow(0 0 8px var(--gold-accent))'
                      : 'drop-shadow(0 0 8px var(--electric-blue))',
                    transition: 'stroke 0.3s ease',
                  }}
                />
              </svg>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 5 }}>
                <span
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    fontFamily: 'var(--font-display)',
                    color: showButton ? 'var(--gold-accent)' : 'var(--white)',
                  }}
                >
                  {loadingProgress}%
                </span>
              </div>
            </div>

            <div
              className="glass-panel"
              style={{
                width: '100%',
                padding: '1rem',
                borderColor: showButton ? 'rgba(255, 215, 0, 0.3)' : 'rgba(0, 191, 255, 0.2)',
                background: 'rgba(5, 8, 22, 0.85)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                  paddingBottom: '0.4rem',
                }}
              >
                <span className="accent-text text-label" style={{ fontWeight: 700, letterSpacing: '2px' }}>
                  LAB MODULE INITIALIZER
                </span>
                <span className="blue-glow text-label" style={{ fontFamily: 'monospace' }}>
                  ONLINE
                </span>
              </div>

              <div
                style={{
                  height: '90px',
                  fontFamily: 'monospace',
                  fontSize: '0.75rem',
                  color: 'rgba(255,255,255,0.65)',
                  overflowY: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.3rem',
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

            <div style={{ width: '100%', minHeight: '46px', display: 'flex', justifyContent: 'center' }}>
              <AnimatePresence>
                {showButton && (
                  <motion.button
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleInitialize}
                    className="btn-neon"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      textTransform: 'uppercase',
                      fontSize: '0.85rem',
                      letterSpacing: '3px',
                      borderColor: 'var(--gold-accent)',
                      color: 'var(--gold-accent)',
                    }}
                  >
                    Enter Laboratory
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
