import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Maximize2 } from 'lucide-react';
import { LOVE_DATA, type GalleryPhoto } from '../data/loveData';
import { SafeImage } from './SafeImage';
import { FloatingHearts } from './FloatingHearts';
import { soundEngine } from '../utils/soundEngine';

interface CoupleGalleryProps {
  onExploreUniverse: () => void;
}

export const CoupleGallery: React.FC<CoupleGalleryProps> = ({ onExploreUniverse }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const { mainPhoto, polaroids, caption, ctaLabel, heading } = LOVE_DATA.coupleGallery;

  return (
    <section className="relative min-h-[100dvh] w-full px-4 sm:px-8 py-24 overflow-hidden bg-gradient-to-b from-[#16091F] via-[#270b2b] to-[#16091F]">
      <FloatingHearts count={16} includePetals />

      <div className="relative z-20 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-[#EAAA00] font-semibold">
            Our Photographs
          </span>
          <h2 className="mt-2 font-serif-luxury text-4xl sm:text-6xl font-bold text-metallic-gold-silver">
            {heading}
          </h2>
          <p className="mt-3 font-serif-luxury italic text-lg sm:text-2xl text-[#FFB6D5] text-glow-pink">
            “{caption}”
          </p>
        </motion.div>

        {/* Main Central Couple Photograph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.015, rotateX: 2, rotateY: -2 }}
          onClick={() => setSelectedPhoto(mainPhoto)}
          className="relative max-w-3xl mx-auto mb-14 rounded-3xl p-1.5 bg-gradient-to-br from-[#DDE3E8]/60 via-[#EAAA00]/70 to-[#DFAE87]/60 shadow-[0_0_50px_rgba(234,170,0,0.22),0_30px_70px_rgba(0,0,0,0.75)] cursor-pointer group"
        >
          <div className="relative rounded-[20px] overflow-hidden bg-[#16091F] aspect-[16/10]">
            <SafeImage
              src={mainPhoto.src}
              alt={mainPhoto.caption}
              fallbackLabel="Our Main Couple Photograph"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#16091F]/85 via-transparent to-transparent" />
            <div className="absolute top-4 right-4 p-2.5 rounded-full glass-luxury opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-4 h-4 text-white" />
            </div>
            <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
              <p className="font-serif-luxury text-lg sm:text-2xl text-white">
                {mainPhoto.caption}
              </p>
              <span className="shrink-0 text-xs uppercase tracking-widest text-[#EAAA00] font-semibold">
                {mainPhoto.date}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Floating Polaroid Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {polaroids.map((photo, idx) => {
            const tilt = idx % 2 === 0 ? -2.5 : 2.5;
            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 24, rotate: tilt }}
                whileInView={{ opacity: 1, y: 0, rotate: tilt }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.1 }}
                whileHover={{
                  y: -10,
                  rotate: 0,
                  scale: 1.03,
                  transition: { duration: 0.3 },
                }}
                onClick={() => setSelectedPhoto(photo)}
                className="rounded-2xl p-3 pb-5 bg-gradient-to-b from-[#f8f6f2] to-[#e9e2d8] text-[#221026] shadow-[0_20px_45px_rgba(0,0,0,0.6),0_0_25px_rgba(234,170,0,0.16)] border-2 border-[#DFAE87]/70 cursor-pointer group"
              >
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#16091F]">
                  <SafeImage
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 font-serif-luxury text-base sm:text-lg font-semibold leading-snug text-[#3A0F34]">
                  {photo.caption}
                </p>
                {photo.date && (
                  <span className="mt-1 inline-block text-[11px] uppercase tracking-widest text-[#8c5a32] font-semibold">
                    {photo.date}
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Next Section CTA */}
        <div className="mt-16 flex justify-center">
          <button
            onClick={() => {
              soundEngine.playTransition();
              onExploreUniverse();
            }}
            className="px-8 py-4 rounded-full btn-luxury-glow text-sm sm:text-base font-semibold tracking-[0.14em] text-white flex items-center gap-3 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#EAAA00]" />
            <span>{ctaLabel}</span>
          </button>
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full glass-luxury glass-gold-border rounded-3xl overflow-hidden p-3 sm:p-4"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close lightbox"
                className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="max-h-[75vh] w-full rounded-2xl overflow-hidden bg-[#16091F] flex items-center justify-center">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption}
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>
              <div className="p-4 text-center">
                <p className="font-serif-luxury text-xl sm:text-2xl text-white">
                  {selectedPhoto.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
