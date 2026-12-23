import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

let cachedRainTex = null;
function getRainStreakTexture() {
  if (cachedRainTex) return cachedRainTex;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 128, 256);

  // Subtle vertical water streaks
  for (let i = 0; i < 28; i++) {
    const x = ((i * 37) % 120) + 4;
    const y = (i * 53) % 210;
    const h = 24 + (i % 5) * 14;
    const grad = ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, 'rgba(210, 232, 255, 0)');
    grad.addColorStop(0.7, 'rgba(220, 238, 255, 0.36)');
    grad.addColorStop(1, 'rgba(240, 248, 255, 0.65)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = i % 3 === 0 ? 2 : 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + h);
    ctx.stroke();

    // Small droplet bead at tip
    ctx.fillStyle = 'rgba(235, 246, 255, 0.65)';
    ctx.beginPath();
    ctx.arc(x, y + h, i % 3 === 0 ? 1.8 : 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Scattered fine water beads
  for (let i = 0; i < 65; i++) {
    const x = (i * 29 + 11) % 128;
    const y = (i * 71 + 17) % 256;
    ctx.fillStyle = 'rgba(225, 242, 255, 0.42)';
    ctx.beginPath();
    ctx.arc(x, y, 0.9 + (i % 3) * 0.45, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.5, 1);
  cachedRainTex = tex;
  return tex;
}

let cachedFrostTex = null;
function getFrostGlassTexture() {
  if (cachedFrostTex) return cachedFrostTex;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);

  // Soft icy frost creeping up from the bottom edge
  const bottomGrad = ctx.createLinearGradient(0, 128, 0, 74);
  bottomGrad.addColorStop(0, 'rgba(232, 242, 252, 0.85)');
  bottomGrad.addColorStop(0.45, 'rgba(222, 236, 250, 0.35)');
  bottomGrad.addColorStop(1, 'rgba(222, 236, 250, 0)');
  ctx.fillStyle = bottomGrad;
  ctx.fillRect(0, 0, 128, 128);

  // Frosted left/right edges
  const leftGrad = ctx.createLinearGradient(0, 0, 26, 0);
  leftGrad.addColorStop(0, 'rgba(230, 240, 252, 0.65)');
  leftGrad.addColorStop(1, 'rgba(230, 240, 252, 0)');
  ctx.fillStyle = leftGrad;
  ctx.fillRect(0, 0, 26, 128);

  const rightGrad = ctx.createLinearGradient(128, 0, 102, 0);
  rightGrad.addColorStop(0, 'rgba(230, 240, 252, 0.65)');
  rightGrad.addColorStop(1, 'rgba(230, 240, 252, 0)');
  ctx.fillStyle = rightGrad;
  ctx.fillRect(102, 0, 26, 128);

  // Delicate frost corner crystals
  for (let i = 0; i < 45; i++) {
    const side = i % 2 === 0 ? 0 : 128;
    const cx = side === 0 ? (i * 7) % 34 : 128 - ((i * 7) % 34);
    const cy = 128 - ((i * 19) % 58);
    ctx.fillStyle = 'rgba(244, 249, 255, 0.45)';
    ctx.beginPath();
    ctx.arc(cx, cy, 1.2 + (i % 4) * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  cachedFrostTex = tex;
  return tex;
}

const PUDDLE_SPECS = [
  { pos: [2.32, -1.522, -1.9], rx: 0.34, rz: 0.72 },
  { pos: [2.56, -1.522, 0.25], rx: 0.32, rz: 0.85 },
  { pos: [2.28, -1.522, 2.25], rx: 0.36, rz: 0.68 },
  { pos: [0.95, -1.522, 2.55], rx: 0.42, rz: 0.26 },
  { pos: [0.15, -1.522, 2.15], rx: 0.34, rz: 0.22 },
];

const RIPPLE_SPECS = [
  { pos: [2.32, -1.519, -1.9], offset: 0.0, scale: 0.24 },
  { pos: [2.56, -1.519, 0.15], offset: 0.32, scale: 0.28 },
  { pos: [2.28, -1.519, 2.3], offset: 0.61, scale: 0.25 },
  { pos: [0.95, -1.519, 2.55], offset: 0.18, scale: 0.2 },
  { pos: [0.15, -1.519, 2.15], offset: 0.77, scale: 0.18 },
];

function RainRipples() {
  const ringRefs = useRef([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    RIPPLE_SPECS.forEach((spec, idx) => {
      const mesh = ringRefs.current[idx];
      if (!mesh) return;
      const phase = (t * 0.72 + spec.offset) % 1;
      const s = 0.25 + phase * spec.scale * 4.2;
      mesh.scale.set(s, s, 1);
      mesh.material.opacity = (1 - phase) * 0.55;
    });
  });

  return (
    <group>
      {RIPPLE_SPECS.map((spec, idx) => (
        <mesh
          key={`ripple-${idx}`}
          ref={(el) => {
            ringRefs.current[idx] = el;
          }}
          position={spec.pos}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.16, 0.195, 24]} />
          <meshBasicMaterial color="#CBE2FA" transparent opacity={0.45} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function RoadWeatherOverlay({ viewMode, season }) {
  if (viewMode !== 'lit') return null;

  if (season === 'rainy') {
    return (
      <group>
        {/* Full glossy wet asphalt sheen along road */}
        <mesh position={[2.42, -1.525, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.1, 8.45]} />
          <meshPhysicalMaterial
            color="#354B61"
            roughness={0.05}
            metalness={0.62}
            clearcoat={1}
            clearcoatRoughness={0.03}
            transparent
            opacity={0.34}
            depthWrite={false}
          />
        </mesh>
        {/* Wet sheen on parking bay */}
        <mesh position={[0.62, -1.525, 2.38]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.32, 1.16]} />
          <meshPhysicalMaterial
            color="#354B61"
            roughness={0.06}
            metalness={0.58}
            clearcoat={1}
            clearcoatRoughness={0.04}
            transparent
            opacity={0.3}
            depthWrite={false}
          />
        </mesh>
        {/* Wet sheen on side stepping-stone walkway */}
        <mesh position={[1.62, -1.524, 0.55]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.34, 2.4]} />
          <meshPhysicalMaterial
            color="#3B536B"
            roughness={0.06}
            metalness={0.5}
            clearcoat={1}
            transparent
            opacity={0.28}
            depthWrite={false}
          />
        </mesh>
        {/* Organic reflective standing water puddles */}
        {PUDDLE_SPECS.map((p, idx) => (
          <mesh
            key={`puddle-${idx}`}
            position={p.pos}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[p.rx, p.rz, 1]}
          >
            <circleGeometry args={[1, 24]} />
            <meshPhysicalMaterial
              color="#587A9B"
              roughness={0.02}
              metalness={0.82}
              reflectivity={1}
              clearcoat={1}
              clearcoatRoughness={0.01}
              envMapIntensity={2.4}
              transparent
              opacity={0.52}
              depthWrite={false}
            />
          </mesh>
        ))}
        {/* Expanding raindrop ripples on puddles */}
        <RainRipples />
      </group>
    );
  }

  if (season === 'winter') {
    return (
      <group>
        {/* Frosted snow blanket along road (subtle translucent dusting over asphalt) */}
        <mesh position={[2.42, -1.524, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.12, 8.5]} />
          <meshStandardMaterial color="#DCE6F0" roughness={0.94} transparent opacity={0.52} depthWrite={false} />
        </mesh>
        {/* Darker slushy tire tracks down the road */}
        <mesh position={[2.22, -1.521, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.14, 8.4]} />
          <meshStandardMaterial color="#4D5761" roughness={0.55} transparent opacity={0.42} depthWrite={false} />
        </mesh>
        <mesh position={[2.62, -1.521, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.14, 8.4]} />
          <meshStandardMaterial color="#4D5761" roughness={0.55} transparent opacity={0.42} depthWrite={false} />
        </mesh>
        {/* Snow drift banks piled along right curb */}
        <mesh position={[2.92, -1.495, 0]} scale={[1, 0.35, 1]}>
          <boxGeometry args={[0.26, 0.14, 8.5]} />
          <meshStandardMaterial color="#EBF2F8" roughness={0.95} />
        </mesh>
        {/* Snow drift banks piled along left curb (split around driveway apron) */}
        <mesh position={[1.88, -1.495, -1.28]} scale={[1, 0.35, 1]}>
          <boxGeometry args={[0.2, 0.14, 6.0]} />
          <meshStandardMaterial color="#EBF2F8" roughness={0.95} />
        </mesh>
        <mesh position={[1.88, -1.495, 3.65]} scale={[1, 0.35, 1]}>
          <boxGeometry args={[0.2, 0.14, 1.25]} />
          <meshStandardMaterial color="#EBF2F8" roughness={0.95} />
        </mesh>
        {/* Snow dusting over front parking area */}
        <mesh position={[0.62, -1.524, 2.38]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.36, 1.18]} />
          <meshStandardMaterial color="#DDE7F2" roughness={0.92} transparent opacity={0.58} depthWrite={false} />
        </mesh>
        {/* Snow drift bank along front edge of parking bay */}
        <mesh position={[0.45, -1.495, 2.94]} scale={[1, 0.35, 1]}>
          <boxGeometry args={[2.1, 0.13, 0.18]} />
          <meshStandardMaterial color="#EDF3F9" roughness={0.95} />
        </mesh>
        {/* Snow dusting on side stepping-stone walkway */}
        <mesh position={[1.62, -1.522, 0.55]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.36, 2.46]} />
          <meshStandardMaterial color="#E4EDF6" roughness={0.93} transparent opacity={0.65} depthWrite={false} />
        </mesh>
      </group>
    );
  }

  return null;
}

function ArchBox({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  size = [1, 1, 1],
  viewMode,
  solidColor = '#1C1A16',
  edgeColor = '#D6A45F',
  metalness = 0.2,
  roughness = 0.6,
  emissive = '#000000',
  emissiveIntensity = 0,
  fillOpacity = 0.36,
  edgeOpacity = 0.92,
}) {
  const [sx, sy, sz] = size;
  const boxGeo = useMemo(() => new THREE.BoxGeometry(sx, sy, sz), [sx, sy, sz]);
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(boxGeo), [boxGeo]);

  const isWireframe = viewMode === 'wireframe';
  const isClay = viewMode === 'clay';

  return (
    <group position={position} rotation={rotation}>
      {isWireframe ? (
        <>
          <mesh geometry={boxGeo}>
            <meshBasicMaterial
              color="#0B0B0A"
              transparent
              opacity={fillOpacity}
              depthWrite={false}
            />
          </mesh>
          <lineSegments geometry={edgeGeo}>
            <lineBasicMaterial color={edgeColor} transparent opacity={edgeOpacity} />
          </lineSegments>
        </>
      ) : isClay ? (
        <>
          <mesh geometry={boxGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color="#CFC6BA"
              roughness={0.86}
              metalness={0.04}
              polygonOffset
              polygonOffsetFactor={1}
              polygonOffsetUnits={1}
            />
          </mesh>
          <lineSegments geometry={edgeGeo}>
            <lineBasicMaterial color="#9E9386" transparent opacity={0.28} />
          </lineSegments>
        </>
      ) : (
        <>
          <mesh geometry={boxGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color={solidColor}
              roughness={roughness}
              metalness={metalness}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
              polygonOffset
              polygonOffsetFactor={1}
              polygonOffsetUnits={1}
            />
          </mesh>
          <lineSegments geometry={edgeGeo}>
            <lineBasicMaterial color={edgeColor} transparent opacity={0.2} />
          </lineSegments>
        </>
      )}
    </group>
  );
}

let cachedBeamTex = null;
function getHeadlightBeamTexture() {
  if (cachedBeamTex) return cachedBeamTex;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 16, 4, 64, 24, 96);
  grad.addColorStop(0, 'rgba(255, 246, 214, 0.85)');
  grad.addColorStop(0.28, 'rgba(255, 230, 168, 0.35)');
  grad.addColorStop(0.7, 'rgba(255, 212, 130, 0.08)');
  grad.addColorStop(1, 'rgba(255, 200, 110, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  cachedBeamTex = tex;
  return tex;
}

function Wheel({ position, viewMode }) {
  const tireGeo = useMemo(() => new THREE.CylinderGeometry(0.115, 0.115, 0.085, 20), []);
  const rimGeo = useMemo(() => new THREE.CylinderGeometry(0.068, 0.068, 0.09, 14), []);
  const hubGeo = useMemo(() => new THREE.CylinderGeometry(0.025, 0.025, 0.094, 10), []);
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(tireGeo, 20), [tireGeo]);

  const isWireframe = viewMode === 'wireframe';
  const isClay = viewMode === 'clay';

  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]}>
      {isWireframe ? (
        <>
          <mesh geometry={tireGeo}>
            <meshBasicMaterial color="#0B0B0A" transparent opacity={0.65} depthWrite={false} />
          </mesh>
          <lineSegments geometry={edgeGeo}>
            <lineBasicMaterial color="#D6A45F" transparent opacity={0.95} />
          </lineSegments>
        </>
      ) : isClay ? (
        <>
          <mesh geometry={tireGeo} castShadow>
            <meshStandardMaterial color="#A8A095" roughness={0.88} />
          </mesh>
          <mesh geometry={rimGeo}>
            <meshStandardMaterial color="#D2CAC0" roughness={0.65} />
          </mesh>
        </>
      ) : (
        <>
          <mesh geometry={tireGeo} castShadow>
            <meshStandardMaterial color="#141413" roughness={0.62} metalness={0.28} />
          </mesh>
          {/* Brushed alloy rim */}
          <mesh geometry={rimGeo}>
            <meshStandardMaterial color="#B8B2A8" roughness={0.24} metalness={0.88} />
          </mesh>
          {/* Center gold lug hub */}
          <mesh geometry={hubGeo}>
            <meshStandardMaterial color="#D6A45F" roughness={0.22} metalness={0.92} />
          </mesh>
        </>
      )}
    </group>
  );
}

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function ArchVehicle({ viewMode, season = 'summer' }) {
  const carRef = useRef(null);
  const beamTex = useMemo(() => getHeadlightBeamTexture(), []);
  const isLit = viewMode === 'lit';
  const isRainy = season === 'rainy' && isLit;
  const isWinter = season === 'winter' && isLit;

  const bodyColor = isRainy ? '#192028' : isWinter ? '#2D343C' : '#262320';
  const bodyRough = isRainy ? 0.08 : 0.28;
  const bodyMetal = isRainy ? 0.78 : 0.58;
  const glassColor = isWinter ? '#7D95AA' : isRainy ? '#1F3345' : '#263440';

  useFrame((state) => {
    if (!carRef.current) return;
    // Play once slowly: glide down the road, turn gently into the front parking bay, and stay parked
    const t = state.clock.elapsedTime;
    const progress = clamp01(t / 18.0);

    if (progress < 0.54) {
      // Phase 1: Drive down middle of road from behind house to parking turn
      const p = progress / 0.54;
      carRef.current.position.x = 2.42;
      carRef.current.position.z = THREE.MathUtils.lerp(-3.8, 2.38, p);
      carRef.current.rotation.y = 0;
    } else if (progress < 0.78) {
      // Phase 2: Smooth 90-degree turn from road into front parking apron
      const p = easeInOutQuad((progress - 0.54) / 0.24);
      carRef.current.position.x = THREE.MathUtils.lerp(2.42, 1.55, p);
      carRef.current.position.z = 2.38 + Math.sin(p * Math.PI) * 0.12;
      carRef.current.rotation.y = THREE.MathUtils.lerp(0, -Math.PI / 2, p);
    } else if (progress < 1.0) {
      // Phase 3: Pull straight into the marked parking bay in front of the house
      const p = easeInOutQuad((progress - 0.78) / 0.22);
      carRef.current.position.x = THREE.MathUtils.lerp(1.55, 0.55, p);
      carRef.current.position.z = 2.38;
      carRef.current.rotation.y = -Math.PI / 2;
    } else {
      // Phase 4: Stay parked cleanly in front of the house (no reverse/loop)
      carRef.current.position.x = 0.55;
      carRef.current.position.z = 2.38;
      carRef.current.rotation.y = -Math.PI / 2;
    }
  });

  return (
    <group ref={carRef} position={[2.42, -1.5, -3.8]}>
      {/* Main Lower Sculpted Body */}
      <ArchBox
        position={[0, 0.155, 0]}
        size={[0.48, 0.145, 1.02]}
        viewMode={viewMode}
        solidColor={bodyColor}
        edgeColor="#D6A45F"
        metalness={bodyMetal}
        roughness={bodyRough}
        fillOpacity={0.5}
      />
      {/* Front & Rear Lower Bumper Trim / Bronze Splitter */}
      <ArchBox
        position={[0, 0.09, 0.515]}
        size={[0.46, 0.05, 0.06]}
        viewMode={viewMode}
        solidColor="#171513"
        edgeColor="#D6A45F"
        metalness={0.5}
        roughness={0.35}
      />
      <ArchBox
        position={[0, 0.09, -0.515]}
        size={[0.46, 0.055, 0.06]}
        viewMode={viewMode}
        solidColor="#171513"
        edgeColor="#B9784D"
        metalness={0.5}
        roughness={0.35}
      />
      {/* Side Rocker Skirts (warm bronze accent trim) */}
      <ArchBox
        position={[0.242, 0.095, 0]}
        size={[0.018, 0.028, 0.72]}
        viewMode={viewMode}
        solidColor="#B9784D"
        edgeColor="#D6A45F"
        metalness={0.7}
      />
      <ArchBox
        position={[-0.242, 0.095, 0]}
        size={[0.018, 0.028, 0.72]}
        viewMode={viewMode}
        solidColor="#B9784D"
        edgeColor="#D6A45F"
        metalness={0.7}
      />

      {/* Sleek Sloped Front Hood */}
      <ArchBox
        position={[0, 0.232, 0.34]}
        rotation={[0.09, 0, 0]}
        size={[0.45, 0.032, 0.32]}
        viewMode={viewMode}
        solidColor={bodyColor}
        edgeColor="#D6A45F"
        metalness={bodyMetal}
        roughness={bodyRough}
      />
      {/* Rear Trunk Deck */}
      <ArchBox
        position={[0, 0.236, -0.37]}
        rotation={[-0.06, 0, 0]}
        size={[0.44, 0.03, 0.24]}
        viewMode={viewMode}
        solidColor={bodyColor}
        edgeColor="#D6A45F"
        metalness={bodyMetal}
        roughness={bodyRough}
      />

      {/* Aerodynamic Tapered Cabin Core (Dark interior glazing) */}
      <ArchBox
        position={[0, 0.295, -0.04]}
        size={[0.37, 0.11, 0.42]}
        viewMode={viewMode}
        solidColor={glassColor}
        edgeColor="#D6A45F"
        metalness={isRainy ? 0.85 : 0.6}
        roughness={isRainy ? 0.04 : 0.14}
        fillOpacity={0.25}
      />
      {/* Raked Front Windshield */}
      <ArchBox
        position={[0, 0.288, 0.195]}
        rotation={[0.62, 0, 0]}
        size={[0.36, 0.018, 0.19]}
        viewMode={viewMode}
        solidColor={glassColor}
        edgeColor="#F4F0E8"
        metalness={0.82}
        roughness={0.05}
      />
      {/* Fastback Sloped Rear Glass */}
      <ArchBox
        position={[0, 0.286, -0.265]}
        rotation={[-0.56, 0, 0]}
        size={[0.35, 0.018, 0.2]}
        viewMode={viewMode}
        solidColor={glassColor}
        edgeColor="#F4F0E8"
        metalness={0.82}
        roughness={0.05}
      />
      {/* Sleek Tapered Roof Panel */}
      <ArchBox
        position={[0, 0.356, -0.035]}
        size={[0.36, 0.022, 0.36]}
        viewMode={viewMode}
        solidColor={bodyColor}
        edgeColor="#D6A45F"
        metalness={bodyMetal}
        roughness={bodyRough}
      />

      {/* Side-View Mirrors */}
      <ArchBox
        position={[0.255, 0.255, 0.12]}
        size={[0.055, 0.028, 0.042]}
        viewMode={viewMode}
        solidColor={bodyColor}
        edgeColor="#D6A45F"
        metalness={0.65}
      />
      <ArchBox
        position={[-0.255, 0.255, 0.12]}
        size={[0.055, 0.028, 0.042]}
        viewMode={viewMode}
        solidColor={bodyColor}
        edgeColor="#D6A45F"
        metalness={0.65}
      />

      {/* Luxury Front Grille with Subtle Vertical Gold Trim */}
      <mesh position={[0, 0.145, 0.525]}>
        <boxGeometry args={[0.18, 0.06, 0.02]} />
        <meshStandardMaterial color="#0F0E0D" roughness={0.5} metalness={0.6} />
      </mesh>
      {[-0.06, -0.02, 0.02, 0.06].map((x, idx) => (
        <mesh key={`grille-${idx}`} position={[x, 0.145, 0.537]}>
          <boxGeometry args={[0.008, 0.05, 0.008]} />
          <meshStandardMaterial color="#D6A45F" roughness={0.25} metalness={0.9} />
        </mesh>
      ))}

      {/* Dual Glowing LED Headlights (+Z Front) */}
      <mesh position={[0.155, 0.175, 0.525]}>
        <boxGeometry args={[0.115, 0.028, 0.026]} />
        <meshStandardMaterial
          color="#FFFBF0"
          emissive="#FFE8B5"
          emissiveIntensity={isLit ? 1.85 : 0.6}
        />
      </mesh>
      <mesh position={[-0.155, 0.175, 0.525]}>
        <boxGeometry args={[0.115, 0.028, 0.026]} />
        <meshStandardMaterial
          color="#FFFBF0"
          emissive="#FFE8B5"
          emissiveIntensity={isLit ? 1.85 : 0.6}
        />
      </mesh>

      {/* Subtle Realistic Headlight Ground Glow (Lit mode — no harsh cones) */}
      {isLit && (
        <group>
          {/* Gentle warm fill light ahead of bumper */}
          <pointLight position={[0, 0.18, 0.72]} intensity={0.75} distance={1.8} color="#FFE9BD" />

          {/* Left & Right Soft Fading Ground Light Pools */}
          <mesh position={[0.15, 0.006, 0.8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.26, 0.58]} />
            <meshBasicMaterial
              map={beamTex}
              color="#FFEBC2"
              transparent
              opacity={isRainy ? 0.24 : isWinter ? 0.18 : 0.14}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <mesh position={[-0.15, 0.006, 0.8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.26, 0.58]} />
            <meshBasicMaterial
              map={beamTex}
              color="#FFEBC2"
              transparent
              opacity={isRainy ? 0.24 : isWinter ? 0.18 : 0.14}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      )}

      {/* Sleek Full-Width Glowing LED Taillight Bar (-Z Rear) */}
      <mesh position={[0, 0.18, -0.52]}>
        <boxGeometry args={[0.4, 0.024, 0.024]} />
        <meshStandardMaterial
          color="#FF6B4A"
          emissive="#E04328"
          emissiveIntensity={isLit ? 1.5 : 0.5}
        />
      </mesh>
      {isLit && (
        <mesh position={[0, 0.006, -0.7]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.38, 0.3]} />
          <meshBasicMaterial
            color="#E04328"
            transparent
            opacity={isRainy ? 0.12 : 0.06}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}

      {/* Winter Snow Blanket accumulated on tapered roof, hood & trunk */}
      {isWinter && (
        <group>
          <mesh position={[0, 0.374, -0.035]}>
            <boxGeometry args={[0.33, 0.022, 0.32]} />
            <meshStandardMaterial color="#EDF3F9" roughness={0.95} />
          </mesh>
          <mesh position={[0, 0.256, 0.34]} rotation={[0.09, 0, 0]}>
            <boxGeometry args={[0.41, 0.018, 0.26]} />
            <meshStandardMaterial color="#E7EFF7" roughness={0.94} />
          </mesh>
          <mesh position={[0, 0.258, -0.37]} rotation={[-0.06, 0, 0]}>
            <boxGeometry args={[0.4, 0.018, 0.2]} />
            <meshStandardMaterial color="#E7EFF7" roughness={0.94} />
          </mesh>
        </group>
      )}

      {/* Rainy Glossy Clearcoat Water Sheen across car roof & hood */}
      {isRainy && (
        <group>
          <mesh position={[0, 0.369, -0.035]}>
            <boxGeometry args={[0.34, 0.006, 0.34]} />
            <meshPhysicalMaterial
              color="#7DA4C7"
              roughness={0.02}
              metalness={0.9}
              clearcoat={1}
              transparent
              opacity={0.45}
            />
          </mesh>
          <mesh position={[0, 0.251, 0.34]} rotation={[0.09, 0, 0]}>
            <boxGeometry args={[0.43, 0.006, 0.28]} />
            <meshPhysicalMaterial
              color="#7DA4C7"
              roughness={0.02}
              metalness={0.85}
              clearcoat={1}
              transparent
              opacity={0.4}
            />
          </mesh>
        </group>
      )}

      {/* 4 Detailed Wheels with Brushed Alloy Rims & Gold Hubs */}
      <group rotation={[0, Math.PI / 2, 0]}>
        <Wheel position={[-0.31, 0.095, 0.235]} viewMode={viewMode} />
        <Wheel position={[-0.31, 0.095, -0.235]} viewMode={viewMode} />
        <Wheel position={[0.31, 0.095, 0.235]} viewMode={viewMode} />
        <Wheel position={[0.31, 0.095, -0.235]} viewMode={viewMode} />
      </group>
    </group>
  );
}

