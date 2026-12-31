import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Mic, Wind } from 'lucide-react';
import { LOVE_DATA } from '../data/loveData';
import { Fireworks } from './Fireworks';
import { FloatingHearts } from './FloatingHearts';
import { useDeviceQuality } from '../hooks/useDeviceQuality';
import { soundEngine } from '../utils/soundEngine';

interface LanternIntroProps {
  onEnterUniverse: () => void;
}

function StarField({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color('#DDE3E8');
    const c2 = new THREE.Color('#EAAA00');
    const c3 = new THREE.Color('#FFB6D5');

    for (let i = 0; i < count; i++) {
      const r = 18 + Math.random() * 65;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi) - 10;

      const pick = Math.random();
      const chosen = pick < 0.65 ? c1 : pick < 0.85 ? c2 : c3;
      col[i * 3] = chosen.r;
      col[i * 3 + 1] = chosen.g;
      col[i * 3 + 2] = chosen.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.015;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.14}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function SkyLantern3D({
  awakened,
  blowPower,
  onClick,
}: {
  awakened: boolean;
  blowPower: number;
  onClick: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const flameRef = useRef<THREE.PointLight>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered && !awakened ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered, awakened]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      // Flies upward into the night sky when awakened, or lifts slightly while blowing
      const targetY = awakened
        ? 3.1 + Math.sin(t * 1.1) * 0.16
        : blowPower * 0.65 + Math.sin(t * 0.9) * 0.18;
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        awakened ? 0.025 : 0.06
      );

      const targetZ = awakened ? -2.2 : 0;
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.025);

      const targetScale = awakened ? 0.72 : 1 + blowPower * 0.08;
      const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.03);
      groupRef.current.scale.set(s, s, s);

      groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.14 + (hovered ? 0.15 : 0);
      groupRef.current.rotation.z =
        Math.sin(t * 0.6) * 0.04 + Math.sin(t * 8) * blowPower * 0.08;
    }

    if (flameRef.current) {
      const baseIntensity = awakened ? 16 : hovered ? 8.5 : 6.2 + blowPower * 8;
      flameRef.current.intensity =
        baseIntensity + Math.sin(t * 12) * 0.6 + Math.cos(t * 19) * 0.4;
    }

    if (haloRef.current) {
      const targetScale = awakened ? 3.4 : hovered ? 2.4 : 2.0 + blowPower * 0.9;
      const s = THREE.MathUtils.lerp(haloRef.current.scale.x, targetScale, 0.05);
      haloRef.current.scale.set(s, s * 1.25, s);
    }

    const targetCamZ = awakened ? 5.6 : 7.6;
    const targetCamY = awakened ? 1.25 : 0.1;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.03);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.03);
    camera.lookAt(0, awakened ? 1.5 : 0, 0);
  });

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Volumetric outer glow */}
      <mesh ref={haloRef}>
        <sphereGeometry args={[1.0, 24, 24]} />
        <meshBasicMaterial
          color={awakened ? '#ffd066' : '#EAAA00'}
          transparent
          opacity={awakened ? 0.2 : 0.11 + blowPower * 0.1}
          depthWrite={false}
        />
      </mesh>

      {/* Top dome of lantern */}
      <mesh position={[0, 1.02, 0]}>
        <cylinderGeometry args={[0.38, 0.84, 0.32, 12]} />
        <meshStandardMaterial
          color="#ffcf70"
          emissive="#ff9900"
          emissiveIntensity={awakened ? 2.2 : 1.35 + blowPower * 0.8}
          roughness={0.5}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Main glowing paper body */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.84, 0.56, 1.54, 12, 1, true]} />
        <meshStandardMaterial
          color="#ffe3a8"
          emissive="#ff9d1c"
          emissiveIntensity={awakened ? 2.5 : 1.45 + blowPower * 0.9}
          roughness={0.6}
          side={THREE.DoubleSide}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Decorative golden ribs */}
      {[0, 1, 2, 3].map((idx) => (
        <mesh key={idx} position={[0, -0.45 + idx * 0.42, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.58 + idx * 0.08, 0.014, 8, 24]} />
          <meshStandardMaterial color="#DFAE87" metalness={0.8} roughness={0.25} />
        </mesh>
      ))}

      {/* Bottom rim */}
      <mesh position={[0, -0.68, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.56, 0.025, 10, 24]} />
        <meshStandardMaterial color="#b37828" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Inner flame core */}
      <mesh position={[0, -0.45, 0]}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshBasicMaterial color="#fff8db" />
      </mesh>

      <pointLight
        ref={flameRef}
        position={[0, -0.3, 0]}
        color="#ffae33"
        distance={14}
        decay={2}
      />
    </group>
  );
}

