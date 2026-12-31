import React from 'react';
import { Home, Heart, Sparkles, Clock, Gift } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export type AppSection =
  | 'home'
  | 'surprise'
  | 'gift'
  | 'ticket'
  | 'gallery'
  | 'universe'
  | 'memories'
  | 'wishes'
  | 'final';

interface NavigationProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
}

const NAV_ITEMS: {
  id: AppSection;
  matchIds: AppSection[];
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', matchIds: ['home'], label: 'Home', icon: Home },
  {
    id: 'surprise',
    matchIds: ['surprise', 'gift', 'ticket', 'gallery'],
    label: 'Surprise',
    icon: Gift,
  },
  { id: 'universe', matchIds: ['universe'], label: 'My Universe', icon: Sparkles },
  { id: 'memories', matchIds: ['memories'], label: 'Our Memories', icon: Clock },
  { id: 'wishes', matchIds: ['wishes', 'final'], label: 'Wishes', icon: Heart },
];

export const Navigation: React.FC<NavigationProps> = ({ activeSection, onNavigate }) => {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-xl"
    >
      <div className="flex items-center justify-around px-2 sm:px-4 py-2 rounded-full glass-luxury glass-gold-border">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.matchIds.includes(activeSection);
          return (
            <button
              key={item.id}
              onClick={() => {
                soundEngine.playTransition();
                onNavigate(item.id);
              }}
              className={`relative flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-[#EAAA00]/20 text-white border border-[#EAAA00]/55 shadow-[0_0_18px_rgba(234,170,0,0.35)]'
                  : 'text-[#DDE3E8]/75 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon
                className={`w-4 h-4 ${
                  isActive ? 'text-[#EAAA00]' : 'text-[#DDE3E8]/75'
                }`}
              />
              <span className="hidden xs:inline sm:inline">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
