import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { LOVE_DATA } from '../data/loveData';
import { soundEngine } from '../utils/soundEngine';

interface GoldenTicketProps {
  onClaim: () => void;
}

export const GoldenTicket: React.FC<GoldenTicketProps> = ({ onClaim }) => {
  const [claimed, setClaimed] = useState(false);

  const handleClaim = () => {
    if (claimed) return;
    setClaimed(true);
    soundEngine.playTicketReveal();
    window.setTimeout(() => {
      onClaim();
    }, 1550);
  };

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-6 py-20 overflow-hidden bg-gradient-to-b from-[#16091F] via-[#2c0b2e] to-[#16091F]">
      {/* Heart-shaped particle transition on claim */}
      <AnimatePresence>
        {claimed && (
          <div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center">
            {Array.from({ length: 28 }).map((_, i) => {
              const t = (Math.PI * 2 * i) / 28;
              // Parametric heart curve
              const hx = 16 * Math.pow(Math.sin(t), 3) * 14;
              const hy =
                -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) *
                14;
              return (
                <motion.div
                  key={i}
                  initial={{ x: 0, y: 0, scale: 0.3, opacity: 1 }}
                  animate={{ x: hx, y: hy, scale: 1.35, opacity: 0 }}
                  transition={{ duration: 1.35, ease: 'easeOut' }}
                  className="absolute text-lg text-[#FFB6D5] drop-shadow-[0_0_12px_#FFB6D5]"
                >
                  ❤️
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      <div className="relative z-20 w-full max-w-2xl perspective-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.94 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            rotateY: claimed ? 180 : 0,
          }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative w-full"
        >
          {/* Front of Golden Ticket */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className="relative rounded-3xl p-1 bg-gradient-to-br from-[#fff3c4] via-[#EAAA00] to-[#9b6b00] shadow-[0_0_60px_rgba(234,170,0,0.35),0_25px_70px_rgba(0,0,0,0.75)]"
          >
            {/* Ticket Perforations (Left & Right notches) */}
            <div className="hidden sm:block absolute -left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#1b0824] border-r border-[#EAAA00]/60 z-20" />
            <div className="hidden sm:block absolute -right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#1b0824] border-l border-[#EAAA00]/60 z-20" />

            <div className="relative rounded-[20px] bg-gradient-to-br from-[#2a1704] via-[#1c0f04] to-[#2e1a05] px-6 sm:px-10 py-8 sm:py-10 border border-[#ffd966]/40 overflow-hidden">
              {/* Subtle metallic sheen */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,223,128,0.16),transparent_55%),radial-gradient(circle_at_80%_85%,rgba(223,174,135,0.14),transparent_50%)]" />

              {/* Inner decorative border */}
              <div className="relative border border-[#EAAA00]/45 rounded-2xl p-5 sm:p-8">
                <div className="flex items-center justify-between text-[#EAAA00] mb-4">
                  <Heart className="w-4 h-4 fill-[#EAAA00]/40" />
                  <span className="text-[10px] sm:text-xs tracking-[0.28em] uppercase font-semibold text-[#ffd966]">
                    VIP FOREVER PASS • 2027
                  </span>
                  <Heart className="w-4 h-4 fill-[#EAAA00]/40" />
                </div>

                <h2 className="text-center font-serif-luxury text-2xl sm:text-4xl font-bold tracking-wide text-metallic-gold-silver">
                  {LOVE_DATA.goldenTicket.title}
                </h2>

                <div className="mt-4 text-center">
                  <span className="inline-block px-4 py-1 rounded-full bg-[#EAAA00]/15 border border-[#EAAA00]/50 text-xs sm:text-sm tracking-[0.2em] font-semibold text-[#ffd966]">
                    RECIPIENT: {LOVE_DATA.goldenTicket.recipient}
                  </span>
                </div>

                <div className="my-6 h-px bg-gradient-to-r from-transparent via-[#EAAA00]/60 to-transparent" />

                <div className="space-y-3.5 text-sm sm:text-base text-[#f7ebd2]/90 leading-relaxed font-serif-luxury text-center sm:text-left">
                  {LOVE_DATA.goldenTicket.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="my-6 h-px bg-gradient-to-r from-transparent via-[#EAAA00]/60 to-transparent" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#ffd966] font-medium tracking-wider">
                  {LOVE_DATA.goldenTicket.footerLines.map((line, i) => (
                    <p key={i} className={i % 2 === 1 ? 'sm:text-right' : ''}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Back of Ticket (revealed briefly during 3D flip) */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
            className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#EAAA00] via-[#DFAE87] to-[#3A0F34] p-1 flex items-center justify-center shadow-[0_0_60px_rgba(255,182,213,0.4)]"
          >
            <div className="w-full h-full rounded-[20px] bg-[#16091F]/95 flex flex-col items-center justify-center p-8 text-center">
              <Sparkles className="w-12 h-12 text-[#EAAA00] mb-4 animate-spin" />
              <p className="font-serif-luxury text-3xl sm:text-4xl text-metallic-gold-silver">
                Ticket Claimed Forever ❤️
              </p>
              <p className="mt-2 text-sm text-[#FFB6D5]">Opening our memories...</p>
            </div>
          </div>
        </motion.div>

        {/* Claim CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-8 flex justify-center"
        >
          <button
            onClick={handleClaim}
            disabled={claimed}
            className="px-8 py-4 rounded-full btn-luxury-glow text-sm sm:text-base font-semibold tracking-[0.14em] text-white flex items-center gap-3 cursor-pointer"
          >
            <Heart className="w-4 h-4 text-[#FFB6D5] fill-[#FFB6D5]" />
            <span>{LOVE_DATA.goldenTicket.ctaLabel}</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
