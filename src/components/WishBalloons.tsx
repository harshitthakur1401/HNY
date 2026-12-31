import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, RotateCcw, ArrowRight } from 'lucide-react';
import { LOVE_DATA, type WishItem } from '../data/loveData';
import { soundEngine } from '../utils/soundEngine';

interface WishBalloonsProps {
  onNextSection: () => void;
}

const BALLOON_STYLES: Record<
  WishItem['color'],
  { gradient: string; glow: string; border: string }
> = {
  pink: {
    gradient: 'radial-gradient(circle at 32% 28%, #ffe3ef, #FFB6D5 48%, #b83b74 100%)',
    glow: 'rgba(255, 182, 213, 0.55)',
    border: '#FFB6D5',
  },
  gold: {
    gradient: 'radial-gradient(circle at 32% 28%, #fff6cc, #EAAA00 50%, #996b00 100%)',
    glow: 'rgba(234, 170, 0, 0.55)',
    border: '#EAAA00',
  },
  silver: {
    gradient: 'radial-gradient(circle at 32% 28%, #ffffff, #DDE3E8 52%, #7d8b99 100%)',
    glow: 'rgba(221, 227, 232, 0.5)',
    border: '#DDE3E8',
  },
  purple: {
    gradient: 'radial-gradient(circle at 32% 28%, #ebd6ff, #9b5de5 52%, #3A0F34 100%)',
    glow: 'rgba(155, 93, 229, 0.55)',
    border: '#c77dff',
  },
  red: {
    gradient: 'radial-gradient(circle at 32% 28%, #ffd1dc, #e63963 50%, #7d112b 100%)',
    glow: 'rgba(230, 57, 99, 0.55)',
    border: '#ff758f',
  },
  lavender: {
    gradient: 'radial-gradient(circle at 32% 28%, #f3e8ff, #c8a2ff 50%, #6b3fa0 100%)',
    glow: 'rgba(200, 162, 255, 0.5)',
    border: '#e0c3fc',
  },
};

const SIZE_CLASSES: Record<WishItem['size'], string> = {
  sm: 'w-20 h-24 sm:w-24 sm:h-28',
  md: 'w-24 h-28 sm:w-28 sm:h-32',
  lg: 'w-28 h-32 sm:w-32 sm:h-36',
};

