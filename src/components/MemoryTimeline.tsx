import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Calendar, Sparkles, X, ArrowRight } from 'lucide-react';
import { LOVE_DATA, type GalleryPhoto } from '../data/loveData';
import { SafeImage } from './SafeImage';
import { FloatingHearts } from './FloatingHearts';
import { soundEngine } from '../utils/soundEngine';

interface MemoryTimelineProps {
  onNextSection: () => void;
}

export const MemoryTimeline: React.FC<MemoryTimelineProps> = ({ onNextSection }) => {
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const { title, subtitle, milestones, gallery2026Title, gallery2026Photos, endingLine1, endingLine2 } =
    LOVE_DATA.timeline;

  return (
    <section className="relative min-h-[100dvh] w-full px-4 sm:px-8 pt-24 pb-32 overflow-hidden bg-gradient-to-b from-[#16091F] via-[#2b0b2d] to-[#16091F]">
      <FloatingHearts count={14} includePetals />

      <div className="relative z-20 max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-[#EAAA00] font-semibold">
            Our Love Timeline
          </span>
          <h2 className="mt-2 font-serif-luxury text-4xl sm:text-6xl font-bold text-metallic-gold-silver">
            {title}
          </h2>
          <p className="mt-3 font-serif-luxury italic text-lg sm:text-2xl text-[#FFB6D5] text-glow-pink max-w-2xl mx-auto">
            “{subtitle}”
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Glowing Golden Line */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-[#EAAA00] to-transparent shadow-[0_0_16px_rgba(234,170,0,0.8)]" />
          <div className="md:hidden absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-[#EAAA00] to-transparent" />

          <div className="space-y-16">
            {milestones.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75 }}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Center Heart Marker */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#3A0F34] border-2 border-[#EAAA00] shadow-[0_0_20px_rgba(234,170,0,0.75)] flex items-center justify-center z-10">
                    <Heart className="w-4 h-4 text-[#FFB6D5] fill-[#FFB6D5]" />
                  </div>

                  {/* Content Card */}
                  <div className="w-full md:w-[46%] pl-12 md:pl-0">
                    <div className="rounded-3xl glass-luxury glass-gold-border p-6 sm:p-7">
                      <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#EAAA00] font-semibold">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.date}</span>
                        <span className="text-white/30">•</span>
                        <span className="text-[#FFB6D5]">{item.badge}</span>
                      </div>

                      <h3 className="mt-3 font-serif-luxury text-2xl sm:text-3xl font-semibold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-[#DDE3E8]/90 leading-relaxed">
                        {item.message}
                      </p>
                    </div>
                  </div>

                  {/* Floating Photograph */}
                  <div className="w-full md:w-[46%] pl-12 md:pl-0">
                    <motion.div
                      whileHover={{ scale: 1.03, rotate: isLeft ? 1.5 : -1.5 }}
                      onClick={() =>
                        setLightboxPhoto({
                          id: item.id,
                          src: item.photo,
                          caption: item.caption,
                          date: item.date,
                        })
                      }
                      className="rounded-2xl p-2.5 bg-gradient-to-br from-[#DDE3E8]/50 via-[#EAAA00]/60 to-[#DFAE87]/50 shadow-[0_20px_50px_rgba(0,0,0,0.65)] cursor-pointer group"
                    >
                      <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#16091F]">
                        <SafeImage
                          src={item.photo}
                          alt={item.title}
                          fallbackLabel={item.date}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-2.5 text-center font-serif-luxury italic text-base text-white">
                        {item.caption}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 2026 — OUR BEAUTIFUL MEMORIES Scrapbook Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="mt-24"
        >
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-luxury border border-[#EAAA00]/40 text-xs uppercase tracking-[0.25em] text-[#EAAA00]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Scrapbook</span>
            </span>
            <h3 className="mt-3 font-serif-luxury text-3xl sm:text-5xl font-bold text-metallic-silver">
              {gallery2026Title}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {gallery2026Photos.map((photo, i) => (
              <motion.div
                key={photo.id}
                whileHover={{ y: -8, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
                onClick={() => setLightboxPhoto(photo)}
                className="rounded-2xl p-3 pb-4 bg-gradient-to-b from-[#faf6f0] to-[#eae0d5] text-[#221026] shadow-[0_18px_40px_rgba(0,0,0,0.6)] border border-[#DFAE87] cursor-pointer group"
              >
                <div className="rounded-xl overflow-hidden aspect-[4/5] bg-[#16091F]">
                  <SafeImage
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 font-serif-luxury text-base font-semibold text-[#3A0F34]">
                  {photo.caption}
                </p>
                <span className="text-[11px] uppercase tracking-widest text-[#8c5a32] font-semibold">
                  {photo.date}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline Ending */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center max-w-2xl mx-auto"
        >
          <p className="font-serif-luxury italic text-2xl sm:text-3xl text-[#FFB6D5] text-glow-pink">
            “{endingLine1}”
          </p>
          <p className="mt-3 text-base sm:text-xl text-[#DDE3E8] font-medium">
            {endingLine2}
          </p>

          <button
            onClick={() => {
              soundEngine.playTransition();
              onNextSection();
            }}
            className="mt-10 px-8 py-4 rounded-full btn-luxury-glow text-sm sm:text-base font-semibold tracking-[0.14em] text-white inline-flex items-center gap-3 cursor-pointer"
          >
            <span>Open Wishes From My Heart</span>
            <ArrowRight className="w-4 h-4 text-[#EAAA00]" />
          </button>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full glass-luxury glass-gold-border rounded-3xl p-4"
            >
              <button
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close"
                className="absolute top-5 right-5 z-20 p-2 rounded-full bg-black/60 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="max-h-[75vh] flex items-center justify-center rounded-2xl overflow-hidden bg-[#16091F]">
                <img
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.caption}
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>
              <p className="mt-3 text-center font-serif-luxury text-xl text-white">
                {lightboxPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
