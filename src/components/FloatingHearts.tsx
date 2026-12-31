import React, { useMemo } from 'react';
import { useDeviceQuality } from '../hooks/useDeviceQuality';

interface FloatingHeartsProps {
  count?: number;
  includePetals?: boolean;
  className?: string;
}

export const FloatingHearts: React.FC<FloatingHeartsProps> = ({
  count = 20,
  includePetals = true,
  className = '',
}) => {
  const { particleMultiplier, reducedMotion } = useDeviceQuality();
  const actualCount = Math.max(6, Math.floor(count * particleMultiplier));

  const items = useMemo(() => {
    return Array.from({ length: actualCount }, (_, i) => {
      const isPetal = includePetals && i % 3 === 0;
      return {
        id: i,
        left: `${(i * 19 + (i % 5) * 7) % 96}%`,
        delay: `${(i * 0.7) % 9}s`,
        duration: `${9 + (i % 7) * 2.1}s`,
        size: isPetal ? 10 + (i % 8) : 11 + (i % 10),
        color: i % 2 === 0 ? '#FFB6D5' : '#EAAA00',
        isPetal,
        opacity: 0.28 + (i % 4) * 0.14,
      };
    });
  }, [actualCount, includePetals]);

  if (reducedMotion) return null;

  return (
    <div className={`pointer-events-none fixed inset-0 overflow-hidden z-10 ${className}`}>
      <style>{`
        @keyframes floatUpRomantic {
          0% {
            transform: translateY(105vh) translateX(0px) rotate(0deg) scale(0.8);
            opacity: 0;
          }
          15% {
            opacity: var(--item-opacity, 0.5);
          }
          85% {
            opacity: var(--item-opacity, 0.5);
          }
          100% {
            transform: translateY(-12vh) translateX(28px) rotate(24deg) scale(1.1);
            opacity: 0;
          }
        }
      `}</style>
      {items.map((item) => (
        <div
          key={item.id}
          style={{
            left: item.left,
            bottom: '-10vh',
            animation: `floatUpRomantic ${item.duration} linear ${item.delay} infinite`,
            ['--item-opacity' as string]: item.opacity,
          }}
          className="absolute"
        >
          {item.isPetal ? (
            <div
              style={{
                width: item.size,
                height: item.size * 1.4,
                background: `linear-gradient(135deg, #FFB6D5, #DFAE87)`,
                borderRadius: '70% 10% 70% 10%',
                boxShadow: '0 0 10px rgba(255,182,213,0.4)',
              }}
            />
          ) : (
            <svg
              width={item.size}
              height={item.size}
              viewBox="0 0 24 24"
              fill={item.color}
              style={{ filter: `drop-shadow(0 0 8px ${item.color})` }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
};
