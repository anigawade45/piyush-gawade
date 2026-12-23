import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Environment } from '@react-three/drei';

const SEASON_LIGHTS = {
  summer: {
    ambient: '#FFF4DE',
    ambientIntensity: 0.52,
    key: '#FFD28A',
    keyIntensity: 5.6,
    rim: '#F0A45A',
    rimIntensity: 15,
    fill: '#FFE5B4',
    fillIntensity: 12,
    envPreset: 'sunset',
    envIntensity: 1.15,
  },
  rainy: {
    ambient: '#B7C9DB',
    ambientIntensity: 0.68,
    key: '#C8DCEF',
    keyIntensity: 3.1,
    rim: '#7FA9D4',
    rimIntensity: 15,
    fill: '#9CB8D4',
    fillIntensity: 12,
    envPreset: 'city',
    envIntensity: 0.95,
  },
  winter: {
    ambient: '#DDE9F5',
    ambientIntensity: 0.5,
    key: '#EAF2FC',
    keyIntensity: 2.9,
    rim: '#94B8DC',
    rimIntensity: 9,
    fill: '#CFE0F2',
    fillIntensity: 8,
    envPreset: 'dawn',
    envIntensity: 0.72,
  },
};

export default function SceneLights({ viewMode = 'lit', season = 'summer', isLight = false }) {
  const isClay = viewMode === 'clay';
  const lightningRef = useRef(null);
  const cfg = SEASON_LIGHTS[season] || SEASON_LIGHTS.summer;

  // Subtle distant lightning pulse during Rainy season
  useFrame((state) => {
    if (!lightningRef.current) return;
    if (season !== 'rainy') {
      lightningRef.current.intensity = 0;
      return;
    }
    const t = state.clock.elapsedTime % 7.5;
    const flash =
      (t > 4.2 && t < 4.32) || (t > 4.42 && t < 4.5) ? 18 : 0;
    lightningRef.current.intensity = flash;
  });

  return (
    <>
      <ambientLight
        intensity={
          isClay
            ? 0.55
            : isLight
              ? season === 'rainy'
                ? cfg.ambientIntensity * 1.15
                : cfg.ambientIntensity * 0.78
              : cfg.ambientIntensity
        }
        color={isClay ? '#F4F0E8' : cfg.ambient}
      />

      {/* Key Light */}
      <directionalLight
        position={[5.5, 5.2, 4.5]}
        intensity={isClay ? 2.2 : isLight ? cfg.keyIntensity * 0.85 : cfg.keyIntensity}
        color={isClay ? '#F4F0E8' : cfg.key}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      {/* Dedicated Warm Sun Specular Kicker for Glass Window Reflections */}
      {season === 'summer' && viewMode === 'lit' && (
        <pointLight
          position={[4.2, 3.2, 5.5]}
          intensity={isLight ? 16 : 22}
          distance={18}
          color="#FFE3B0"
        />
      )}

      {/* Rim Light */}
      <pointLight
        position={[-3.5, -1.5, -2]}
        intensity={isClay ? 1.2 : isLight ? cfg.rimIntensity * 0.7 : cfg.rimIntensity}
        distance={14}
        color={isClay ? '#E5DDD3' : cfg.rim}
      />

      {/* Fill Light */}
      <pointLight
        position={[2.5, 2.5, -3.5]}
        intensity={isClay ? 1.0 : isLight ? cfg.fillIntensity * 0.65 : cfg.fillIntensity}
        distance={14}
        color={isClay ? '#FFFFFF' : cfg.fill}
      />

      {/* Distant Lightning Flash (Rainy mode only) */}
      <pointLight ref={lightningRef} position={[4, 5, -3]} intensity={0} distance={20} color="#DDEEFF" />

      <Environment
        preset={cfg.envPreset}
        environmentIntensity={viewMode === 'lit' ? (isLight ? cfg.envIntensity * 0.8 : cfg.envIntensity) : 0.25}
      />

      <ContactShadows
        position={[1.35, -1.35, 0]}
        opacity={isLight ? 0.62 : 0.55}
        scale={7.5}
        blur={2.2}
        far={3}
        color={isLight ? '#2C261E' : '#000000'}
      />
    </>
  );
}
