import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import FloatingModel from './FloatingModel';
import ModelLoader from './ModelLoader';
import SceneLights from './SceneLights';

// Set to '/models/hero-model.glb' once Piyush exports his Blender model into `public/models/hero-model.glb`
const HERO_GLB_URL = null;

function CameraRig() {
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const targetX = Math.sin(t * 0.22) * 0.35 + state.pointer.x * 0.45;
    const targetY = 0.35 + Math.cos(t * 0.18) * 0.16 + state.pointer.y * 0.25;
    const targetZ = 5.4 + Math.sin(t * 0.15) * 0.22;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, delta * 1.4);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, delta * 1.4);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, delta * 1.4);
    state.camera.lookAt(0.55, 0.05, 0);
  });

  return null;
}

export default function HeroScene({ viewMode = 'lit' }) {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none lg:pointer-events-auto">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.35, 5.4], fov: 40 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
      >
        <CameraRig />
        <color attach="background" args={['#0B0A09']} />
        <fog attach="fog" args={['#0B0A09', 6.5, 14]} />
        <SceneLights viewMode={viewMode} />
        <ModelLoader
          url={HERO_GLB_URL}
          fallback={<FloatingModel viewMode={viewMode} />}
        />
      </Canvas>
    </div>
  );
}
