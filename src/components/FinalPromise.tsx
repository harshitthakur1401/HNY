import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RotateCcw } from 'lucide-react';
import { LOVE_DATA } from '../data/loveData';
import { Fireworks } from './Fireworks';
import { FloatingHearts } from './FloatingHearts';
import { useDeviceQuality } from '../hooks/useDeviceQuality';
import { soundEngine } from '../utils/soundEngine';

interface FinalPromiseProps {
  onReplay: () => void;
}

export const FinalPromise: React.FC<FinalPromiseProps> = ({ onReplay }) => {
  const { particleMultiplier, reducedMotion } = useDeviceQuality();
  const fallingCount = Math.max(10, Math.floor(28 * particleMultiplier));

  const fallingStars = useMemo(
    () =>
      Array.from({ length: fallingCount }, (_, i) => ({
        id: i,
        left: `${(i * 17 + 4) % 98}%`,
        delay: `${(i * 0.6) % 7}s`,
        duration: `${6 + (i % 5) * 1.6}s`,
        size: 3 + (i % 4),
      })),
    [fallingCount]
  );

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-8 pt-20 pb-32 overflow-hidden bg-[radial-gradient(ellipse_at_top,#3A0F34_0%,#16091F_55%,#0b0312_100%)]">
      <Fireworks intensity="ambient" />
      <FloatingHearts count={22} includePetals={false} />

      {/* Slowly falling golden stars */}
      {!reducedMotion && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-10">
          <style>{`
            @keyframes fallGoldenStar {
              0% { transform: translateY(-10vh) scale(0.8); opacity: 0; }
              15% { opacity: 0.9; }
              85% { opacity: 0.9; }
              100% { transform: translateY(105vh) scale(1.1); opacity: 0; }
            }
          `}</style>
          {fallingStars.map((star) => (
            <div
              key={star.id}
              style={{
                left: star.left,
                top: '-5vh',
                width: star.size,
                height: star.size,
                animation: `fallGoldenStar ${star.duration} linear ${star.delay} infinite`,
              }}
              className="absolute rounded-full bg-[#EAAA00] shadow-[0_0_10px_#EAAA00]"
            />
          ))}
        </div>
      )}

      <div className="relative z-20 max-w-3xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#FFB6D5] font-semibold"
        >
          {LOVE_DATA.finalPromise.salutation}
        </motion.p>

        <div className="mt-8 space-y-6">
          {LOVE_DATA.finalPromise.lines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25 + i * 0.3 }}
              className="font-serif-luxury text-xl sm:text-3xl text-[#DDE3E8] leading-relaxed whitespace-pre-line"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 1.1 }}
          className="mt-12"
        >
          <p className="text-sm sm:text-lg uppercase tracking-[0.32em] text-[#EAAA00] font-semibold">
            {LOVE_DATA.finalPromise.finalHeadline}
          </p>
          <h2 className="mt-2 font-serif-luxury text-5xl sm:text-7xl md:text-8xl font-bold text-metallic-gold-silver text-glow-gold">
            {LOVE_DATA.finalPromise.finalName}
          </h2>
          <p className="mt-5 font-serif-luxury italic text-lg sm:text-2xl text-[#FFB6D5] text-glow-pink tracking-wide">
            “{LOVE_DATA.finalPromise.finalQuote}”
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mt-12 flex justify-center"
        >
          <button
            onClick={() => {
              soundEngine.playTransition();
              onReplay();
            }}
            className="px-8 py-4 rounded-full btn-luxury-glow text-sm sm:text-base font-semibold tracking-[0.16em] text-white flex items-center gap-3 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[#EAAA00]" />
            <span>{LOVE_DATA.finalPromise.replayLabel}</span>
            <Sparkles className="w-4 h-4 text-[#FFB6D5]" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
