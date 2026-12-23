import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import FloatingModel from './FloatingModel';
import ModelLoader from './ModelLoader';
import SceneLights from './SceneLights';
import SeasonEffects from './SeasonEffects';
import WebGLErrorBoundary from '../components/WebGLErrorBoundary';
import { useTheme } from '../hooks/useTheme';

// Set to '/models/hero-model.glb' once Piyush exports his Blender model into `public/models/hero-model.glb`
const HERO_GLB_URL = null;

const DARK_SEASON_BG = {
  summer: '#0D0B09',
  rainy: '#090D12',
  winter: '#0B1016',
};

const LIGHT_SEASON_BG = {
  summer: '#F5EFE4',
  rainy: '#DCE4EC',
  winter: '#EBF1F7',
};

function CameraRig() {
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const targetX = 0.35 + Math.sin(t * 0.2) * 0.3 + state.pointer.x * 0.4;
    const targetY = 0.85 + Math.cos(t * 0.16) * 0.12 + state.pointer.y * 0.2;
    const targetZ = 7.9 + Math.sin(t * 0.14) * 0.2;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, delta * 1.4);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, delta * 1.4);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, delta * 1.4);
    state.camera.lookAt(0.9, 0.12, 0);
  });

  return null;
}

export default function HeroScene({ viewMode = 'wireframe', season = 'summer' }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const bg = isLight
    ? LIGHT_SEASON_BG[season] || LIGHT_SEASON_BG.summer
    : DARK_SEASON_BG[season] || DARK_SEASON_BG.summer;

  return (
    <WebGLErrorBoundary>
      <div className="absolute inset-0 z-0 pointer-events-none lg:pointer-events-auto">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0.35, 0.85, 7.9], fov: 38 }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: isLight ? 1.0 : 1.12,
          }}
        >
          <CameraRig />
          <color attach="background" args={[bg]} />
          <fog attach="fog" args={isLight ? [bg, 13.5, 26] : [bg, 9, 19]} />
          <SceneLights viewMode={viewMode} season={season} isLight={isLight} />
          <SeasonEffects season={season} isLight={isLight} />
          <ModelLoader
            url={HERO_GLB_URL}
            fallback={<FloatingModel viewMode={viewMode} season={season} />}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
