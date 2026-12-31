import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export const MusicController: React.FC = () => {
  const [muted, setMuted] = useState(soundEngine.getMuted());

  useEffect(() => {
    return soundEngine.subscribe(setMuted);
  }, []);

  const handleToggle = () => {
    soundEngine.toggleMute();
  };

  return (
    <button
      onClick={handleToggle}
      aria-label={muted ? 'Unmute romantic music' : 'Mute romantic music'}
      title={muted ? 'Play Romantic Music' : 'Mute Music'}
      className="fixed top-4 right-4 z-50 flex items-center gap-2.5 px-3.5 py-2 rounded-full glass-luxury glass-gold-border text-[#DDE3E8] hover:text-white transition-all duration-300 cursor-pointer group"
    >
      <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-[#EAAA00]/20 border border-[#EAAA00]/40">
        {muted ? (
          <VolumeX className="w-3.5 h-3.5 text-[#DDE3E8]/80" />
        ) : (
          <Volume2 className="w-3.5 h-3.5 text-[#EAAA00]" />
        )}
      </span>
      <span className="hidden sm:inline text-xs font-medium tracking-wider uppercase text-[#DDE3E8]/90 group-hover:text-white">
        {muted ? 'Sound Off' : 'Music On'}
      </span>
      {!muted && (
        <span className="flex items-end gap-0.5 h-3">
          <span className="w-0.5 bg-[#EAAA00] rounded-full animate-[pulse_0.8s_ease-in-out_infinite] h-2" />
          <span className="w-0.5 bg-[#FFB6D5] rounded-full animate-[pulse_1.1s_ease-in-out_infinite] h-3" />
          <span className="w-0.5 bg-[#EAAA00] rounded-full animate-[pulse_0.7s_ease-in-out_infinite] h-1.5" />
        </span>
      )}
      {muted && <Music className="w-3 h-3 text-[#FFB6D5]/70 sm:hidden" />}
    </button>
  );
};