const PINE_TIERS = [
  { y: 0.42, r: 0.28, h: 0.34, rotY: 0.0, shade: 0 },
  { y: 0.6, r: 0.23, h: 0.32, rotY: 0.45, shade: 1 },
  { y: 0.77, r: 0.175, h: 0.29, rotY: 0.9, shade: 2 },
  { y: 0.92, r: 0.12, h: 0.25, rotY: 1.35, shade: 3 },
];

const BROADLEAF_PUFFS = [
  { pos: [0, 0.72, 0], r: 0.2, sx: 1.15, sy: 0.88, sz: 1.05, shade: 2 },
  { pos: [-0.14, 0.6, 0.08], r: 0.155, sx: 1.05, sy: 0.92, sz: 1.0, shade: 0 },
  { pos: [0.15, 0.61, 0.06], r: 0.16, sx: 1.0, sy: 0.9, sz: 1.08, shade: 1 },
  { pos: [-0.05, 0.59, -0.14], r: 0.15, sx: 1.1, sy: 0.88, sz: 1.0, shade: 0 },
  { pos: [0.11, 0.68, -0.09], r: 0.145, sx: 1.05, sy: 0.95, sz: 0.98, shade: 2 },
  { pos: [-0.09, 0.73, -0.03], r: 0.135, sx: 1.0, sy: 0.92, sz: 1.05, shade: 3 },
  { pos: [0.02, 0.82, 0.03], r: 0.12, sx: 1.08, sy: 0.85, sz: 1.0, shade: 3 },
];

