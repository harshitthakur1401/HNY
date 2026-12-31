import React, { useEffect, useRef } from 'react';
import { useDeviceQuality } from '../hooks/useDeviceQuality';
import { soundEngine } from '../utils/soundEngine';

interface FireworksProps {
  intensity?: 'ambient' | 'medium' | 'celebration';
  className?: string;
  withSound?: boolean;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

const COLORS = ['#EAAA00', '#FFB6D5', '#DDE3E8', '#DFAE87', '#FFFFFF', '#ff7eb6'];

export const Fireworks: React.FC<FireworksProps> = ({
  intensity = 'ambient',
  className = '',
  withSound = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { particleMultiplier, reducedMotion } = useDeviceQuality();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const spawnRocket = () => {
      const x = canvas.width * (0.12 + Math.random() * 0.76);
      const y = canvas.height + 10;
      const targetY = canvas.height * (0.12 + Math.random() * 0.4);
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      rockets.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(6.5 + Math.random() * 3.5),
        targetY,
        color,
      });
    };

    const explode = (x: number, y: number, baseColor: string) => {
      const count = Math.floor(
        (intensity === 'celebration' ? 68 : intensity === 'medium' ? 48 : 32) *
          particleMultiplier
      );
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.4 + Math.random() * 4.5;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.015,
          color: Math.random() > 0.3 ? baseColor : COLORS[Math.floor(Math.random() * COLORS.length)],
          size: 1.5 + Math.random() * 2.2,
        });
      }
      if (withSound) {
        soundEngine.playFirework();
      }
    };

    let lastSpawn = 0;
    const spawnDelay =
      intensity === 'celebration' ? 420 : intensity === 'medium' ? 950 : 2100;

    const tick = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!reducedMotion && time - lastSpawn > spawnDelay) {
        spawnRocket();
        lastSpawn = time;
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.05;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = r.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        if (r.y <= r.targetY || r.vy >= -0.5) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.045;
        s.vx *= 0.985;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = s.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [intensity, particleMultiplier, reducedMotion, withSound]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-10 ${className}`}
    />
  );
};
