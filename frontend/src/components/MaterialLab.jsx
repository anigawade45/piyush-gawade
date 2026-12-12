import { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, MeshTransmissionMaterial } from '@react-three/drei';
import { Sparkles, Sun, Layers } from 'lucide-react';
import * as THREE from 'three';

const MATERIALS = [
  {
    id: 'terracotta',
    name: 'Kiln Terracotta',
    subtitle: 'Roughness 0.58 · Subsurface Ceramic',
    swatch: '#DE6828',
    props: { color: '#DE6828', roughness: 0.58, metalness: 0.08, clearcoat: 0.15 },
  },
  {
    id: 'brass',
    name: 'Brushed Brass',
    subtitle: 'Roughness 0.24 · Anisotropic Metal',
    swatch: '#F5A039',
    props: { color: '#F1DBA0', roughness: 0.24, metalness: 0.92, clearcoat: 0.2 },
  },
  {
    id: 'glass',
    name: 'Molten Amber Glass',
    subtitle: 'IOR 1.52 · Physical Transmission',
    swatch: '#EBA487',
    isGlass: true,
  },
  {
    id: 'basalt',
    name: 'Honed Basalt',
    subtitle: 'Roughness 0.72 · Architectural Stone',
    swatch: '#2B2623',
    props: { color: '#2B2623', roughness: 0.72, metalness: 0.12, clearcoat: 0.05 },
  },
];

const LIGHTING_PRESETS = [
  {
    id: 'golden',
    name: 'Golden Hour',
    keyColor: '#F5A039',
    keyIntensity: 3.4,
    keyPos: [5, 2.5, 4],
    rimColor: '#DE6828',
    rimIntensity: 10,
    envIntensity: 0.65,
  },
  {
    id: 'studio',
    name: 'Studio Softbox',
    keyColor: '#FFF2DE',
    keyIntensity: 2.6,
    keyPos: [3, 5, 5],
    rimColor: '#F1DBA0',
    rimIntensity: 6,
    envIntensity: 0.85,
  },
  {
    id: 'dusk',
    name: 'Dusk Rim',
    keyColor: '#EBA487',
    keyIntensity: 2.2,
    keyPos: [-4, 2, -4],
    rimColor: '#DE6828',
    rimIntensity: 16,
    envIntensity: 0.35,
  },
];

function LookdevSpecimen({ material, lighting }) {
  const meshRef = useRef(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.22;
    }
  });

  return (
    <group>
      <mesh ref={meshRef} castShadow receiveShadow position={[0, 0.2, 0]}>
        <torusKnotGeometry args={[0.82, 0.26, 180, 32]} />
        {material.isGlass ? (
          <MeshTransmissionMaterial
            backside
            samples={6}
            thickness={1.2}
            chromaticAberration={0.08}
            anisotropy={0.2}
            distortion={0.15}
            distortionScale={0.25}
            temporalDistortion={0.1}
            ior={1.52}
            color="#EBA487"
            roughness={0.08}
          />
        ) : (
          <meshPhysicalMaterial
            color={material.props.color}
            roughness={material.props.roughness}
            metalness={material.props.metalness}
            clearcoat={material.props.clearcoat}
          />
        )}
      </mesh>

      {/* Calibration Pedestal */}
      <mesh position={[0, -1.05, 0]} receiveShadow>
        <cylinderGeometry args={[1.35, 1.45, 0.14, 64]} />
        <meshStandardMaterial color="#1A1714" roughness={0.6} metalness={0.2} />
      </mesh>

      <ambientLight intensity={0.28} color="#F1DBA0" />
      <directionalLight
        position={lighting.keyPos}
        intensity={lighting.keyIntensity}
        color={lighting.keyColor}
        castShadow
      />
      <pointLight position={[-4, 1, -3]} intensity={lighting.rimIntensity} color={lighting.rimColor} />
      <Environment preset="sunset" environmentIntensity={lighting.envIntensity} />
      <ContactShadows position={[0, -0.97, 0]} opacity={0.6} scale={5} blur={2.2} />
    </group>
  );
}

export default function MaterialLab() {
  const [activeMat, setActiveMat] = useState(MATERIALS[0]);
  const [activeLight, setActiveLight] = useState(LIGHTING_PRESETS[0]);

  return (
    <section id="lookdev-lab" className="relative py-24 lg:py-32 border-t border-white/5 bg-[#0E0C0A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DE6828]/15 border border-[#DE6828]/30 text-[#EBA487] font-mono text-xs uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Lookdev Lab
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5EFE6]">
              Physically Based <span className="gradient-text-sunset">Materials &amp; Light</span>
            </h2>
          </div>
          <p className="text-[#9E9389] max-w-md text-sm sm:text-base leading-relaxed">
            Drag to orbit the real-time WebGL lookdev specimen. Switch shaders and lighting rigs to
            inspect surface response, specular roll-off, and refraction.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive 3D Viewport */}
          <div className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-[#F1DBA0]/15 bg-[#0B0A09] min-h-100 sm:min-h-120 sunset-border-glow">
            {/* Viewport HUD */}
            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
              <div className="px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 font-mono text-[11px] text-[#F1DBA0] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F5A039] animate-pulse" />
                ACEScg · PBR SHADERBALL · DRAG TO ORBIT
              </div>
              <div className="hidden sm:block px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 font-mono text-[11px] text-[#9E9389]">
                {activeMat.name.toUpperCase()} / {activeLight.name.toUpperCase()}
              </div>
            </div>

            <Canvas
              shadows
              dpr={[1, 2]}
              camera={{ position: [0, 0.6, 3.8], fov: 40 }}
              gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
            >
              <color attach="background" args={['#0B0A09']} />
              <LookdevSpecimen material={activeMat} lighting={activeLight} />
              <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
            </Canvas>
          </div>

          {/* Shader & Lighting Controls */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6 p-6 rounded-2xl bg-[#141210] border border-white/10">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F1DBA0] mb-4">
                <Layers className="w-4 h-4 text-[#F5A039]" />
                Surface Shader
              </div>
              <div className="space-y-2.5">
                {MATERIALS.map((mat) => {
                  const selected = activeMat.id === mat.id;
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => setActiveMat(mat)}
                      className={`w-full flex items-center gap-3.5 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#DE6828]/15 border-[#F5A039]/60 text-[#F5EFE6]'
                          : 'bg-[#1B1815]/70 border-white/5 text-[#9E9389] hover:border-white/20 hover:text-[#F5EFE6]'
                      }`}
                    >
                      <span
                        className="w-7 h-7 rounded-full shrink-0 border border-white/20 shadow-inner"
                        style={{ backgroundColor: mat.swatch }}
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">{mat.name}</div>
                        <div className="font-mono text-[11px] opacity-75 truncate">{mat.subtitle}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F1DBA0] mb-3">
                <Sun className="w-4 h-4 text-[#F5A039]" />
                Lighting Rig
              </div>
              <div className="grid grid-cols-3 gap-2">
                {LIGHTING_PRESETS.map((preset) => {
                  const selected = activeLight.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setActiveLight(preset)}
                      className={`px-2.5 py-2.5 rounded-lg border font-mono text-[11px] transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#F5A039] text-[#0B0A09] border-[#F5A039] font-semibold'
                          : 'bg-[#1B1815] text-[#9E9389] border-white/10 hover:text-[#F5EFE6]'
                      }`}
                    >
                      {preset.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