function ArchTree({ position, scale = 1, viewMode, variant = 0, season = 'summer' }) {
  const isPine = variant % 2 === 0;
  const isWireframe = viewMode === 'wireframe';
  const isClay = viewMode === 'clay';
  const isWinter = season === 'winter';
  const isRainy = season === 'rainy';

  const trunkGeo = useMemo(() => new THREE.CylinderGeometry(0.024, 0.05, isPine ? 0.52 : 0.46, 10), [isPine]);
  const rootGeo = useMemo(() => new THREE.CylinderGeometry(0.05, 0.075, 0.08, 10), []);
  const branchGeo = useMemo(() => new THREE.CylinderGeometry(0.011, 0.02, 0.24, 6), []);
  const trunkEdge = useMemo(() => new THREE.EdgesGeometry(trunkGeo, 20), [trunkGeo]);

  const puffGeo = useMemo(() => new THREE.IcosahedronGeometry(1, 1), []);
  const puffEdge = useMemo(() => new THREE.EdgesGeometry(puffGeo, 22), [puffGeo]);

  const pineGeos = useMemo(
    () => PINE_TIERS.map((t) => new THREE.ConeGeometry(t.r, t.h, 11)),
    []
  );
  const pineEdges = useMemo(
    () => pineGeos.map((g) => new THREE.EdgesGeometry(g, 20)),
    [pineGeos]
  );

  const barkColor = isClay ? '#B8ADA0' : isRainy ? '#3A2A1E' : '#4E3828';
  const foliagePalette = useMemo(() => {
    if (isClay) return ['#C4BBB0', '#CCC3B8', '#D4CCC1', '#DBD4C9'];
    if (isWinter) return ['#A8B9C7', '#BCCBD8', '#D2DEE9', '#E6EEF6'];
    if (isRainy) return ['#244033', '#2E4F3E', '#39604B', '#457258'];
    return isPine
      ? ['#2F4026', '#3A4F2F', '#465F37', '#547040']
      : ['#3A4A2B', '#485C35', '#586F3F', '#6B8249'];
  }, [isClay, isWinter, isRainy, isPine]);

  const wireCrownColor =
    isWinter ? '#DCE8F5' : isRainy ? '#8EB3D4' : isPine ? '#D6A45F' : '#B9784D';

  const roughness = isRainy ? 0.36 : isWinter ? 0.88 : 0.82;
  const metalness = isRainy ? 0.14 : 0.04;

  return (
    <group position={position} scale={scale}>
      {/* Root Flare Base */}
      {!isWireframe && (
        <mesh geometry={rootGeo} position={[0, 0.035, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={barkColor} roughness={0.94} />
        </mesh>
      )}

      {/* Tapered Organic Trunk */}
      <group position={[0, isPine ? 0.25 : 0.23, 0]}>
        {isWireframe ? (
          <lineSegments geometry={trunkEdge}>
            <lineBasicMaterial color="#B9784D" transparent opacity={0.85} />
          </lineSegments>
        ) : (
          <mesh geometry={trunkGeo} castShadow receiveShadow>
            <meshStandardMaterial color={barkColor} roughness={0.92} />
          </mesh>
        )}
      </group>

      {isPine ? (
        /* Layered Realistic Pine / Cypress Foliage Tiers */
        <group>
          {PINE_TIERS.map((tier, idx) => (
            <group key={`pine-tier-${idx}`} position={[0, tier.y, 0]} rotation={[0, tier.rotY, 0]}>
              {isWireframe ? (
                <>
                  <mesh geometry={pineGeos[idx]}>
                    <meshBasicMaterial color="#0B0B0A" transparent opacity={0.32} depthWrite={false} />
                  </mesh>
                  <lineSegments geometry={pineEdges[idx]}>
                    <lineBasicMaterial color={wireCrownColor} transparent opacity={0.88} />
                  </lineSegments>
                </>
              ) : (
                <>
                  <mesh geometry={pineGeos[idx]} castShadow receiveShadow>
                    <meshStandardMaterial
                      color={foliagePalette[tier.shade]}
                      roughness={roughness}
                      metalness={metalness}
                    />
                  </mesh>
                  {/* Soft snow dusting cap on upper pine tier slopes in Winter */}
                  {isWinter && viewMode === 'lit' && (
                    <mesh position={[0, tier.h * 0.16, 0]} scale={[0.88, 0.7, 0.88]}>
                      <coneGeometry args={[tier.r * 0.96, tier.h * 0.72, 11]} />
                      <meshStandardMaterial color="#ECF3F9" roughness={0.95} />
                    </mesh>
                  )}
                </>
              )}
            </group>
          ))}
        </group>
      ) : (
        /* Organic Multi-Lobe Broadleaf Canopy Tree with Subtle Branches */
        <group>
          {!isWireframe && (
            <>
              <mesh geometry={branchGeo} position={[-0.08, 0.45, 0.04]} rotation={[0.25, 0, 0.62]} castShadow>
                <meshStandardMaterial color={barkColor} roughness={0.92} />
              </mesh>
              <mesh geometry={branchGeo} position={[0.09, 0.46, -0.04]} rotation={[-0.22, 0, -0.58]} castShadow>
                <meshStandardMaterial color={barkColor} roughness={0.92} />
              </mesh>
            </>
          )}
          {BROADLEAF_PUFFS.map((puff, idx) => (
            <group
              key={`leaf-puff-${idx}`}
              position={puff.pos}
              scale={[puff.r * puff.sx, puff.r * puff.sy, puff.r * puff.sz]}
            >
              {isWireframe ? (
                <>
                  <mesh geometry={puffGeo}>
                    <meshBasicMaterial color="#0B0B0A" transparent opacity={0.28} depthWrite={false} />
                  </mesh>
                  <lineSegments geometry={puffEdge}>
                    <lineBasicMaterial color={wireCrownColor} transparent opacity={0.78} />
                  </lineSegments>
                </>
              ) : (
                <>
                  <mesh geometry={puffGeo} castShadow receiveShadow>
                    <meshStandardMaterial
                      color={foliagePalette[puff.shade]}
                      roughness={roughness}
                      metalness={metalness}
                    />
                  </mesh>
                  {/* Delicate snow cap perched on upper leaf clusters in Winter */}
                  {isWinter && viewMode === 'lit' && puff.pos[1] >= 0.68 && (
                    <mesh position={[0, 0.36, 0]} scale={[0.88, 0.52, 0.88]} geometry={puffGeo}>
                      <meshStandardMaterial color="#EEF5FA" roughness={0.95} />
                    </mesh>
                  )}
                </>
              )}
            </group>
          ))}
        </group>
      )}
    </group>
  );
}

function GlassPane({
  position = [0, 0, 0],
  size = [1, 0.5, 0.03],
  viewMode,
  frameColor = '#D6A45F',
  season = 'summer',
}) {
  const [sx, sy, sz] = size;
  const paneGeo = useMemo(() => new THREE.BoxGeometry(sx, sy, sz), [sx, sy, sz]);
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(paneGeo), [paneGeo]);
  const isWireframe = viewMode === 'wireframe';
  const isClay = viewMode === 'clay';
  const isRainy = season === 'rainy';
  const isWinter = season === 'winter';

  const rainTex = useMemo(() => getRainStreakTexture(), []);
  const frostTex = useMemo(() => getFrostGlassTexture(), []);

  const frameThick = 0.025;
  const isAlongX = sx >= sz;
  const overlayW = isAlongX ? sx : sz;

  return (
    <group position={position}>
      {isWireframe ? (
        <>
          <mesh geometry={paneGeo}>
            <meshBasicMaterial color="#0B0B0A" transparent opacity={0.14} depthWrite={false} />
          </mesh>
          <lineSegments geometry={edgeGeo}>
            <lineBasicMaterial color="#F4F0E8" transparent opacity={0.78} />
          </lineSegments>
        </>
      ) : isClay ? (
        <mesh geometry={paneGeo}>
          <meshStandardMaterial color="#B9C2C7" transparent opacity={0.45} roughness={0.2} metalness={0.1} />
        </mesh>
      ) : (
        <>
          {/* Translucent Reflective Architectural Glass */}
          <mesh geometry={paneGeo}>
            <meshPhysicalMaterial
              color={isRainy ? '#324B5E' : isWinter ? '#6E899E' : '#3D5260'}
              transparent
              opacity={isWinter ? 0.54 : isRainy ? 0.5 : 0.44}
              roughness={isRainy ? 0.02 : isWinter ? 0.14 : 0.04}
              metalness={isRainy ? 0.68 : isWinter ? 0.35 : 0.55}
              reflectivity={1}
              clearcoat={1}
              clearcoatRoughness={isRainy ? 0.01 : 0.02}
              envMapIntensity={isRainy ? 2.6 : 2.2}
              depthWrite={false}
            />
          </mesh>
          {/* Summer diagonal sun-reflection glint */}
          {season === 'summer' && (
            <mesh
              position={[isAlongX ? sx * 0.14 : 0.014, sy * 0.04, isAlongX ? 0.014 : sz * 0.14]}
              rotation={[0, isAlongX ? 0 : Math.PI / 2, -0.38]}
            >
              <planeGeometry args={[Math.max(0.08, overlayW * 0.18), sy * 0.92]} />
              <meshBasicMaterial color="#FFF0CC" transparent opacity={0.16} depthWrite={false} />
            </mesh>
          )}
          {/* Rainy animated water streaks & droplets on glass */}
          {isRainy && (
            <mesh
              position={[isAlongX ? 0 : 0.016, 0, isAlongX ? 0.016 : 0]}
              rotation={[0, isAlongX ? 0 : Math.PI / 2, 0]}
            >
              <planeGeometry args={[overlayW * 0.98, sy * 0.98]} />
              <meshBasicMaterial
                map={rainTex}
                transparent
                opacity={0.72}
                depthWrite={false}
                side={THREE.DoubleSide}
              />
            </mesh>
          )}
          {/* Winter frosted snow condensation edges + sill snow lip */}
          {isWinter && (
            <>
              <mesh
                position={[isAlongX ? 0 : 0.016, 0, isAlongX ? 0.016 : 0]}
                rotation={[0, isAlongX ? 0 : Math.PI / 2, 0]}
              >
                <planeGeometry args={[overlayW * 0.98, sy * 0.98]} />
                <meshBasicMaterial
                  map={frostTex}
                  transparent
                  opacity={0.85}
                  depthWrite={false}
                  side={THREE.DoubleSide}
                />
              </mesh>
              <mesh position={[0, sy / 2 + 0.016, 0]}>
                <boxGeometry args={[sx + frameThick, 0.018, sz + 0.025]} />
                <meshStandardMaterial color="#EAF2F8" roughness={0.95} />
              </mesh>
              <mesh position={[0, -sy / 2 + 0.014, 0]}>
                <boxGeometry args={[sx + frameThick, 0.018, sz + 0.028]} />
                <meshStandardMaterial color="#E2ECF5" roughness={0.95} />
              </mesh>
            </>
          )}
          {/* Subtle top & bottom metallic window frame rails */}
          <mesh position={[0, sy / 2, 0]}>
            <boxGeometry args={[sx + frameThick, frameThick, sz + 0.015]} />
            <meshStandardMaterial color={frameColor} roughness={0.28} metalness={0.85} />
          </mesh>
          <mesh position={[0, -sy / 2, 0]}>
            <boxGeometry args={[sx + frameThick, frameThick, sz + 0.015]} />
            <meshStandardMaterial color={frameColor} roughness={0.28} metalness={0.85} />
          </mesh>
          {/* Side frame rails */}
          {isAlongX ? (
            <>
              <mesh position={[-sx / 2, 0, 0]}>
                <boxGeometry args={[frameThick, sy, sz + 0.015]} />
                <meshStandardMaterial color={frameColor} roughness={0.28} metalness={0.85} />
              </mesh>
              <mesh position={[sx / 2, 0, 0]}>
                <boxGeometry args={[frameThick, sy, sz + 0.015]} />
                <meshStandardMaterial color={frameColor} roughness={0.28} metalness={0.85} />
              </mesh>
            </>
          ) : (
            <>
              <mesh position={[0, 0, -sz / 2]}>
                <boxGeometry args={[sx + 0.015, sy, frameThick]} />
                <meshStandardMaterial color={frameColor} roughness={0.28} metalness={0.85} />
              </mesh>
              <mesh position={[0, 0, sz / 2]}>
                <boxGeometry args={[sx + 0.015, sy, frameThick]} />
                <meshStandardMaterial color={frameColor} roughness={0.28} metalness={0.85} />
              </mesh>
            </>
          )}
        </>
      )}
    </group>
  );
}

function GlassRailing({ position = [0, 0, 0], size = [1, 0.22, 0.03], viewMode, season = 'summer' }) {
  const [sx, sy, sz] = size;
  const paneGeo = useMemo(() => new THREE.BoxGeometry(sx, sy, sz), [sx, sy, sz]);
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(paneGeo), [paneGeo]);
  const isWireframe = viewMode === 'wireframe';
  const isClay = viewMode === 'clay';
  const isRainy = season === 'rainy';
  const isWinter = season === 'winter';
  const isAlongX = sx >= sz;
  const overlayW = isAlongX ? sx : sz;
  const rainTex = useMemo(() => getRainStreakTexture(), []);
  const frostTex = useMemo(() => getFrostGlassTexture(), []);

  return (
    <group position={position}>
      {isWireframe ? (
        <lineSegments geometry={edgeGeo}>
          <lineBasicMaterial color="#F4F0E8" transparent opacity={0.72} />
        </lineSegments>
      ) : isClay ? (
        <mesh geometry={paneGeo}>
          <meshStandardMaterial color="#C8CFD2" transparent opacity={0.5} roughness={0.3} />
        </mesh>
      ) : (
        <>
          <mesh geometry={paneGeo}>
            <meshPhysicalMaterial
              color={isRainy ? '#3C5970' : isWinter ? '#7D99AF' : '#4B6270'}
              transparent
              opacity={isWinter ? 0.48 : 0.38}
              roughness={isRainy ? 0.02 : isWinter ? 0.14 : 0.04}
              metalness={isRainy ? 0.65 : 0.5}
              reflectivity={1}
              clearcoat={1}
              clearcoatRoughness={isRainy ? 0.01 : 0.03}
              envMapIntensity={2.0}
              depthWrite={false}
            />
          </mesh>
          {/* Rainy water droplets on balcony glass */}
          {isRainy && (
            <mesh
              position={[isAlongX ? 0 : 0.015, 0, isAlongX ? 0.015 : 0]}
              rotation={[0, isAlongX ? 0 : Math.PI / 2, 0]}
            >
              <planeGeometry args={[overlayW * 0.98, sy * 0.96]} />
              <meshBasicMaterial
                map={rainTex}
                transparent
                opacity={0.58}
                depthWrite={false}
                side={THREE.DoubleSide}
              />
            </mesh>
          )}
          {/* Winter frost rim + accumulated snow strip on top handrail */}
          {isWinter && (
            <>
              <mesh
                position={[isAlongX ? 0 : 0.015, 0, isAlongX ? 0.015 : 0]}
                rotation={[0, isAlongX ? 0 : Math.PI / 2, 0]}
              >
                <planeGeometry args={[overlayW * 0.98, sy * 0.96]} />
                <meshBasicMaterial
                  map={frostTex}
                  transparent
                  opacity={0.78}
                  depthWrite={false}
                  side={THREE.DoubleSide}
                />
              </mesh>
              <mesh position={[0, sy / 2 + 0.03, 0]}>
                <boxGeometry args={[sx + 0.02, 0.022, sz + 0.03]} />
                <meshStandardMaterial color="#EDF4FA" roughness={0.95} />
              </mesh>
            </>
          )}
          {/* Thin brushed gold top handrail */}
          <mesh position={[0, sy / 2 + 0.012, 0]}>
            <boxGeometry args={[sx + 0.02, 0.024, sz + 0.02]} />
            <meshStandardMaterial color="#D6A45F" roughness={0.22} metalness={0.9} />
          </mesh>
        </>
      )}
    </group>
  );
}

