import { Sparkles, ContactShadows, Environment } from '@react-three/drei';

export default function SceneLights({ viewMode = 'lit' }) {
  const isClay = viewMode === 'clay';

  return (
    <>
      <ambientLight intensity={isClay ? 0.65 : 0.28} color="#F4F0E8" />

      {/* Key Light: Warm Gold */}
      <directionalLight
        position={[5, 4.5, 4]}
        intensity={isClay ? 2.1 : 3.2}
        color={isClay ? '#F4F0E8' : '#D6A45F'}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Rim Light: Warm Bronze */}
      <pointLight
        position={[-3.5, -1.5, -2]}
        intensity={isClay ? 1.2 : 11}
        distance={12}
        color={isClay ? '#E5DDD3' : '#B9784D'}
      />

      {/* Fill Light */}
      <pointLight
        position={[2.5, 2.5, -3.5]}
        intensity={isClay ? 1.0 : 7}
        distance={12}
        color={isClay ? '#FFFFFF' : '#D6A45F'}
      />

      <Environment preset="sunset" environmentIntensity={viewMode === 'lit' ? 0.5 : 0.22} />

      {viewMode === 'lit' && (
        <Sparkles
          count={48}
          scale={[7, 4.5, 4]}
          position={[1.2, 0, 0]}
          size={1.6}
          speed={0.22}
          opacity={0.4}
          color="#D6A45F"
        />
      )}

      <ContactShadows
        position={[1.35, -1.35, 0]}
        opacity={0.55}
        scale={7}
        blur={2.4}
        far={3}
        color="#000000"
      />
    </>
  );
}
