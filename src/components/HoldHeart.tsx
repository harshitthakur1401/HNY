import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Gift } from 'lucide-react';
import { LOVE_DATA } from '../data/loveData';
import { FloatingHearts } from './FloatingHearts';
import { soundEngine } from '../utils/soundEngine';

interface HoldHeartProps {
  onComplete: () => void;
}

const HOLD_DURATION_MS = 2500;

export const HoldHeart: React.FC<HoldHeartProps> = ({ onComplete }) => {
  const [isHolding, setIsHolding] = useState(false);
  const [progress, setProgress] = useState(0); // 0 to 1
  const [completed, setCompleted] = useState(false);

  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const lastBeatRef = useRef<number>(0);

  useEffect(() => {
    if (!isHolding || completed) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    startTimeRef.current = performance.now() - progress * HOLD_DURATION_MS;

    const tick = (now: number) => {
      const elapsed = now - startTimeRef.current;
      const next = Math.min(1, elapsed / HOLD_DURATION_MS);
      setProgress(next);

      if (now - lastBeatRef.current > 520) {
        soundEngine.playHeartbeat();
        lastBeatRef.current = now;
      }

      if (next >= 1) {
        setCompleted(true);
        setIsHolding(false);
        soundEngine.playGiftOpen();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isHolding, completed]);

  // Smoothly decay progress if user releases early
  useEffect(() => {
    if (isHolding || completed || progress === 0) return;
    const decay = window.setInterval(() => {
      setProgress((prev) => {
        if (prev <= 0.02) {
          window.clearInterval(decay);
          return 0;
        }
        return prev - 0.03;
      });
    }, 30);
    return () => window.clearInterval(decay);
  }, [isHolding, completed, progress]);

  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-6 py-20 overflow-hidden bg-gradient-to-b from-[#16091F] via-[#2b0b2d] to-[#16091F]">
      <FloatingHearts count={completed ? 30 : isHolding ? 24 : 12} includePetals={false} />

      {/* Soft radial glow behind heart */}
      <div
        className="pointer-events-none absolute w-[420px] h-[420px] rounded-full blur-3xl transition-all duration-300"
        style={{
          background: completed
            ? 'radial-gradient(circle, rgba(255,182,213,0.4) 0%, rgba(234,170,0,0.18) 50%, transparent 75%)'
            : `radial-gradient(circle, rgba(255,182,213,${0.15 + progress * 0.35}) 0%, transparent 70%)`,
          transform: `scale(${1 + progress * 0.45})`,
        }}
      />

      <div className="relative z-20 max-w-2xl mx-auto text-center flex flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-metallic-silver tracking-wide"
        >
          {LOVE_DATA.holdSurprise.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-3 text-sm sm:text-lg text-[#DDE3E8]/80 max-w-md"
        >
          {LOVE_DATA.holdSurprise.subtitle}
        </motion.p>

        {/* Interactive Hold Heart */}
        <div className="relative my-12 flex items-center justify-center">
          <svg className="w-48 h-48 -rotate-90" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke="rgba(221, 227, 232, 0.14)"
              strokeWidth="4"
              fill="none"
            />
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke="url(#heartProgressGrad)"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-[stroke-dashoffset] duration-75"
            />
            <defs>
              <linearGradient id="heartProgressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFB6D5" />
                <stop offset="50%" stopColor="#EAAA00" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
            </defs>
          </svg>

          <button
            type="button"
            disabled={completed}
            onPointerDown={() => {
              if (!completed) {
                soundEngine.startOnInteraction();
                setIsHolding(true);
              }
            }}
            onPointerUp={() => setIsHolding(false)}
            onPointerLeave={() => setIsHolding(false)}
            onPointerCancel={() => setIsHolding(false)}
            onContextMenu={(e) => e.preventDefault()}
            style={{
              transform: `scale(${completed ? 1.15 : 1 + progress * 0.28})`,
            }}
            className="absolute w-32 h-32 rounded-full flex items-center justify-center glass-luxury border border-[#FFB6D5]/40 shadow-[0_0_40px_rgba(255,182,213,0.35)] touch-none select-none cursor-pointer transition-transform duration-150"
            aria-label="Tap and hold heart"
          >
            <Heart
              className={`w-16 h-16 transition-all duration-200 ${
                isHolding
                  ? 'text-[#ff70a6] fill-[#ff70a6] animate-[pulse_0.55s_ease-in-out_infinite]'
                  : completed
                  ? 'text-[#FFB6D5] fill-[#FFB6D5]'
                  : 'text-[#FFB6D5] fill-[#FFB6D5]/80'
              }`}
              style={{
                filter: 'drop-shadow(0 0 18px rgba(255, 182, 213, 0.85))',
              }}
            />
          </button>

          {/* Explosion particles on completion */}
          <AnimatePresence>
            {completed &&
              Array.from({ length: 20 }).map((_, idx) => {
                const angle = (Math.PI * 2 * idx) / 20;
                const dist = 110 + (idx % 4) * 35;
                return (
                  <motion.span
                    key={idx}
                    initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                    animate={{
                      x: Math.cos(angle) * dist,
                      y: Math.sin(angle) * dist,
                      scale: 1.2,
                      opacity: 0,
                    }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                    className="pointer-events-none absolute text-lg"
                  >
                    {idx % 2 === 0 ? '❤️' : '✨'}
                  </motion.span>
                );
              })}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          {!completed ? (
            <motion.p
              key="instruction"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs sm:text-sm tracking-[0.22em] uppercase font-semibold text-[#FFB6D5]"
            >
              {isHolding
                ? LOVE_DATA.holdSurprise.holdingInstruction
                : LOVE_DATA.holdSurprise.instruction}
            </motion.p>
          ) : (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="flex flex-col items-center space-y-4"
            >
              <p className="font-serif-luxury italic text-2xl sm:text-3xl text-[#FFB6D5] text-glow-pink">
                “{LOVE_DATA.holdSurprise.revealedMessage}”
              </p>
              <p className="text-sm sm:text-base text-[#DDE3E8]/85">
                {LOVE_DATA.holdSurprise.revealedSubtext}
              </p>
              <button
                onClick={() => {
                  soundEngine.playTransition();
                  onComplete();
                }}
                className="mt-4 px-8 py-4 rounded-full btn-luxury-glow text-sm sm:text-base font-semibold tracking-[0.14em] text-white flex items-center gap-3 cursor-pointer"
              >
                <Gift className="w-4 h-4 text-[#EAAA00]" />
                <span>{LOVE_DATA.holdSurprise.ctaLabel}</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
