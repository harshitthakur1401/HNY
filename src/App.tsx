import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LanternIntro } from './components/LanternIntro';
import { HoldHeart } from './components/HoldHeart';
import { GiftPuzzle } from './components/GiftPuzzle';
import { GoldenTicket } from './components/GoldenTicket';
import { CoupleGallery } from './components/CoupleGallery';
import { MemoryTimeline } from './components/MemoryTimeline';
import { WishBalloons } from './components/WishBalloons';
import { FinalPromise } from './components/FinalPromise';
import { Navigation, type AppSection } from './components/Navigation';
import { MusicController } from './components/MusicController';
import { soundEngine } from './utils/soundEngine';

const UniverseScene = lazy(() =>
  import('./components/UniverseScene').then((m) => ({ default: m.UniverseScene }))
);

function SceneLoader() {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center bg-[#0b0313] text-[#DDE3E8]">
      <div className="w-10 h-10 rounded-full border-2 border-[#EAAA00]/30 border-t-[#EAAA00] animate-spin mb-4" />
      <p className="font-serif-luxury text-lg tracking-wider text-[#EAAA00]">
        Entering Our Little Universe...
      </p>
    </div>
  );
}

export function App() {
  const [section, setSection] = useState<AppSection>('home');
  const [replayKey, setReplayKey] = useState(0);

  const navigateTo = (next: AppSection) => {
    setSection(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
    navigateTo('home');
  };

  useEffect(() => {
    soundEngine.initAutoPlay();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [section]);

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#16091F] text-[#DDE3E8] overflow-x-hidden">
      <MusicController />

      <AnimatePresence mode="wait">
        <motion.main
          key={`${section}-${replayKey}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55 }}
          className="w-full"
        >
          {section === 'home' && (
            <LanternIntro onEnterUniverse={() => navigateTo('surprise')} />
          )}
          {section === 'surprise' && (
            <HoldHeart onComplete={() => navigateTo('gift')} />
          )}
          {section === 'gift' && (
            <GiftPuzzle onGiftOpened={() => navigateTo('ticket')} />
          )}
          {section === 'ticket' && (
            <GoldenTicket onClaim={() => navigateTo('gallery')} />
          )}
          {section === 'gallery' && (
            <CoupleGallery onExploreUniverse={() => navigateTo('universe')} />
          )}
          {section === 'universe' && (
            <Suspense fallback={<SceneLoader />}>
              <UniverseScene onNextSection={() => navigateTo('memories')} />
            </Suspense>
          )}
          {section === 'memories' && (
            <MemoryTimeline onNextSection={() => navigateTo('wishes')} />
          )}
          {section === 'wishes' && (
            <WishBalloons onNextSection={() => navigateTo('final')} />
          )}
          {section === 'final' && <FinalPromise onReplay={handleReplay} />}
        </motion.main>
      </AnimatePresence>

      <Navigation activeSection={section} onNavigate={navigateTo} />
    </div>
  );
}

export default App;
