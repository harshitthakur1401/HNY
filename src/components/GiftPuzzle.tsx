import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, HelpCircle } from 'lucide-react';
import { LOVE_DATA } from '../data/loveData';
import { Fireworks } from './Fireworks';
import { soundEngine } from '../utils/soundEngine';

interface GiftPuzzleProps {
  onGiftOpened: () => void;
}

const CARD_OFFSETS = [
  { x: -34, y: -22, rotate: -10 },
  { x: 32, y: -18, rotate: 9 },
  { x: -24, y: 18, rotate: -6 },
  { x: 28, y: 24, rotate: 12 },
  { x: -8, y: -6, rotate: -3 },
  { x: 10, y: 6, rotate: 5 },
];

export const GiftPuzzle: React.FC<GiftPuzzleProps> = ({ onGiftOpened }) => {
  const cards = LOVE_DATA.giftPuzzle.distractionCards;
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [boxOpened, setBoxOpened] = useState(false);

  const isDiscovered = dismissedIds.length >= 4;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (dismissedIds.length === 0) {
        setShowHint(true);
      }
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [dismissedIds.length]);

  const dismissCard = (id: string) => {
    setDismissedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    soundEngine.playTransition();
  };

  const handleOpenBox = () => {
    if (!isDiscovered || boxOpened) return;
    setBoxOpened(true);
    soundEngine.playGiftOpen();
    window.setTimeout(() => {
      soundEngine.playTicketReveal();
      onGiftOpened();
    }, 2200);
  };

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-6 py-20 overflow-hidden bg-gradient-to-b from-[#16091F] via-[#2c0d31] to-[#16091F]">
      {boxOpened && <Fireworks intensity="celebration" withSound />}

      {/* Ambient sparkles & ribbons */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={i}
            style={{
              left: `${(i * 17 + 5) % 95}%`,
              top: `${(i * 23 + 10) % 90}%`,
              animationDelay: `${i * 0.35}s`,
            }}
            className="absolute w-1.5 h-1.5 rounded-full bg-[#EAAA00]/60 shadow-[0_0_10px_#EAAA00] animate-pulse"
          />
        ))}
      </div>

      {/* Header */}
      <div className="relative z-20 text-center max-w-xl mx-auto mb-8">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-metallic-gold-silver"
        >
          {LOVE_DATA.giftPuzzle.heading}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-3 text-sm sm:text-base text-[#DDE3E8]/85"
        >
          {LOVE_DATA.giftPuzzle.subtitle}
        </motion.p>
      </div>

      {/* Interactive Stage */}
      <div className="relative z-20 w-full max-w-md h-[360px] sm:h-[400px] flex items-center justify-center select-none">
        {/* Hidden Luxurious 3D Gift Box */}
        <motion.button
          type="button"
          onClick={handleOpenBox}
          disabled={!isDiscovered}
          animate={{
            scale: boxOpened ? 1.15 : isDiscovered ? [1, 1.05, 1] : 0.94,
          }}
          transition={{
            repeat: isDiscovered && !boxOpened ? Infinity : 0,
            duration: 2.2,
          }}
          className={`relative flex flex-col items-center justify-center w-44 h-44 sm:w-52 sm:h-52 rounded-3xl transition-all duration-500 ${
            isDiscovered ? 'cursor-pointer' : 'cursor-default opacity-75'
          }`}
          aria-label="Hidden luxury gift box"
        >
          {/* Glow aura */}
          <div
            className={`absolute inset-0 rounded-full blur-2xl transition-opacity duration-700 ${
              isDiscovered ? 'opacity-100 bg-[#EAAA00]/45' : 'opacity-20 bg-[#FFB6D5]/20'
            }`}
          />

          {/* 3D Gift Box Lid */}
          <motion.div
            animate={
              boxOpened
                ? { y: -70, rotateX: -55, rotateZ: -12, opacity: 0.2 }
                : { y: 0, rotateX: 0, rotateZ: 0, opacity: 1 }
            }
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 w-40 sm:w-48 h-10 rounded-t-xl bg-gradient-to-r from-[#5a144e] via-[#8b1f6c] to-[#5a144e] border border-[#EAAA00]/70 shadow-lg flex items-center justify-center"
          >
            {/* Gold Ribbon Bow */}
            <div className="w-8 h-full bg-gradient-to-b from-[#ffd966] to-[#EAAA00]" />
            <div className="absolute -top-4 flex items-center justify-center gap-1">
              <div className="w-6 h-5 rounded-full border-4 border-[#EAAA00] -rotate-12 bg-[#EAAA00]/20" />
              <div className="w-6 h-5 rounded-full border-4 border-[#EAAA00] rotate-12 bg-[#EAAA00]/20" />
            </div>
          </motion.div>

          {/* 3D Gift Box Base */}
          <div className="relative z-10 w-36 sm:w-44 h-28 sm:h-32 rounded-b-2xl bg-gradient-to-br from-[#3A0F34] via-[#59154c] to-[#230824] border border-[#EAAA00]/60 shadow-[0_20px_50px_rgba(0,0,0,0.75)] flex items-center justify-center overflow-hidden">
            <div className="w-7 h-full bg-gradient-to-b from-[#ffd966] via-[#EAAA00] to-[#b8860b]" />
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-6 bg-gradient-to-r from-[#b8860b] via-[#ffd966] to-[#b8860b] opacity-85" />
            {isDiscovered && !boxOpened && (
              <Sparkles className="absolute w-7 h-7 text-white animate-spin [animation-duration:6s]" />
            )}
          </div>
        </motion.button>

        {/* Flower petals & golden burst when box opens */}
        <AnimatePresence>
          {boxOpened &&
            Array.from({ length: 36 }).map((_, i) => {
              const angle = (Math.PI * 2 * i) / 36;
              const dist = 120 + (i % 5) * 45;
              return (
                <motion.div
                  key={`petal-${i}`}
                  initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist - 40,
                    scale: 1.15,
                    opacity: 0,
                    rotate: i * 45,
                  }}
                  transition={{ duration: 1.7, ease: 'easeOut' }}
                  className="pointer-events-none absolute z-30 text-xl"
                >
                  {i % 3 === 0 ? '🌸' : i % 3 === 1 ? '✨' : '💛'}
                </motion.div>
              );
            })}
        </AnimatePresence>

        {/* Draggable / Swipeable Distraction Cards */}
        <AnimatePresence>
          {cards.map((card, idx) => {
            if (dismissedIds.includes(card.id)) return null;
            const offset = CARD_OFFSETS[idx % CARD_OFFSETS.length];
            return (
              <motion.div
                key={card.id}
                drag
                dragElastic={0.65}
                dragConstraints={{ left: -260, right: 260, top: -220, bottom: 220 }}
                initial={{
                  x: offset.x,
                  y: offset.y,
                  rotate: offset.rotate,
                  scale: 0.92,
                  opacity: 0,
                }}
                animate={{
                  x: offset.x,
                  y: offset.y,
                  rotate: offset.rotate,
                  scale: 1,
                  opacity: 1,
                }}
                exit={{
                  x: offset.x * 6,
                  y: offset.y * 5 - 120,
                  rotate: offset.rotate * 3,
                  opacity: 0,
                  scale: 0.7,
                  transition: { duration: 0.45 },
                }}
                whileHover={{ scale: 1.04 }}
                whileDrag={{ scale: 1.08, cursor: 'grabbing', zIndex: 40 }}
                onDragEnd={(_, info) => {
                  const distance = Math.hypot(info.offset.x, info.offset.y);
                  if (distance > 75) {
                    dismissCard(card.id);
                  }
                }}
                style={{ zIndex: 25 + idx }}
                className="absolute w-52 sm:w-60 h-64 sm:h-72 rounded-2xl glass-luxury glass-gold-border p-5 flex flex-col justify-between cursor-grab touch-none shadow-[0_24px_50px_rgba(0,0,0,0.65)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#EAAA00]">
                    Drag or Swipe
                  </span>
                  <Sparkles className="w-4 h-4 text-[#FFB6D5]" />
                </div>

                <div className="text-center my-auto">
                  <p className="font-serif-luxury text-2xl font-semibold text-metallic-silver">
                    {card.label}
                  </p>
                  <p className="mt-2 text-xs text-[#DDE3E8]/75 italic">{card.note}</p>
                </div>

                <button
                  type="button"
                  onClick={() => dismissCard(card.id)}
                  className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-[11px] uppercase tracking-widest text-[#DDE3E8]/80 transition-colors cursor-pointer"
                >
                  Move Aside →
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Status / Hint */}
      <div className="relative z-20 mt-8 text-center min-h-[2.5rem]">
        {isDiscovered ? (
          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-sm sm:text-base font-medium text-[#EAAA00] text-glow-gold animate-pulse"
          >
            {LOVE_DATA.giftPuzzle.discoveredText}
          </motion.p>
        ) : (
          <p className="text-xs sm:text-sm text-[#DDE3E8]/70 flex items-center justify-center gap-2">
            {showHint && <HelpCircle className="w-4 h-4 text-[#FFB6D5]" />}
            <span>
              {showHint
                ? LOVE_DATA.giftPuzzle.hintText
                : `${cards.length - dismissedIds.length} cards remaining`}
            </span>
          </p>
        )}
      </div>
    </section>
  );
};
