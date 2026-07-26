import React, { useEffect } from 'react';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { PortfolioOverlay } from '../overlay/PortfolioOverlay';

/** Static HTML fallback when WebGL is unavailable */
export const StaticFallback: React.FC = () => {
  const { setLoaded, setScrollProgress } = usePortfolioStore();

  useEffect(() => {
    setLoaded(true);
  }, [setLoaded]);

  useEffect(() => {
    const handleScroll = () => {
      const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScrollHeight <= 0) return;
      setScrollProgress(window.scrollY / totalScrollHeight);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setScrollProgress]);

  return (
    <div className="static-fallback">
      <header
        style={{
          padding: '2rem 1.5rem 1rem',
          textAlign: 'center',
          borderBottom: '1px solid rgba(255, 215, 0, 0.2)',
        }}
      >
        <p className="accent-text text-label" style={{ letterSpacing: '4px', marginBottom: '0.5rem' }}>
          SPATIAL AI LABORATORY
        </p>
        <h1 className="display-title display-title--hero">Navaddip Chowdary</h1>
        <p className="text-muted" style={{ marginTop: '0.5rem' }}>
          Applied AI/ML Engineer — static view (WebGL unavailable)
        </p>
      </header>
      <PortfolioOverlay />
    </div>
  );
};