export const WishBalloons: React.FC<WishBalloonsProps> = ({ onNextSection }) => {
  const [poppedIds, setPoppedIds] = useState<string[]>([]);
  const [activeWish, setActiveWish] = useState<WishItem | null>(null);
  const [burstingId, setBurstingId] = useState<string | null>(null);

  const handlePopBalloon = (wish: WishItem) => {
    soundEngine.playBalloonPop();
    setBurstingId(wish.id);
    window.setTimeout(() => {
      setPoppedIds((prev) => (prev.includes(wish.id) ? prev : [...prev, wish.id]));
      setBurstingId(null);
      setActiveWish(wish);
    }, 280);
  };

  const handleReset = () => {
    setPoppedIds([]);
    setActiveWish(null);
  };

  return (
    <section className="relative min-h-[100dvh] w-full px-4 sm:px-8 pt-24 pb-32 overflow-hidden bg-gradient-to-b from-[#110618] via-[#240a2b] to-[#16091F] flex flex-col items-center justify-between">
      {/* Subtle twinkling stars */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            style={{
              left: `${(i * 29 + 7) % 98}%`,
              top: `${(i * 19 + 4) % 92}%`,
              animationDelay: `${(i * 0.4) % 4}s`,
            }}
            className="absolute w-1 h-1 rounded-full bg-white/70 animate-pulse"
          />
        ))}
      </div>

      {/* Heading */}
      <div className="relative z-20 text-center max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-[0.3em] text-[#EAAA00] font-semibold">
          New Year Wishes
        </span>
        <h2 className="mt-2 font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-bold text-metallic-gold-silver">
          {LOVE_DATA.wishes.heading}
        </h2>
        <p className="mt-3 text-sm sm:text-lg text-[#DDE3E8]/85">
          {LOVE_DATA.wishes.subtitle}
        </p>
      </div>

      {/* Floating Balloons Grid */}
      <div className="relative z-20 my-12 w-full max-w-5xl grid grid-cols-2 sm:grid-cols-3 gap-y-12 gap-x-6 place-items-center">
        {LOVE_DATA.wishes.items.map((wish, idx) => {
          const isPopped = poppedIds.includes(wish.id);
          const isBursting = burstingId === wish.id;
          const style = BALLOON_STYLES[wish.color];

          if (isPopped) {
            return (
              <div
                key={wish.id}
                onClick={() => setActiveWish(wish)}
                className="flex flex-col items-center justify-center h-40 cursor-pointer group"
              >
                <div className="px-4 py-2 rounded-full glass-luxury border border-white/15 text-xs text-[#FFB6D5] group-hover:border-[#EAAA00]/60 transition-all">
                  ✨ {wish.title} (Read again)
                </div>
              </div>
            );
          }

          return (
            <motion.div
              key={wish.id}
              animate={{
                y: [0, -14 - (idx % 3) * 4, 0],
                x: [0, idx % 2 === 0 ? 6 : -6, 0],
                scale: isBursting ? 1.35 : 1,
                opacity: isBursting ? 0 : 1,
              }}
              transition={{
                y: { repeat: Infinity, duration: 4.5 + (idx % 3), ease: 'easeInOut' },
                x: { repeat: Infinity, duration: 5.5 + (idx % 2), ease: 'easeInOut' },
                scale: { duration: 0.25 },
                opacity: { duration: 0.25 },
              }}
              whileHover={{ scale: 1.08 }}
              onClick={() => handlePopBalloon(wish)}
              className="relative flex flex-col items-center cursor-pointer select-none group"
            >
              {/* Balloon Body */}
              <div
                style={{
                  background: style.gradient,
                  boxShadow: `0 0 32px ${style.glow}, inset -8px -12px 20px rgba(0,0,0,0.25)`,
                }}
                className={`${SIZE_CLASSES[wish.size]} rounded-[50%_50%_46%_46%/44%_44%_56%_56%] relative flex items-center justify-center transition-transform`}
              >
                {/* Specular highlight */}
                <div className="absolute top-3 left-4 w-4 h-7 rounded-full bg-white/45 rotate-[-25deg] blur-[1px]" />
                <Sparkles className="w-5 h-5 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Balloon Knot */}
              <div
                style={{ background: style.border }}
                className="w-2.5 h-2 rounded-b-full -mt-0.5"
              />

              {/* String */}
              <svg width="20" height="58" viewBox="0 0 20 58" className="opacity-70">
                <path
                  d="M10 0 Q 15 15, 8 30 T 11 58"
                  stroke="#DDE3E8"
                  strokeWidth="1.2"
                  fill="none"
                />
              </svg>

              {/* Heart burst particles when popping */}
              {isBursting &&
                Array.from({ length: 10 }).map((_, pIdx) => {
                  const angle = (Math.PI * 2 * pIdx) / 10;
                  return (
                    <motion.span
                      key={pIdx}
                      initial={{ x: 0, y: 0, opacity: 1 }}
                      animate={{
                        x: Math.cos(angle) * 65,
                        y: Math.sin(angle) * 65,
                        opacity: 0,
                      }}
                      transition={{ duration: 0.4 }}
                      className="absolute top-10 text-sm pointer-events-none"
                    >
                      ❤️
                    </motion.span>
                  );
                })}
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Actions */}
      <div className="relative z-20 flex flex-wrap items-center justify-center gap-4">
        {poppedIds.length > 0 && (
          <button
            onClick={handleReset}
            className="px-5 py-3 rounded-full glass-luxury border border-white/20 text-xs sm:text-sm text-[#DDE3E8] hover:text-white flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[#FFB6D5]" />
            <span>Float Balloons Again</span>
          </button>
        )}

        <button
          onClick={() => {
            soundEngine.playTransition();
            onNextSection();
          }}
          className="px-8 py-4 rounded-full btn-luxury-glow text-sm sm:text-base font-semibold tracking-[0.14em] text-white flex items-center gap-3 cursor-pointer"
        >
          <span>Our Forever Promise</span>
          <ArrowRight className="w-4 h-4 text-[#EAAA00]" />
        </button>
      </div>

      {/* Wish Glassmorphism Modal */}
      <AnimatePresence>
        {activeWish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveWish(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.85, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.85, y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full rounded-3xl glass-luxury glass-gold-border p-7 sm:p-9 text-center"
            >
              <button
                onClick={() => setActiveWish(null)}
                aria-label="Close wish"
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAAA00]/15 border border-[#EAAA00]/40 text-xs uppercase tracking-[0.2em] text-[#EAAA00] font-semibold">
                {activeWish.title}
              </span>

              <p className="mt-6 font-serif-luxury text-2xl sm:text-3xl leading-relaxed text-white">
                “{activeWish.text}”
              </p>

              <div className="mt-6 text-xs text-[#FFB6D5] tracking-wider uppercase">
                With all my love — Forever Yours ❤️
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
