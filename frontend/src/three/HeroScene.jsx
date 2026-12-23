import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import FloatingModel from './FloatingModel';
import ModelLoader from './ModelLoader';
import SceneLights from './SceneLights';
import WebGLErrorBoundary from '../components/WebGLErrorBoundary';
import { useTheme } from '../hooks/useTheme';

// Set to '/models/hero-model.glb' once Piyush exports his Blender model into `public/models/hero-model.glb`
const HERO_GLB_URL = null;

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

export default function HeroScene({ viewMode = 'wireframe' }) {
  const { theme } = useTheme();
  const bg = theme === 'light' ? '#F5F1EA' : '#0B0B0A';

  return (
    <WebGLErrorBoundary>
      <div className="absolute inset-0 z-0 pointer-events-none lg:pointer-events-auto">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0.35, 0.85, 7.9], fov: 38 }}
          gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.12 }}
        >
          <CameraRig />
          <color attach="background" args={[bg]} />
          <fog attach="fog" args={[bg, 9, 19]} />
          <SceneLights viewMode={viewMode} />
          <ModelLoader
            url={HERO_GLB_URL}
            fallback={<FloatingModel viewMode={viewMode} />}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
