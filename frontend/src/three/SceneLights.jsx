import { Sparkles, ContactShadows, Environment } from '@react-three/drei';

export default function SceneLights({ viewMode = 'lit' }) {
  const isClay = viewMode === 'clay';

  return (
    <>
      <ambientLight intensity={isClay ? 0.65 : 0.3} color="#F1DBA0" />

      {/* Key Light: Golden Hour Sun */}
      <directionalLight
        position={[5, 4.5, 4]}
        intensity={isClay ? 2.1 : 3.2}
        color={isClay ? '#FFF5EA' : '#F5A039'}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Rim Light: Burnt Orange Bounce */}
      <pointLight
        position={[-3.5, -1.5, -2]}
        intensity={isClay ? 1.2 : 12}
        distance={12}
        color={isClay ? '#E5DDD3' : '#DE6828'}
      />

      {/* Fill Light: Peach Sky */}
      <pointLight
        position={[2.5, 2.5, -3.5]}
        intensity={isClay ? 1.0 : 8}
        distance={12}
        color={isClay ? '#FFFFFF' : '#EBA487'}
      />

      <Environment preset="sunset" environmentIntensity={viewMode === 'lit' ? 0.55 : 0.25} />

      {viewMode === 'lit' && (
        <Sparkles
          count={55}
          scale={[7, 4.5, 4]}
          position={[1.2, 0, 0]}
          size={1.8}
          speed={0.25}
          opacity={0.45}
          color="#F1DBA0"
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
