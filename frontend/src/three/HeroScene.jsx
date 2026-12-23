import { useRef, useEffect } from 'react';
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

function CameraRig({ dragRef }) {
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const isDragging = dragRef.current?.isDragging;
    const pointerX = isDragging ? 0 : state.pointer.x;
    const pointerY = isDragging ? 0 : state.pointer.y;

    const targetX = 0.35 + Math.sin(t * 0.2) * 0.22 + pointerX * 0.28;
    const targetY = 0.85 + Math.cos(t * 0.16) * 0.1 + pointerY * 0.16;
    const targetZ = 7.9 + Math.sin(t * 0.14) * 0.18;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, delta * 1.4);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, delta * 1.4);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, delta * 1.4);
    state.camera.lookAt(0.9, 0.12, 0);
  });

  return null;
}

export default function HeroScene({ viewMode = 'lit', season = 'summer' }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const bg = isLight
    ? LIGHT_SEASON_BG[season] || LIGHT_SEASON_BG.summer
    : DARK_SEASON_BG[season] || DARK_SEASON_BG.summer;

  const containerRef = useRef(null);
  const dragRef = useRef({
    isDragging: false,
    hasInteracted: false,
    lastX: 0,
    targetY: -0.5,
    velocity: 0,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const onPointerDown = (e) => {
      // Only start drag with primary mouse button or touch
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragRef.current.isDragging = true;
      dragRef.current.hasInteracted = true;
      dragRef.current.lastX = e.clientX;
      dragRef.current.velocity = 0;
    };

    const onPointerMove = (e) => {
      if (!dragRef.current.isDragging) return;
      const dx = e.clientX - dragRef.current.lastX;
      dragRef.current.lastX = e.clientX;
      const deltaRot = dx * 0.0085;
      dragRef.current.targetY += deltaRot;
      dragRef.current.velocity = deltaRot;
    };

    const onPointerUp = () => {
      dragRef.current.isDragging = false;
    };

    el.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    return () => {
      el.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  return (
    <WebGLErrorBoundary>
      <div
        ref={containerRef}
        style={{ touchAction: 'pan-y' }}
        className="absolute inset-0 z-0 pointer-events-auto cursor-grab active:cursor-grabbing select-none"
        aria-label="Interactive 3D building scene. Drag left or right to rotate 360 degrees."
      >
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
          <CameraRig dragRef={dragRef} />
          <color attach="background" args={[bg]} />
          <fog attach="fog" args={isLight ? [bg, 13.5, 26] : [bg, 9, 19]} />
          <SceneLights viewMode={viewMode} season={season} isLight={isLight} />
          <SeasonEffects season={season} isLight={isLight} />
          <ModelLoader
            url={HERO_GLB_URL}
            fallback={<FloatingModel viewMode={viewMode} season={season} dragRef={dragRef} />}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
