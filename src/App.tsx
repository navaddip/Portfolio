import React, { useEffect, lazy, Suspense } from 'react';
import { usePortfolioStore } from './store/usePortfolioStore';
import { BootSequence } from './scenes/Zone0_Boot/BootSequence';
import { WebGLBoundary } from './components/ui/WebGLBoundary';
import { StaticFallback } from './components/fallback/StaticFallback';
import { PortfolioOverlay } from './components/overlay/PortfolioOverlay';
import { useDeviceCapabilities } from './hooks/useDeviceCapabilities';
import { isWebGLAvailable } from './utils/webglSupport';

const SceneCanvas = lazy(() =>
  import('./components/scene/SceneCanvas').then((m) => ({ default: m.SceneCanvas }))
);

const webglSupported = isWebGLAvailable();

const App: React.FC = () => {
  const { isLoaded, setScrollProgress, setPrefersReducedMotion } = usePortfolioStore();
  const { isMobile, isLowPower } = useDeviceCapabilities();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionQueryChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleMotionQueryChange);
    return () => mediaQuery.removeEventListener('change', handleMotionQueryChange);
  }, [setPrefersReducedMotion]);

  useEffect(() => {
    if (!isLoaded) return;

    const handleScroll = () => {
      const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScrollHeight <= 0) return;
      setScrollProgress(window.scrollY / totalScrollHeight);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setScrollProgress, isLoaded]);

  useEffect(() => {
    const overflow = isLoaded ? '' : 'hidden';
    document.body.style.overflow = overflow;
    document.documentElement.style.overflow = overflow;

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isLoaded]);

  if (!webglSupported) {
    return (
      <WebGLBoundary>
        <StaticFallback />
      </WebGLBoundary>
    );
  }

  return (
    <WebGLBoundary>
      <BootSequence />

      {isLoaded && (
        <Suspense fallback={null}>
          <SceneCanvas isMobile={isMobile} isLowPower={isLowPower} />
        </Suspense>
      )}

      {isLoaded && <PortfolioOverlay />}
    </WebGLBoundary>
  );
};

export default App;
