import { useEffect, useState } from 'react';

const MOBILE_BREAKPOINT = 768;

export function useDeviceCapabilities() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < MOBILE_BREAKPOINT : false
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isLowPower =
    isMobile ||
    (typeof navigator !== 'undefined' &&
      ((navigator.hardwareConcurrency ?? 8) <= 4 ||
        /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)));

  return { isMobile, isLowPower };
}
