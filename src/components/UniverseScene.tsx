import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, X, ArrowRight, Sparkles } from 'lucide-react';
import { LOVE_DATA, type PlanetData } from '../data/loveData';
import { InteractivePlanet } from './InteractivePlanet';
import { SafeImage } from './SafeImage';
import { useDeviceQuality } from '../hooks/useDeviceQuality';
import { soundEngine } from '../utils/soundEngine';

interface UniverseSceneProps {
  onNextSection: () => void;
}

function SpiralGalaxy({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const branches = 4;
    const cInside = new THREE.Color('#EAAA00');
    const cMid = new THREE.Color('#FFB6D5');
    const cOutside = new THREE.Color('#7f4dff');

    for (let i = 0; i < count; i++) {
      const radius = 3.5 + Math.random() * 28;
      const spinAngle = radius * 0.25;
      const branchAngle = ((i % branches) / branches) * Math.PI * 2;
      const randomX = (Math.random() - 0.5) * 2.4;
      const randomY = (Math.random() - 0.5) * 1.4;
      const randomZ = (Math.random() - 0.5) * 2.4;

      pos[i * 3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
      pos[i * 3 + 1] = randomY * (1 - radius / 35);
      pos[i * 3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

      const mixed = cInside.clone();
      if (radius < 14) {
        mixed.lerp(cMid, radius / 14);
      } else {
        mixed.copy(cMid).lerp(cOutside, (radius - 14) / 18);
      }
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.13}
        vertexColors
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function HeartConstellation() {
  const groupRef = useRef<THREE.Group>(null);

  const positions = useMemo(() => {
    const pts = 110;
    const arr = new Float32Array(pts * 3);
    for (let i = 0; i < pts; i++) {
      const t = (Math.PI * 2 * i) / pts;
      const x = 16 * Math.pow(Math.sin(t), 3) * 0.21;
      const y =
        (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.21;
      const z = Math.sin(t * 3) * 0.25;
      arr[i * 3] = x;
      arr[i * 3 + 1] = y + 0.4;
      arr[i * 3 + 2] = z;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.18;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central glowing core */}
      <pointLight position={[0, 0, 0]} intensity={14} distance={45} color="#ffccd5" />
      <mesh>
        <sphereGeometry args={[1.4, 32, 32]} />
        <meshBasicMaterial color="#EAAA00" transparent opacity={0.14} depthWrite={false} />
      </mesh>

      {/* Heart Constellation Stars */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.28}
          color="#FFB6D5"
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* NISHIKA Starlight Name inside Heart */}
      <Html center position={[0, 0.35, 0]} style={{ pointerEvents: 'none' }}>
        <div className="text-center select-none">
          <p className="font-serif-luxury text-2xl sm:text-4xl font-bold tracking-[0.22em] text-metallic-gold-silver drop-shadow-[0_0_20px_rgba(255,182,213,0.9)] whitespace-nowrap">
            {LOVE_DATA.universe.title}
          </p>
        </div>
      </Html>
    </group>
  );
}

function ShootingStars() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime % 7;
    if (t < 1.4) {
      ref.current.visible = true;
      ref.current.position.set(-22 + t * 32, 16 - t * 14, -18 + t * 8);
    } else {
      ref.current.visible = false;
    }
  });

  return (
    <mesh ref={ref} rotation={[0, 0, -0.42]}>
      <boxGeometry args={[2.6, 0.06, 0.06]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
    </mesh>
  );
}

function CameraRig({
  targetPos,
  resetTrigger,
  controlsRef,
}: {
  targetPos: THREE.Vector3 | null;
  resetTrigger: number;
  controlsRef: React.RefObject<React.ComponentRef<typeof OrbitControls> | null>;
}) {
  const { camera } = useThree();
  const isTransitioning = useRef(false);
  const desiredCamPos = useRef(new THREE.Vector3(0, 12, 29));
  const desiredTarget = useRef(new THREE.Vector3(0, 0, 0));

  React.useEffect(() => {
    if (targetPos) {
      const offset = targetPos.clone().normalize().multiplyScalar(4.8);
      desiredCamPos.current.copy(targetPos).add(offset).add(new THREE.Vector3(0, 1.8, 0));
      desiredTarget.current.copy(targetPos);
      isTransitioning.current = true;
    }
  }, [targetPos]);

  React.useEffect(() => {
    if (resetTrigger > 0) {
      desiredCamPos.current.set(0, 12, 29);
      desiredTarget.current.set(0, 0, 0);
      isTransitioning.current = true;
    }
  }, [resetTrigger]);

  useFrame(() => {
    if (!isTransitioning.current) return;
    camera.position.lerp(desiredCamPos.current, 0.06);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget.current, 0.08);
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(desiredCamPos.current) < 0.15) {
      isTransitioning.current = false;
    }
  });

  return null;
}

export const UniverseScene: React.FC<UniverseSceneProps> = ({ onNextSection }) => {
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetData | null>(null);
  const [targetWorldPos, setTargetWorldPos] = useState<THREE.Vector3 | null>(null);
  const [resetTrigger, setResetTrigger] = useState(0);
  const controlsRef = useRef<React.ComponentRef<typeof OrbitControls> | null>(null);
  const { starCount, dpr } = useDeviceQuality();

  const handleSelectPlanet = (planet: PlanetData, worldPos: THREE.Vector3) => {
    soundEngine.playTransition();
    setSelectedPlanet(planet);
    setTargetWorldPos(worldPos.clone());
  };

  const handleResetGalaxy = () => {
    soundEngine.playTransition();
    setSelectedPlanet(null);
    setTargetWorldPos(null);
    setResetTrigger((c) => c + 1);
  };

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-[#0b0313]">
      {/* 3D Galaxy Canvas */}
      <Canvas dpr={dpr} camera={{ position: [0, 12, 29], fov: 50 }}>
        <color attach="background" args={['#0b0313']} />
        <ambientLight intensity={0.4} color="#a06cd5" />
        <Stars radius={90} depth={50} count={starCount} factor={4} saturation={0.5} fade speed={0.8} />
        <SpiralGalaxy count={Math.floor(starCount * 0.85)} />
        <HeartConstellation />
        <ShootingStars />

        {LOVE_DATA.universe.planets.map((planet) => (
          <InteractivePlanet
            key={planet.id}
            planet={planet}
            isSelected={selectedPlanet?.id === planet.id}
            onSelect={handleSelectPlanet}
          />
        ))}

        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.06}
          minDistance={4}
          maxDistance={52}
          rotateSpeed={0.65}
        />
        <CameraRig
          targetPos={targetWorldPos}
          resetTrigger={resetTrigger}
          controlsRef={controlsRef}
        />
      </Canvas>

      {/* Top Overlay Header */}
      <div className="pointer-events-none fixed top-4 left-4 right-20 z-20 max-w-xl">
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#EAAA00] font-semibold">
          Interactive 3D Galaxy • Drag to Rotate
        </p>
        <h2 className="font-serif-luxury text-xl sm:text-3xl font-semibold text-white mt-0.5">
          {LOVE_DATA.universe.subtitle}
        </h2>
        <p className="text-xs sm:text-sm text-[#FFB6D5]/90 mt-0.5">
          {LOVE_DATA.universe.secondLine}
        </p>
      </div>

      {/* Bottom Controls Bar */}
      <div className="fixed bottom-20 sm:bottom-24 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        <button
          onClick={handleResetGalaxy}
          className="pointer-events-auto px-4 py-2.5 rounded-full glass-luxury glass-gold-border text-xs sm:text-sm font-medium text-[#DDE3E8] hover:text-white flex items-center gap-2 cursor-pointer"
        >
          <Compass className="w-4 h-4 text-[#EAAA00]" />
          <span>Home Galaxy</span>
        </button>

        <button
          onClick={() => {
            soundEngine.playTransition();
            onNextSection();
          }}
          className="pointer-events-auto px-5 py-2.5 rounded-full btn-luxury-glow text-xs sm:text-sm font-semibold tracking-wider text-white flex items-center gap-2 cursor-pointer"
        >
          <span>Our Memories</span>
          <ArrowRight className="w-4 h-4 text-[#EAAA00]" />
        </button>
      </div>

      {/* Selected Planet Info Panel */}
      <AnimatePresence>
        {selectedPlanet && (
          <motion.aside
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.96 }}
            transition={{ duration: 0.35 }}
            className="fixed top-20 right-4 sm:right-6 z-30 w-[calc(100%-2rem)] max-w-sm rounded-3xl glass-luxury glass-gold-border p-5 sm:p-6 max-h-[72dvh] overflow-y-auto"
          >
            <button
              onClick={handleResetGalaxy}
              aria-label="Close planet panel"
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#EAAA00] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{selectedPlanet.subtitle}</span>
            </div>

            <h3 className="mt-1 font-serif-luxury text-2xl sm:text-3xl font-bold text-metallic-gold-silver">
              {selectedPlanet.name}
            </h3>

            <div className="mt-4 rounded-2xl overflow-hidden border border-[#EAAA00]/40 aspect-[4/3] bg-[#16091F]">
              <SafeImage
                src={selectedPlanet.photo}
                alt={selectedPlanet.name}
                fallbackLabel={selectedPlanet.name}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="mt-4 text-sm sm:text-base text-[#DDE3E8]/95 leading-relaxed">
              {selectedPlanet.message}
            </p>

            <div className="mt-4 pt-3 border-t border-white/10">
              <p className="font-serif-luxury italic text-sm sm:text-base text-[#FFB6D5]">
                “{LOVE_DATA.universe.universalPlanetMessage}”
              </p>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </section>
  );
};
