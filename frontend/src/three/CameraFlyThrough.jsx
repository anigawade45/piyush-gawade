import { useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import { Video, Play, Pause } from 'lucide-react';
import * as THREE from 'three';

const WAYPOINTS = [
  { id: 'approach', label: '01 · Approach', pos: [4.2, 2.2, 4.8], lookAt: [0, 0.4, 0] },
  { id: 'courtyard', label: '02 · Courtyard Orbit', pos: [-3.8, 1.4, 3.6], lookAt: [0, 0.6, 0] },
  { id: 'threshold', label: '03 · Threshold', pos: [0.4, 0.9, 2.4], lookAt: [0, 0.6, -1.2] },
];

function FlyThroughCamera({ playing, activeWaypoint }) {
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const wp = WAYPOINTS[activeWaypoint];

    const driftX = playing ? Math.sin(t * 0.32) * 1.1 : 0;
    const driftY = playing ? Math.cos(t * 0.24) * 0.35 : 0;
    const driftZ = playing ? Math.cos(t * 0.28) * 0.8 : 0;

    const targetPos = new THREE.Vector3(
      wp.pos[0] + driftX,
      wp.pos[1] + driftY,
      wp.pos[2] + driftZ
    );

    state.camera.position.lerp(targetPos, delta * 1.6);
    state.camera.lookAt(wp.lookAt[0], wp.lookAt[1], wp.lookAt[2]);
  });

  return null;
}

function ArchitecturalScene({ palette }) {
  const accent = palette?.[2] || '#F5A039';
  const secondary = palette?.[3] || '#DE6828';

  return (
    <group>
      {/* Ground Plinth */}
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[6.5, 0.16, 5.2]} />
        <meshStandardMaterial color="#1C1815" roughness={0.78} metalness={0.08} />
      </mesh>

      {/* Main Cantilevered Roof */}
      <mesh position={[0, 1.85, -0.2]} castShadow>
        <boxGeometry args={[4.4, 0.18, 2.8]} />
        <meshStandardMaterial color="#2A231E" roughness={0.58} metalness={0.14} />
      </mesh>

      {/* Architectural Columns & Feature Wall */}
      <mesh position={[-1.4, 0.9, -0.6]} castShadow receiveShadow>
        <boxGeometry args={[0.35, 1.8, 1.9]} />
        <meshStandardMaterial color={secondary} roughness={0.62} metalness={0.1} />
      </mesh>
      <mesh position={[1.45, 0.9, 0.3]} castShadow receiveShadow>
        <boxGeometry args={[0.25, 1.8, 0.25]} />
        <meshStandardMaterial color="#F1DBA0" roughness={0.3} metalness={0.85} />
      </mesh>
      <mesh position={[0.2, 0.7, -1.1]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 1.4, 0.22]} />
        <meshStandardMaterial color="#241E1A" roughness={0.65} />
      </mesh>

      {/* Reflective Water Court */}
      <mesh position={[0.35, 0.02, 1.15]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.6, 1.4]} />
        <meshStandardMaterial color={accent} roughness={0.08} metalness={0.85} />
      </mesh>
    </group>
  );
}

export default function CameraFlyThrough({ palette }) {
  const [playing, setPlaying] = useState(true);
  const [waypoint, setWaypoint] = useState(0);

  return (
    <div className="rounded-2xl overflow-hidden bg-[#13110F] border border-[#F1DBA0]/15 sunset-border-glow">
      <div className="px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F1DBA0]">
          <Video className="w-4 h-4 text-[#F5A039]" />
          3D Camera Fly-Through Showcase
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {WAYPOINTS.map((wp, idx) => (
            <button
              key={wp.id}
              type="button"
              onClick={() => setWaypoint(idx)}
              className={`px-3 py-1.5 rounded-lg font-mono text-[11px] transition-colors cursor-pointer ${
                waypoint === idx
                  ? 'bg-[#F5A039] text-[#0B0A09] font-semibold'
                  : 'bg-[#1B1815] text-[#9E9389] hover:text-[#F5EFE6]'
              }`}
            >
              {wp.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B1815] border border-white/10 font-mono text-[11px] text-[#EBA487] cursor-pointer"
          >
            {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {playing ? 'Pause' : 'Play'}
          </button>
        </div>
      </div>

      <div className="relative h-[340px] sm:h-[420px] w-full bg-[#0B0A09]">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [4.2, 2.2, 4.8], fov: 42 }}
          gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
        >
          <color attach="background" args={['#0B0A09']} />
          <fog attach="fog" args={['#0B0A09', 7, 16]} />
          <ambientLight intensity={0.35} color="#F1DBA0" />
          <directionalLight position={[5, 6, 4]} intensity={3.2} color="#F5A039" castShadow />
          <pointLight position={[-3, 2, -2]} intensity={10} color="#DE6828" />
          <Environment preset="sunset" environmentIntensity={0.5} />
          <ArchitecturalScene palette={palette} />
          <FlyThroughCamera playing={playing} activeWaypoint={waypoint} />
          <ContactShadows position={[0, -0.01, 0]} opacity={0.55} scale={10} blur={2.2} />
        </Canvas>
      </div>
    </div>
  );
}