export const LanternIntro: React.FC<LanternIntroProps> = ({ onEnterUniverse }) => {
  const [awakened, setAwakened] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [burstHearts, setBurstHearts] = useState(false);

  // Microphone blow detection state
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [blowPower, setBlowPower] = useState(0);
  const [blowCharge, setBlowCharge] = useState(0);

  const micStreamRef = useRef<MediaStream | null>(null);
  const micCtxRef = useRef<AudioContext | null>(null);
  const micRafRef = useRef<number | null>(null);

  const { starCount, dpr } = useDeviceQuality();
  const fullSubtitle = LOVE_DATA.intro.typewriterSubtitle;

  const stopMic = () => {
    if (micRafRef.current) {
      cancelAnimationFrame(micRafRef.current);
      micRafRef.current = null;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (micCtxRef.current) {
      micCtxRef.current.close().catch(() => {});
      micCtxRef.current = null;
    }
    setMicActive(false);
  };

  useEffect(() => {
    return () => stopMic();
  }, []);

  const handleAwaken = () => {
    if (awakened) return;
    stopMic();
    setBlowPower(0);
    setAwakened(true);
    setBurstHearts(true);
    soundEngine.startOnInteraction();
    soundEngine.playTransition();
  };

  const handleEnableMicBlow = async () => {
    if (awakened || micActive) return;
    setMicError(null);
    soundEngine.startOnInteraction();

    if (!navigator.mediaDevices?.getUserMedia) {
      setMicError('Mic not supported here — tap the lantern to release it ✨');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      micCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);

      let charge = 0;

      const listen = () => {
        if (!micStreamRef.current) return;
        analyser.getByteFrequencyData(data);

        // Breath/wind has strong low-to-mid energy across the first ~28 bins
        let sum = 0;
        const bins = 28;
        for (let i = 0; i < bins; i++) {
          sum += data[i];
        }
        const avg = sum / bins / 255;
        const normalized = Math.min(1, Math.max(0, (avg - 0.14) / 0.36));
        setBlowPower(normalized);

        if (normalized > 0.22) {
          charge = Math.min(1, charge + normalized * 0.045);
        } else {
          charge = Math.max(0, charge - 0.012);
        }
        setBlowCharge(charge);

        if (charge >= 1) {
          handleAwaken();
          return;
        }

        micRafRef.current = requestAnimationFrame(listen);
      };

      micRafRef.current = requestAnimationFrame(listen);
    } catch {
      setMicError('Mic permission denied — tap the lantern to release it ✨');
    }
  };

  useEffect(() => {
    if (!awakened) return;
    let index = 0;
    const startTimeout = window.setTimeout(() => {
      const interval = window.setInterval(() => {
        index += 1;
        setTypedText(fullSubtitle.slice(0, index));
        if (index >= fullSubtitle.length) {
          window.clearInterval(interval);
        }
      }, 42);
      return () => window.clearInterval(interval);
    }, 900);

    return () => window.clearTimeout(startTimeout);
  }, [awakened, fullSubtitle]);

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-gradient-to-b from-[#110618] via-[#1b0826] to-[#3A0F34]/80 flex flex-col items-center justify-center">
      {/* 3D Night Sky & Lantern */}
      <div className="absolute inset-0 z-0">
        <Canvas dpr={dpr} camera={{ position: [0, 0.1, 7.6], fov: 48 }}>
          <ambientLight intensity={0.25} color="#7c4dff" />
          <StarField count={starCount} />
          <SkyLantern3D awakened={awakened} blowPower={blowPower} onClick={handleAwaken} />
        </Canvas>
      </div>

      {/* Fireworks & Ambient Hearts */}
      <Fireworks intensity={awakened ? 'celebration' : 'ambient'} withSound={awakened} />
      <FloatingHearts count={awakened ? 32 : 14} includePetals />

      {/* Outward heart burst on release */}
      <AnimatePresence>
        {burstHearts && (
          <div className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center">
            {Array.from({ length: 18 }).map((_, i) => {
              const angle = (Math.PI * 2 * i) / 18;
              const dist = 140 + (i % 3) * 80;
              return (
                <motion.div
                  key={i}
                  initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist - 60,
                    scale: 1.25,
                    opacity: 0,
                  }}
                  transition={{ duration: 1.6, ease: 'easeOut' }}
                  className="absolute text-[#FFB6D5] drop-shadow-[0_0_12px_rgba(255,182,213,0.9)]"
                >
                  ❤️
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      {/* Pre-release prompt (Blow on Mic OR Tap Lantern) */}
      <AnimatePresence>
        {!awakened && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.9 }}
            className="relative z-20 mt-[48vh] flex flex-col items-center text-center px-6 gap-3"
          >
            {micActive ? (
              <div className="flex flex-col items-center gap-2.5 px-6 py-4 rounded-3xl glass-luxury glass-gold-border">
                <div className="flex items-center gap-2 text-sm sm:text-base font-medium text-[#ffd966]">
                  <Wind className="w-4 h-4 animate-pulse" />
                  <span>Blow gently on your mic to fly the lantern ✨</span>
                </div>
                <div className="w-48 h-2 rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#FFB6D5] via-[#EAAA00] to-white transition-all duration-75"
                    style={{ width: `${Math.round(blowCharge * 100)}%` }}
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAwaken}
                  className="text-xs text-[#DDE3E8]/75 hover:text-white underline cursor-pointer"
                >
                  Or tap here to release now
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleEnableMicBlow}
                  className="px-5 py-3 rounded-full btn-luxury-glow text-xs sm:text-sm font-semibold tracking-wider text-white flex items-center gap-2 cursor-pointer"
                >
                  <Mic className="w-4 h-4 text-[#EAAA00]" />
                  <span>Blow on Mic to Fly Lantern 🌬️</span>
                </button>

                <button
                  type="button"
                  onClick={handleAwaken}
                  className="px-5 py-3 rounded-full glass-luxury border border-white/20 text-xs sm:text-sm tracking-wider text-[#DDE3E8] hover:text-white transition-all cursor-pointer"
                >
                  ✨ Tap Lantern
                </button>
              </div>
            )}

            {micError && (
              <p className="text-xs text-[#FFB6D5] mt-1">{micError}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Awakened Cinematic Greeting */}
      <AnimatePresence>
        {awakened && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.35 }}
            className="relative z-20 flex flex-col items-center text-center px-4 sm:px-8 max-w-4xl mx-auto pt-20 pb-20"
          >
            <motion.p
              initial={{ opacity: 0, y: 20, letterSpacing: '0.35em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.28em' }}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="text-xs sm:text-sm md:text-base uppercase text-[#DDE3E8]/90 font-medium mb-3"
            >
              {LOVE_DATA.intro.headlineTop}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-luxury text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-[0.12em] text-metallic-gold-silver text-glow-gold select-none"
            >
              {LOVE_DATA.intro.headlineName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.95 }}
              className="mt-2 font-serif-luxury italic text-2xl sm:text-3xl md:text-4xl text-[#FFB6D5] text-glow-pink tracking-wide"
            >
              {LOVE_DATA.intro.headlineBottom}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.15 }}
              className="mt-7 min-h-[3.2rem] flex items-center justify-center"
            >
              <p className="font-serif-luxury text-lg sm:text-2xl text-[#DDE3E8] max-w-2xl leading-relaxed">
                “{typedText}
                <span className="inline-block w-0.5 h-5 bg-[#EAAA00] ml-1 animate-pulse align-middle" />”
              </p>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
              onClick={() => {
                soundEngine.playTransition();
                onEnterUniverse();
              }}
              className="mt-9 px-8 py-4 rounded-full btn-luxury-glow text-sm sm:text-base font-semibold tracking-[0.16em] text-white flex items-center gap-3 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#EAAA00]" />
              <span>{LOVE_DATA.intro.ctaLabel}</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
