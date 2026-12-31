import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { type PlanetData } from '../data/loveData';

interface InteractivePlanetProps {
  planet: PlanetData;
  isSelected: boolean;
  onSelect: (planet: PlanetData, worldPos: THREE.Vector3) => void;
}

export const InteractivePlanet: React.FC<InteractivePlanetProps> = ({
  planet,
  isSelected,
  onSelect,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const angle = planet.initialAngle + t * planet.orbitSpeed;
    const x = Math.cos(angle) * planet.orbitRadius;
    const z = Math.sin(angle) * planet.orbitRadius;
    const y = Math.sin(angle * 2 + planet.initialAngle) * 0.9;

    if (groupRef.current) {
      groupRef.current.position.set(x, y, z);
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.45;
      const targetScale = isSelected ? 1.28 : hovered ? 1.16 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.15;
    }
  });

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (!groupRef.current) return;
    const pos = new THREE.Vector3();
    groupRef.current.getWorldPosition(pos);
    onSelect(planet, pos);
  };

  return (
    <>
      {/* Subtle orbital ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[planet.orbitRadius, 0.018, 8, 96]} />
        <meshBasicMaterial
          color={isSelected ? '#EAAA00' : '#DDE3E8'}
          transparent
          opacity={isSelected ? 0.35 : 0.1}
        />
      </mesh>

      <group ref={groupRef}>
        {/* Main Planet Sphere */}
        <mesh
          ref={meshRef}
          onClick={handleClick}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = 'auto';
          }}
        >
          <sphereGeometry args={[planet.size, 32, 32]} />
          <meshStandardMaterial
            color={planet.color}
            emissive={planet.emissiveColor}
            emissiveIntensity={isSelected ? 1.5 : hovered ? 1.1 : 0.65}
            roughness={0.35}
            metalness={0.25}
          />
        </mesh>

        {/* Glowing Atmosphere Halo */}
        <mesh scale={isSelected ? 1.38 : hovered ? 1.28 : 1.18}>
          <sphereGeometry args={[planet.size, 24, 24]} />
          <meshBasicMaterial
            color={planet.atmosphereColor}
            transparent
            opacity={isSelected ? 0.28 : hovered ? 0.2 : 0.12}
            depthWrite={false}
          />
        </mesh>

        {/* Optional Planetary Rings */}
        {planet.hasRing && (
          <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.25, 0]}>
            <torusGeometry args={[planet.size * 1.65, 0.06, 8, 48]} />
            <meshStandardMaterial
              color={planet.ringColor || '#DFAE87'}
              emissive={planet.ringColor || '#DFAE87'}
              emissiveIntensity={0.45}
              transparent
              opacity={0.75}
            />
          </mesh>
        )}

        {/* Planet Label */}
        <Html
          position={[0, planet.size + 0.75, 0]}
          center
          distanceFactor={18}
          style={{ pointerEvents: 'none' }}
        >
          <div
            className={`px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap backdrop-blur-md transition-all duration-300 ${
              isSelected
                ? 'bg-[#EAAA00]/30 border border-[#EAAA00] text-white shadow-[0_0_16px_rgba(234,170,0,0.6)]'
                : 'bg-[#16091F]/70 border border-white/20 text-[#DDE3E8]'
            }`}
          >
            {planet.name}
          </div>
        </Html>
      </group>
    </>
  );
};