function FloorStage({ progress, start, end, baseY, children }) {
  const groupRef = useRef(null);

  useFrame(() => {
    if (!groupRef.current) return;
    const raw = clamp01((progress.current - start) / (end - start));
    const eased = easeOutCubic(raw);
    groupRef.current.visible = raw > 0.005;
    groupRef.current.scale.y = Math.max(0.001, eased);
    groupRef.current.position.y = baseY * (1 - eased);
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {children}
    </group>
  );
}

export default function FloatingModel({ viewMode = 'lit', season = 'summer', dragRef = null }) {
  const buildingRef = useRef(null);
  const progressRef = useRef(0);

  const columnCoords = useMemo(
    () => [
      [-1.05, -0.78],
      [-0.35, -0.78],
      [0.35, -0.78],
      [1.05, -0.78],
      [-1.05, 0.78],
      [-0.35, 0.78],
      [0.35, 0.78],
      [1.05, 0.78],
    ],
    []
  );

  const louverX = useMemo(() => [-0.95, -0.72, -0.49, -0.26, -0.03, 0.2, 0.43, 0.66, 0.89], []);
  const upperMullionX = useMemo(() => [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75], []);
  const stairSteps = useMemo(() => [0, 1, 2, 3, 4], []);
  const roadDashes = useMemo(() => [-3.4, -2.55, -1.7, -0.85, 0, 0.85, 1.7, 2.55, 3.4], []);
  const trees = useMemo(
    () => [
      // Left side of road (kept completely clear of front parking driveway entrance)
      { pos: [1.62, -1.56, -2.8], scale: 1.05, variant: 0 },
      { pos: [1.58, -1.56, -1.75], scale: 0.78, variant: 1 },
      { pos: [1.58, -1.56, 3.62], scale: 0.96, variant: 1 },
      { pos: [-0.88, -1.56, 2.32], scale: 0.9, variant: 0 },
      // Right side of road (scattered naturally)
      { pos: [3.38, -1.56, -3.15], scale: 0.95, variant: 1 },
      { pos: [3.55, -1.56, -1.95], scale: 1.18, variant: 0 },
      { pos: [3.34, -1.56, -0.65], scale: 0.82, variant: 1 },
      { pos: [3.62, -1.56, 0.55], scale: 1.08, variant: 0 },
      { pos: [3.36, -1.56, 1.85], scale: 0.88, variant: 1 },
      { pos: [3.52, -1.56, 3.05], scale: 1.04, variant: 0 },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const cycle = t % 9.3;
    if (cycle < 5.2) {
      progressRef.current = cycle / 5.2;
    } else if (cycle < 8.4) {
      progressRef.current = 1;
    } else {
      progressRef.current = Math.max(0, 1 - (cycle - 8.4) / 0.9);
    }

    if (season === 'rainy' && cachedRainTex) {
      cachedRainTex.offset.y = (cachedRainTex.offset.y + delta * 0.24) % 1;
    }

    if (buildingRef.current) {
      if (dragRef?.current) {
        if (!dragRef.current.isDragging) {
          // Smooth inertia coasting after releasing the drag
          if (Math.abs(dragRef.current.velocity) > 0.0001) {
            dragRef.current.targetY += dragRef.current.velocity;
            dragRef.current.velocity *= Math.pow(0.92, delta * 60);
          } else {
            dragRef.current.velocity = 0;
          }
          // Gentle idle sway only before the user has manually dragged the model
          if (!dragRef.current.hasInteracted) {
            dragRef.current.targetY = -0.5 + Math.sin(t * 0.2) * 0.14;
          }
        }
        buildingRef.current.rotation.y = THREE.MathUtils.lerp(
          buildingRef.current.rotation.y,
          dragRef.current.targetY,
          Math.min(1, delta * 9.0)
        );
      } else {
        const targetRotY = -0.5 + Math.sin(t * 0.2) * 0.18 + state.pointer.x * 0.2;
        buildingRef.current.rotation.y = THREE.MathUtils.lerp(
          buildingRef.current.rotation.y,
          targetRotY,
          delta * 2.0
        );
      }

      const targetRotX = 0.04 - state.pointer.y * 0.05;
      buildingRef.current.rotation.x = THREE.MathUtils.lerp(
        buildingRef.current.rotation.x,
        targetRotX,
        delta * 2.0
      );
    }
  });

  return (
    <group ref={buildingRef} position={[2.1, -0.22, 0]} scale={0.68}>
      {/* Subtle Ground architectural blueprint grid */}
      <gridHelper
        args={[8.6, 24, '#6E5838', '#1F1C17']}
        position={[0.85, -1.58, 0]}
      />

      {/* Road running from behind the house (-Z) to the front side (+Z) */}
      <ArchBox
        position={[2.42, -1.55, 0]}
        size={[1.18, 0.04, 8.6]}
        viewMode={viewMode}
        solidColor={season === 'winter' ? '#6D7680' : season === 'rainy' ? '#111519' : '#161513'}
        edgeColor={season === 'winter' ? '#DCE8F5' : season === 'rainy' ? '#8EB3D4' : '#B9784D'}
        roughness={season === 'rainy' ? 0.14 : 0.72}
        metalness={season === 'rainy' ? 0.45 : 0.12}
        fillOpacity={0.55}
        edgeOpacity={0.6}
      />
      {/* Realistic Rainy water puddles/ripples & Winter snow drifts/tire tracks */}
      <RoadWeatherOverlay viewMode={viewMode} season={season} />
      {/* Left Curb split cleanly around parking apron opening (z = 1.75 to 3.0) */}
      <ArchBox
        position={[1.79, -1.52, -1.275]}
        size={[0.04, 0.07, 6.05]}
        viewMode={viewMode}
        solidColor="#2B2722"
        edgeColor="#D6A45F"
        edgeOpacity={0.75}
      />
      <ArchBox
        position={[1.79, -1.52, 3.65]}
        size={[0.04, 0.07, 1.3]}
        viewMode={viewMode}
        solidColor="#2B2722"
        edgeColor="#D6A45F"
        edgeOpacity={0.75}
      />
      <ArchBox
        position={[3.05, -1.52, 0]}
        size={[0.04, 0.07, 8.6]}
        viewMode={viewMode}
        solidColor="#2B2722"
        edgeColor="#D6A45F"
        edgeOpacity={0.75}
      />

      {/* Side Entry Walkway / Stepping-Stone Path between road and house */}
      <ArchBox
        position={[1.62, -1.55, 0.55]}
        size={[0.38, 0.04, 2.5]}
        viewMode={viewMode}
        solidColor="#221F1B"
        edgeColor="#D6A45F"
        fillOpacity={0.45}
        edgeOpacity={0.65}
      />
      {[1.52, 1.08, 0.64, 0.2, -0.24].map((z, idx) => (
        <ArchBox
          key={`paver-side-${idx}`}
          position={[1.62, -1.522, z]}
          size={[0.28, 0.018, 0.3]}
          viewMode={viewMode}
          solidColor="#2E2923"
          edgeColor="#F4F0E8"
          edgeOpacity={0.75}
        />
      ))}
      {/* Front Stepping-Stone Landing connecting parking bay to front entry steps */}
      <ArchBox
        position={[-0.25, -1.54, 1.62]}
        size={[1.28, 0.04, 0.38]}
        viewMode={viewMode}
        solidColor="#24211D"
        edgeColor="#D6A45F"
      />
      {/* Warm Walkway Edge Lights along side entry path */}
      {[-0.2, 0.64].map((z, idx) => (
        <group key={`path-light-${idx}`} position={[1.49, -1.53, z]}>
          <mesh position={[0, 0.1, 0]}>
            <boxGeometry args={[0.04, 0.2, 0.04]} />
            <meshStandardMaterial color="#1C1A16" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.19, 0]}>
            <boxGeometry args={[0.046, 0.03, 0.046]} />
            <meshStandardMaterial color="#F4F0E8" emissive="#D6A45F" emissiveIntensity={1.6} />
          </mesh>
        </group>
      ))}
      {/* Side Entry Door Steps leading from walkway up onto Ground Floor podium */}
      <ArchBox
        position={[1.44, -1.49, 0.05]}
        size={[0.22, 0.08, 0.72]}
        viewMode={viewMode}
        solidColor="#2B2722"
        edgeColor="#D6A45F"
      />
      <ArchBox
        position={[1.32, -1.41, 0.05]}
        size={[0.22, 0.08, 0.72]}
        viewMode={viewMode}
        solidColor="#2B2722"
        edgeColor="#B9784D"
      />

      {/* Dedicated Front Parking Area connected directly to the road */}
      <ArchBox
        position={[0.62, -1.55, 2.38]}
        size={[2.42, 0.04, 1.24]}
        viewMode={viewMode}
        solidColor="#1A1916"
        edgeColor="#D6A45F"
        fillOpacity={0.55}
        edgeOpacity={0.7}
      />
      {/* Parking Bay Painted Lines */}
      <mesh position={[0.55, -1.525, 1.94]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.52, 0.035]} />
        <meshBasicMaterial color="#D6A45F" transparent opacity={0.85} />
      </mesh>
      <mesh position={[0.55, -1.525, 2.82]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.52, 0.035]} />
        <meshBasicMaterial color="#D6A45F" transparent opacity={0.85} />
      </mesh>
      <mesh position={[-0.2, -1.525, 2.38]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.035, 0.91]} />
        <meshBasicMaterial color="#D6A45F" transparent opacity={0.85} />
      </mesh>
      {/* Parking Wheel Stop Bumper */}
      <ArchBox
        position={[0.02, -1.505, 2.38]}
        size={[0.08, 0.05, 0.62]}
        viewMode={viewMode}
        solidColor="#B9784D"
        edgeColor="#F4F0E8"
      />
      {/* Warm Garden Bollard Lights framing parking bay */}
      <group position={[-0.45, -1.53, 2.88]}>
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[0.06, 0.28, 0.06]} />
          <meshStandardMaterial color="#1C1A16" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.26, 0]}>
          <boxGeometry args={[0.065, 0.04, 0.065]} />
          <meshStandardMaterial color="#F4F0E8" emissive="#D6A45F" emissiveIntensity={1.6} />
        </mesh>
      </group>
      <group position={[1.45, -1.53, 2.88]}>
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[0.06, 0.28, 0.06]} />
          <meshStandardMaterial color="#1C1A16" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.26, 0]}>
          <boxGeometry args={[0.065, 0.04, 0.065]} />
          <meshStandardMaterial color="#F4F0E8" emissive="#D6A45F" emissiveIntensity={1.6} />
        </mesh>
      </group>
      {/* Centerline Dashed Markings */}
      {roadDashes.map((z, idx) => (
        <mesh key={`dash-${idx}`} position={[2.42, -1.518, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.055, 0.42]} />
          <meshBasicMaterial color="#D6A45F" transparent opacity={0.75} />
        </mesh>
      ))}

      {/* Randomly placed wireframe trees along both sides of the road */}
      {trees.map((tree, idx) => (
        <ArchTree
          key={`tree-${idx}`}
          position={tree.pos}
          scale={tree.scale}
          variant={tree.variant}
          viewMode={viewMode}
          season={season}
        />
      ))}

      {/* Car driving down the middle of the road from behind the house to the front */}
      <ArchVehicle viewMode={viewMode} season={season} />

      {/* STAGE 0: Foundation Podium & Entry Steps */}
      <FloorStage progress={progressRef} start={0.0} end={0.18} baseY={-1.56}>
        <ArchBox
          position={[0, -1.46, 0]}
          size={[2.9, 0.22, 2.3]}
          viewMode={viewMode}
          solidColor="#1B1917"
          edgeColor="#D6A45F"
        />
        <ArchBox
          position={[0, -1.3, 0.08]}
          size={[2.55, 0.1, 1.95]}
          viewMode={viewMode}
          solidColor="#24211D"
          edgeColor="#B9784D"
        />
        <ArchBox
          position={[-0.25, -1.5, 1.28]}
          size={[1.25, 0.12, 0.34]}
          viewMode={viewMode}
          solidColor="#24211D"
          edgeColor="#D6A45F"
        />
        <ArchBox
          position={[-0.25, -1.39, 1.12]}
          size={[1.15, 0.1, 0.24]}
          viewMode={viewMode}
          solidColor="#2B2722"
          edgeColor="#B9784D"
        />
      </FloorStage>

      {/* STAGE 1: Ground Floor Core, Lobby + Interior Assets */}
      <FloorStage progress={progressRef} start={0.14} end={0.34} baseY={-1.25}>
        {/* Central elevator/stair core */}
        <ArchBox
          position={[-0.45, -0.82, -0.2]}
          size={[0.76, 0.86, 0.68]}
          viewMode={viewMode}
          solidColor="#2A2621"
          edgeColor="#D6A45F"
          fillOpacity={0.5}
        />
        {/* Interior staircase rising to Floor 2 */}
        {stairSteps.map((i) => (
          <ArchBox
            key={`stair-${i}`}
            position={[-0.95, -1.16 + i * 0.15, 0.36 - i * 0.16]}
            size={[0.28, 0.05, 0.14]}
            viewMode={viewMode}
            solidColor="#B9784D"
            edgeColor="#F4F0E8"
            edgeOpacity={0.75}
          />
        ))}
        {/* Interior Lobby Reception Desk */}
        <ArchBox
          position={[0.18, -1.06, -0.22]}
          size={[0.62, 0.28, 0.22]}
          viewMode={viewMode}
          solidColor="#B9784D"
          edgeColor="#F4F0E8"
          fillOpacity={0.45}
        />
        {/* Interior Lounge Sofa & Coffee Table */}
        <ArchBox
          position={[0.62, -1.12, -0.46]}
          size={[0.52, 0.16, 0.22]}
          viewMode={viewMode}
          solidColor="#2B2722"
          edgeColor="#D6A45F"
        />
        <ArchBox
          position={[0.62, -1.18, -0.18]}
          size={[0.32, 0.08, 0.18]}
          viewMode={viewMode}
          solidColor="#D6A45F"
          edgeColor="#F4F0E8"
        />
        {/* Lobby glazed front & side glass windows (see-through to interior desk/sofa/stairs) */}
        <GlassPane position={[0.12, -0.82, 0.67]} size={[1.82, 0.72, 0.025]} viewMode={viewMode} season={season} />
        <GlassPane position={[0.12, -0.82, -0.67]} size={[1.82, 0.72, 0.025]} viewMode={viewMode} season={season} />
        <GlassPane position={[1.04, -0.82, 0]} size={[0.025, 0.72, 1.32]} viewMode={viewMode} season={season} />
        {/* Warm interior lobby ceiling light strip */}
        {viewMode === 'lit' && (
          <mesh position={[0.22, -0.46, 0]}>
            <boxGeometry args={[1.4, 0.025, 0.14]} />
            <meshStandardMaterial color="#F4F0E8" emissive="#D6A45F" emissiveIntensity={1.6} />
          </mesh>
        )}
        {columnCoords.map(([x, z], idx) => (
          <ArchBox
            key={`col-1-${idx}`}
            position={[x, -0.82, z]}
            size={[0.09, 0.82, 0.09]}
            viewMode={viewMode}
            solidColor="#B9784D"
            edgeColor="#D6A45F"
            metalness={0.55}
          />
        ))}
        {/* Entry canopy overhang */}
        <ArchBox
          position={[0.42, -0.45, 0.92]}
          size={[1.6, 0.08, 0.62]}
          viewMode={viewMode}
          solidColor="#1C1A16"
          edgeColor="#D6A45F"
        />
        {/* Warm recessed under-canopy downlights */}
        {viewMode === 'lit' &&
          [-0.08, 0.42, 0.92].map((x, idx) => (
            <mesh key={`canopy-dl-${idx}`} position={[x, -0.495, 0.98]}>
              <boxGeometry args={[0.09, 0.014, 0.09]} />
              <meshStandardMaterial color="#FFF3D6" emissive="#D6A45F" emissiveIntensity={2.0} />
            </mesh>
          ))}
        {/* Sleek vertical bronze privacy slats beside ground-floor staircase */}
        {[-1.08, -0.98, -0.88].map((x, idx) => (
          <ArchBox
            key={`gf-slat-${idx}`}
            position={[x, -0.82, 0.72]}
            size={[0.03, 0.78, 0.06]}
            viewMode={viewMode}
            solidColor="#B9784D"
            edgeColor="#D6A45F"
            metalness={0.62}
            roughness={0.32}
          />
        ))}
      </FloorStage>

      {/* STAGE 2: Second Floor + Living/Studio Interior Assets */}
      <FloorStage progress={progressRef} start={0.3} end={0.52} baseY={-0.4}>
        <ArchBox
          position={[0.05, -0.34, 0.02]}
          size={[2.55, 0.12, 1.92]}
          viewMode={viewMode}
          solidColor="#221F1B"
          edgeColor="#D6A45F"
        />
        {/* Interior L-Shaped Sofa */}
        <ArchBox
          position={[-0.58, -0.16, 0.12]}
          size={[0.64, 0.18, 0.24]}
          viewMode={viewMode}
          solidColor="#2D2823"
          edgeColor="#F4F0E8"
          edgeOpacity={0.85}
        />
        <ArchBox
          position={[-0.78, -0.16, -0.16]}
          size={[0.24, 0.18, 0.42]}
          viewMode={viewMode}
          solidColor="#2D2823"
          edgeColor="#F4F0E8"
          edgeOpacity={0.85}
        />
        {/* Interior Dining / Studio Conference Table */}
        <ArchBox
          position={[0.38, -0.12, -0.14]}
          size={[0.88, 0.06, 0.44]}
          viewMode={viewMode}
          solidColor="#B9784D"
          edgeColor="#D6A45F"
          edgeOpacity={0.9}
        />
        <ArchBox
          position={[0.04, -0.2, -0.14]}
          size={[0.06, 0.16, 0.36]}
          viewMode={viewMode}
          solidColor="#1C1A16"
          edgeColor="#B9784D"
        />
        <ArchBox
          position={[0.72, -0.2, -0.14]}
          size={[0.06, 0.16, 0.36]}
          viewMode={viewMode}
          solidColor="#1C1A16"
          edgeColor="#B9784D"
        />
        {/* Minimalist Pendant Light Bar */}
        <ArchBox
          position={[0.38, 0.22, -0.14]}
          size={[0.62, 0.03, 0.06]}
          viewMode={viewMode}
          solidColor="#F4F0E8"
          edgeColor="#F4F0E8"
          emissive="#D6A45F"
          emissiveIntensity={0.6}
        />
        {/* Floor 2 Back Structural Wall + Front/Right Glass Curtain Windows */}
        <ArchBox
          position={[-0.08, 0.06, -0.78]}
          size={[2.08, 0.68, 0.12]}
          viewMode={viewMode}
          solidColor="#1C1A16"
          edgeColor="#B9784D"
          fillOpacity={0.3}
          edgeOpacity={0.75}
        />
        <GlassPane position={[0, 0.06, 0.77]} size={[2.16, 0.62, 0.025]} viewMode={viewMode} season={season} />
        <GlassPane position={[1.09, 0.06, 0]} size={[0.025, 0.62, 1.52]} viewMode={viewMode} season={season} />
        {/* Floor 2 Front & Side Attached Wrap-Around Balcony (seamless corner-to-corner) */}
        <ArchBox
          position={[0.517, -0.34, 1.08]}
          size={[2.285, 0.09, 0.44]}
          viewMode={viewMode}
          solidColor="#221F1B"
          edgeColor="#D6A45F"
        />
        <GlassRailing position={[0.517, -0.18, 1.28]} size={[2.285, 0.22, 0.025]} viewMode={viewMode} season={season} />
        <GlassRailing position={[-0.613, -0.18, 1.03]} size={[0.025, 0.22, 0.52]} viewMode={viewMode} season={season} />
        {/* Right Side Attached Balcony Extension */}
        <ArchBox
          position={[1.45, -0.34, 0.25]}
          size={[0.42, 0.09, 2.08]}
          viewMode={viewMode}
          solidColor="#221F1B"
          edgeColor="#D6A45F"
        />
        <GlassRailing position={[1.647, -0.18, 0.255]} size={[0.025, 0.22, 2.07]} viewMode={viewMode} season={season} />
        <GlassRailing position={[1.38, -0.18, -0.77]} size={[0.56, 0.22, 0.025]} viewMode={viewMode} season={season} />
        {/* Under-slab warm architectural LED accent strip */}
        {viewMode === 'lit' && (
          <mesh position={[0.35, -0.39, 1.22]}>
            <boxGeometry args={[1.82, 0.02, 0.04]} />
            <meshStandardMaterial color="#F4F0E8" emissive="#D6A45F" emissiveIntensity={1.8} />
          </mesh>
        )}
        {/* Vertical facade louvers pushed cleanly forward of Floor 2 wall */}
        {louverX.map((x, idx) => (
          <ArchBox
            key={`louver-${idx}`}
            position={[x, 0.06, 0.84]}
            size={[0.04, 0.64, 0.08]}
            viewMode={viewMode}
            solidColor="#B9784D"
            edgeColor="#D6A45F"
            metalness={0.65}
            roughness={0.32}
          />
        ))}
      </FloorStage>

      {/* STAGE 3: Third Floor + Bedroom / Workspace Interior Assets */}
      <FloorStage progress={progressRef} start={0.48} end={0.7} baseY={0.4}>
        <ArchBox
          position={[-0.14, 0.45, 0]}
          size={[2.68, 0.12, 1.86]}
          viewMode={viewMode}
          solidColor="#221F1B"
          edgeColor="#D6A45F"
        />
        {/* Interior Minimalist Bed / Platform */}
        <ArchBox
          position={[-0.56, 0.6, -0.18]}
          size={[0.72, 0.16, 0.82]}
          viewMode={viewMode}
          solidColor="#2A2621"
          edgeColor="#F4F0E8"
          edgeOpacity={0.85}
        />
        {/* Interior Bookshelf Wall Unit */}
        <ArchBox
          position={[0.48, 0.84, -0.58]}
          size={[0.78, 0.64, 0.14]}
          viewMode={viewMode}
          solidColor="#B9784D"
          edgeColor="#D6A45F"
          edgeOpacity={0.85}
        />
        {/* Studio Desk */}
        <ArchBox
          position={[0.48, 0.66, 0.08]}
          size={[0.64, 0.05, 0.3]}
          viewMode={viewMode}
          solidColor="#24211D"
          edgeColor="#F4F0E8"
          edgeOpacity={0.85}
        />
        {/* Floor 3 Back Structural Wall + Corner Glass Windows */}
        <ArchBox
          position={[-0.16, 0.86, -0.74]}
          size={[2.06, 0.7, 0.12]}
          viewMode={viewMode}
          solidColor="#1A1814"
          edgeColor="#D6A45F"
          fillOpacity={0.28}
          edgeOpacity={0.7}
        />
        <GlassPane position={[-0.16, 0.86, 0.74]} size={[2.0, 0.64, 0.025]} viewMode={viewMode} season={season} />
        <GlassPane position={[0.86, 0.86, 0]} size={[0.025, 0.64, 1.46]} viewMode={viewMode} season={season} />
        {/* Floor 3 Seamless L-Shaped Wrap-Around Balcony (Zero corner or railing gaps) */}
        <ArchBox
          position={[0.105, 0.45, 1.08]}
          size={[2.665, 0.09, 0.48]}
          viewMode={viewMode}
          solidColor="#221F1B"
          edgeColor="#D6A45F"
        />
        {/* Continuous Front Glass Railing from left corner (-1.22) to right corner (+1.43) */}
        <GlassRailing position={[0.105, 0.62, 1.31]} size={[2.665, 0.22, 0.025]} viewMode={viewMode} season={season} />
        {/* Left Return Railing connecting into Floor 3 wall */}
        <GlassRailing position={[-1.215, 0.62, 1.025]} size={[0.025, 0.22, 0.59]} viewMode={viewMode} season={season} />
        {/* Connected Right Balcony Slab extending back cleanly from front slab */}
        <ArchBox
          position={[1.18, 0.45, 0.19]}
          size={[0.52, 0.09, 1.3]}
          viewMode={viewMode}
          solidColor="#221F1B"
          edgeColor="#D6A45F"
        />
        {/* Continuous Right Glass Railing from front corner (+1.31) back to (-0.46) */}
        <GlassRailing position={[1.425, 0.62, 0.425]} size={[0.025, 0.22, 1.795]} viewMode={viewMode} season={season} />
        {/* Back Return Railing closing right balcony into Floor 3 wall */}
        <GlassRailing position={[1.14, 0.62, -0.46]} size={[0.59, 0.22, 0.025]} viewMode={viewMode} season={season} />
        {viewMode === 'lit' && (
          <mesh position={[0.105, 0.4, 1.24]}>
            <boxGeometry args={[2.52, 0.02, 0.04]} />
            <meshStandardMaterial color="#F4F0E8" emissive="#D6A45F" emissiveIntensity={1.6} />
          </mesh>
        )}
        {/* Curtain wall mullions pushed cleanly forward of Floor 3 wall */}
        {upperMullionX.map((x, idx) => (
          <ArchBox
            key={`mullion-3-${idx}`}
            position={[x - 0.16, 0.86, 0.79]}
            size={[0.04, 0.66, 0.04]}
            viewMode={viewMode}
            solidColor="#D6A45F"
            edgeColor="#F4F0E8"
            metalness={0.78}
            roughness={0.25}
          />
        ))}
      </FloorStage>

      {/* STAGE 4: Open Rooftop Terrace with Pergola, Lounge, Planters & Stair Access */}
      <FloorStage progress={progressRef} start={0.76} end={1.0} baseY={1.21}>
        {/* Main Terrace Structural Slab */}
        <ArchBox
          position={[0.04, 1.26, -0.04]}
          size={[2.56, 0.12, 1.82]}
          viewMode={viewMode}
          solidColor="#221F1B"
          edgeColor="#D6A45F"
        />
        {/* Warm Timber Deck Zone Inset */}
        <ArchBox
          position={[0.32, 1.326, 0.02]}
          size={[1.68, 0.024, 1.48]}
          viewMode={viewMode}
          solidColor={season === 'winter' ? '#6D7278' : season === 'rainy' ? '#402E21' : '#6E4B32'}
          edgeColor="#B9784D"
          roughness={season === 'rainy' ? 0.18 : 0.78}
          metalness={season === 'rainy' ? 0.25 : 0.08}
        />
        {/* Winter Snow Blanket resting directly on Terrace Slab & Deck */}
        {viewMode === 'lit' && season === 'winter' && (
          <mesh position={[0.04, 1.341, -0.04]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.46, 1.72]} />
            <meshStandardMaterial color="#E6EEF6" roughness={0.93} transparent opacity={0.82} />
          </mesh>
        )}

        {/* Flush Wrap-Around Glass Terrace Balustrade (All 4 sides, zero corner gaps) */}
        <GlassRailing position={[0.04, 1.43, 0.858]} size={[2.56, 0.22, 0.025]} viewMode={viewMode} season={season} />
        <GlassRailing position={[0.04, 1.43, -0.938]} size={[2.56, 0.22, 0.025]} viewMode={viewMode} season={season} />
        <GlassRailing position={[1.308, 1.43, -0.04]} size={[0.025, 0.22, 1.82]} viewMode={viewMode} season={season} />
        <GlassRailing position={[-1.228, 1.43, -0.04]} size={[0.025, 0.22, 1.82]} viewMode={viewMode} season={season} />

        {/* Low-Profile Rooftop Stair Access Bulkhead (back-left) */}
        <ArchBox
          position={[-0.82, 1.61, -0.52]}
          size={[0.76, 0.58, 0.68]}
          viewMode={viewMode}
          solidColor="#1F1C18"
          edgeColor="#D6A45F"
        />
        <GlassPane position={[-0.82, 1.56, -0.165]} size={[0.42, 0.46, 0.025]} viewMode={viewMode} season={season} />
        <ArchBox
          position={[-0.82, 1.92, -0.52]}
          size={[0.84, 0.05, 0.76]}
          viewMode={viewMode}
          solidColor="#2A2621"
          edgeColor="#D6A45F"
        />
        {viewMode === 'lit' && season === 'winter' && (
          <mesh position={[-0.82, 1.951, -0.52]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.8, 0.72]} />
            <meshStandardMaterial color="#EDF3F9" roughness={0.95} />
          </mesh>
        )}

        {/* Open Architectural Pergola Canopy over Lounge Area */}
        {[
          [0.02, -0.56],
          [1.12, -0.56],
          [0.02, 0.56],
          [1.12, 0.56],
        ].map(([x, z], idx) => (
          <ArchBox
            key={`pergola-col-${idx}`}
            position={[x, 1.62, z]}
            size={[0.055, 0.6, 0.055]}
            viewMode={viewMode}
            solidColor="#B9784D"
            edgeColor="#D6A45F"
            metalness={0.62}
            roughness={0.32}
          />
        ))}
        {/* Pergola Side Perimeter Beams */}
        <ArchBox
          position={[0.02, 1.93, 0]}
          size={[0.06, 0.06, 1.22]}
          viewMode={viewMode}
          solidColor="#1F1C18"
          edgeColor="#D6A45F"
        />
        <ArchBox
          position={[1.12, 1.93, 0]}
          size={[0.06, 0.06, 1.22]}
          viewMode={viewMode}
          solidColor="#1F1C18"
          edgeColor="#D6A45F"
        />
        {/* Open Pergola Overhead Louver Slats */}
        {[-0.54, -0.38, -0.22, -0.06, 0.1, 0.26, 0.42, 0.56].map((z, idx) => (
          <group key={`pergola-slat-${idx}`}>
            <ArchBox
              position={[0.57, 1.94, z]}
              size={[1.22, 0.035, 0.055]}
              viewMode={viewMode}
              solidColor="#B9784D"
              edgeColor="#D6A45F"
              metalness={0.38}
            />
            {viewMode === 'lit' && season === 'winter' && (
              <mesh position={[0.57, 1.964, z]}>
                <boxGeometry args={[1.2, 0.014, 0.05]} />
                <meshStandardMaterial color="#EDF3F9" roughness={0.95} />
              </mesh>
            )}
          </group>
        ))}
        {/* Warm LED Accent Strip along Pergola Front Beam */}
        {viewMode === 'lit' && (
          <mesh position={[0.57, 1.9, 0.56]}>
            <boxGeometry args={[1.04, 0.018, 0.024]} />
            <meshStandardMaterial color="#FFF3D6" emissive="#D6A45F" emissiveIntensity={1.8} />
          </mesh>
        )}

        {/* Outdoor Terrace Lounge Seating (L-Sofa + Coffee Table) */}
        <ArchBox
          position={[0.56, 1.4, -0.34]}
          size={[0.76, 0.14, 0.24]}
          viewMode={viewMode}
          solidColor="#2F2A24"
          edgeColor="#F4F0E8"
        />
        <ArchBox
          position={[0.56, 1.49, -0.44]}
          size={[0.76, 0.12, 0.06]}
          viewMode={viewMode}
          solidColor="#3C352D"
          edgeColor="#D6A45F"
        />
        <ArchBox
          position={[0.88, 1.4, -0.04]}
          size={[0.24, 0.14, 0.44]}
          viewMode={viewMode}
          solidColor="#2F2A24"
          edgeColor="#F4F0E8"
        />
        <ArchBox
          position={[0.48, 1.38, 0.08]}
          size={[0.38, 0.07, 0.26]}
          viewMode={viewMode}
          solidColor="#B9784D"
          edgeColor="#D6A45F"
        />

        {/* Terrace Concrete Planter Troughs with Seasonal Greenery */}
        <ArchBox
          position={[-0.96, 1.41, 0.44]}
          size={[0.32, 0.18, 0.58]}
          viewMode={viewMode}
          solidColor="#2A2621"
          edgeColor="#D6A45F"
        />
        <ArchBox
          position={[-0.96, 1.54, 0.44]}
          size={[0.24, 0.11, 0.48]}
          viewMode={viewMode}
          solidColor={season === 'winter' ? '#E2ECF5' : season === 'rainy' ? '#1F3A2C' : '#3E5730'}
          edgeColor={season === 'winter' ? '#DCE8F5' : '#D6A45F'}
          roughness={season === 'rainy' ? 0.38 : 0.85}
        />
        <ArchBox
          position={[0.56, 1.41, 0.68]}
          size={[0.68, 0.18, 0.2]}
          viewMode={viewMode}
          solidColor="#2A2621"
          edgeColor="#D6A45F"
        />
        <ArchBox
          position={[0.56, 1.54, 0.68]}
          size={[0.6, 0.11, 0.14]}
          viewMode={viewMode}
          solidColor={season === 'winter' ? '#E2ECF5' : season === 'rainy' ? '#1F3A2C' : '#3E5730'}
          edgeColor={season === 'winter' ? '#DCE8F5' : '#D6A45F'}
          roughness={season === 'rainy' ? 0.38 : 0.85}
        />
      </FloorStage>
    </group>
  );
}
