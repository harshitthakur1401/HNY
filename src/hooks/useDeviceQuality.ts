import { useEffect, useState } from 'react';

export interface DeviceQuality {
  isMobile: boolean;
  reducedMotion: boolean;
  starCount: number;
  particleMultiplier: number;
  dpr: [number, number];
}

export function useDeviceQuality(): DeviceQuality {
  const [quality, setQuality] = useState<DeviceQuality>(() => {
    const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;
    const reducedMotion =
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;
    return {
      isMobile,
      reducedMotion,
      starCount: reducedMotion ? 350 : isMobile ? 900 : 2000,
      particleMultiplier: reducedMotion ? 0.3 : isMobile ? 0.6 : 1,
      dpr: isMobile ? [1, 1.5] : [1, 2],
    };
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const isMobile = window.innerWidth < 768;
      const reducedMotion = mq.matches;
      setQuality({
        isMobile,
        reducedMotion,
        starCount: reducedMotion ? 350 : isMobile ? 900 : 2000,
        particleMultiplier: reducedMotion ? 0.3 : isMobile ? 0.6 : 1,
        dpr: isMobile ? [1, 1.5] : [1, 2],
      });
    };

    window.addEventListener('resize', update);
    mq.addEventListener('change', update);
    return () => {
      window.removeEventListener('resize', update);
      mq.removeEventListener('change', update);
    };
  }, []);

  return quality;
}
