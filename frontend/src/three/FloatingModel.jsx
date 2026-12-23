import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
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

function Wheel({ position, viewMode }) {
  const cylGeo = useMemo(() => new THREE.CylinderGeometry(0.11, 0.11, 0.08, 16), []);
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(cylGeo, 20), [cylGeo]);

  const isWireframe = viewMode === 'wireframe';
  const isClay = viewMode === 'clay';

  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]}>
      {isWireframe ? (
        <>
          <mesh geometry={cylGeo}>
            <meshBasicMaterial color="#0B0B0A" transparent opacity={0.65} depthWrite={false} />
          </mesh>
          <lineSegments geometry={edgeGeo}>
            <lineBasicMaterial color="#D6A45F" transparent opacity={0.95} />
          </lineSegments>
        </>
      ) : isClay ? (
        <mesh geometry={cylGeo} castShadow>
          <meshStandardMaterial color="#A8A095" roughness={0.88} />
        </mesh>
      ) : (
        <mesh geometry={cylGeo} castShadow>
          <meshStandardMaterial color="#161513" roughness={0.5} metalness={0.4} />
        </mesh>
      )}
    </group>
  );
}

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function ArchVehicle({ viewMode }) {
  const carRef = useRef(null);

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
      {/* Main Lower Chassis */}
      <ArchBox
        position={[0, 0.17, 0]}
        size={[0.48, 0.18, 1.06]}
        viewMode={viewMode}
        solidColor="#1F1D1A"
        edgeColor="#F4F0E8"
        fillOpacity={0.5}
      />
      {/* Upper Sleek Tinted Cabin */}
      <ArchBox
        position={[0, 0.31, -0.05]}
        size={[0.38, 0.12, 0.52]}
        viewMode={viewMode}
        solidColor="#2B363D"
        edgeColor="#D6A45F"
        metalness={0.55}
        roughness={0.14}
        fillOpacity={0.22}
      />
      {/* Sloped Front Hood */}
      <ArchBox
        position={[0, 0.24, 0.34]}
        rotation={[0.14, 0, 0]}
        size={[0.44, 0.04, 0.26]}
        viewMode={viewMode}
        solidColor="#B9784D"
        edgeColor="#D6A45F"
      />
      {/* Front Headlights (+Z) */}
      <mesh position={[0.14, 0.18, 0.54]}>
        <boxGeometry args={[0.1, 0.035, 0.03]} />
        <meshBasicMaterial color="#F4F0E8" />
      </mesh>
      <mesh position={[-0.14, 0.18, 0.54]}>
        <boxGeometry args={[0.1, 0.035, 0.03]} />
        <meshBasicMaterial color="#F4F0E8" />
      </mesh>
      {/* Rear Taillight Bar (-Z) */}
      <mesh position={[0, 0.18, -0.54]}>
        <boxGeometry args={[0.38, 0.032, 0.03]} />
        <meshBasicMaterial color="#B9784D" />
      </mesh>
      {/* 4 Wheels */}
      <group rotation={[0, Math.PI / 2, 0]}>
        <Wheel position={[-0.31, 0.09, 0.23]} viewMode={viewMode} />
        <Wheel position={[-0.31, 0.09, -0.23]} viewMode={viewMode} />
        <Wheel position={[0.31, 0.09, 0.23]} viewMode={viewMode} />
        <Wheel position={[0.31, 0.09, -0.23]} viewMode={viewMode} />
      </group>
    </group>
  );
}

function ArchTree({ position, scale = 1, viewMode, variant = 0 }) {
  const trunkGeo = useMemo(() => new THREE.CylinderGeometry(0.035, 0.05, 0.42, 6), []);
  const trunkEdge = useMemo(() => new THREE.EdgesGeometry(trunkGeo, 18), [trunkGeo]);

  const crownGeo = useMemo(
    () =>
      variant % 2 === 0
        ? new THREE.ConeGeometry(0.28, 0.72, 6)
        : new THREE.IcosahedronGeometry(0.28, 0),
    [variant]
  );
  const crownEdge = useMemo(() => new THREE.EdgesGeometry(crownGeo, 12), [crownGeo]);

  const isWireframe = viewMode === 'wireframe';
  const isClay = viewMode === 'clay';

  return (
    <group position={position} scale={scale}>
      {/* Trunk */}
      <group position={[0, 0.21, 0]}>
        {isWireframe ? (
          <lineSegments geometry={trunkEdge}>
            <lineBasicMaterial color="#B9784D" transparent opacity={0.85} />
          </lineSegments>
        ) : (
          <mesh geometry={trunkGeo} castShadow>
            <meshStandardMaterial color={isClay ? '#B8ADA0' : '#4A3628'} roughness={0.9} />
          </mesh>
        )}
      </group>

      {/* Crown */}
      <group position={[0, variant % 2 === 0 ? 0.68 : 0.58, 0]}>
        {isWireframe ? (
          <>
            <mesh geometry={crownGeo}>
              <meshBasicMaterial color="#0B0B0A" transparent opacity={0.35} depthWrite={false} />
            </mesh>
            <lineSegments geometry={crownEdge}>
              <lineBasicMaterial
                color={variant % 2 === 0 ? '#D6A45F' : '#B9784D'}
                transparent
                opacity={0.88}
              />
            </lineSegments>
          </>
        ) : (
          <mesh geometry={crownGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color={isClay ? '#C8BFAF' : '#2C3325'}
              roughness={0.82}
              metalness={0.05}
            />
          </mesh>
        )}
      </group>
    </group>
  );
}

function GlassPane({ position = [0, 0, 0], size = [1, 0.5, 0.03], viewMode, frameColor = '#D6A45F' }) {
  const [sx, sy, sz] = size;
  const paneGeo = useMemo(() => new THREE.BoxGeometry(sx, sy, sz), [sx, sy, sz]);
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(paneGeo), [paneGeo]);
  const isWireframe = viewMode === 'wireframe';
  const isClay = viewMode === 'clay';

  const frameThick = 0.025;
  const isAlongX = sx >= sz;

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
              color="#2A3A44"
              transparent
              opacity={0.42}
              roughness={0.08}
              metalness={0.35}
              clearcoat={1}
              clearcoatRoughness={0.06}
              depthWrite={false}
            />
          </mesh>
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

function GlassRailing({ position = [0, 0, 0], size = [1, 0.22, 0.03], viewMode }) {
  const [sx, sy, sz] = size;
  const paneGeo = useMemo(() => new THREE.BoxGeometry(sx, sy, sz), [sx, sy, sz]);
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(paneGeo), [paneGeo]);
  const isWireframe = viewMode === 'wireframe';
  const isClay = viewMode === 'clay';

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
              color="#3C4E59"
              transparent
              opacity={0.36}
              roughness={0.08}
              metalness={0.25}
              clearcoat={1}
              depthWrite={false}
            />
          </mesh>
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

export default function FloatingModel({ viewMode = 'wireframe' }) {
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

    if (buildingRef.current) {
      const targetRotY = -0.5 + Math.sin(t * 0.2) * 0.18 + state.pointer.x * 0.2;
      const targetRotX = 0.04 - state.pointer.y * 0.07;
      buildingRef.current.rotation.y = THREE.MathUtils.lerp(
        buildingRef.current.rotation.y,
        targetRotY,
        delta * 2.0
      );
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
        solidColor="#161513"
        edgeColor="#B9784D"
        fillOpacity={0.55}
        edgeOpacity={0.6}
      />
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
        />
      ))}

      {/* Car driving down the middle of the road from behind the house to the front */}
      <ArchVehicle viewMode={viewMode} />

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
        <GlassPane position={[0.12, -0.82, 0.67]} size={[1.82, 0.72, 0.025]} viewMode={viewMode} />
        <GlassPane position={[0.12, -0.82, -0.67]} size={[1.82, 0.72, 0.025]} viewMode={viewMode} />
        <GlassPane position={[1.04, -0.82, 0]} size={[0.025, 0.72, 1.32]} viewMode={viewMode} />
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
        <GlassPane position={[0, 0.06, 0.77]} size={[2.16, 0.62, 0.025]} viewMode={viewMode} />
        <GlassPane position={[1.09, 0.06, 0]} size={[0.025, 0.62, 1.52]} viewMode={viewMode} />
        {/* Floor 2 Front & Side Attached Wrap-Around Balcony (seamless corner-to-corner) */}
        <ArchBox
          position={[0.517, -0.34, 1.08]}
          size={[2.285, 0.09, 0.44]}
          viewMode={viewMode}
          solidColor="#221F1B"
          edgeColor="#D6A45F"
        />
        <GlassRailing position={[0.517, -0.18, 1.28]} size={[2.285, 0.22, 0.025]} viewMode={viewMode} />
        <GlassRailing position={[-0.613, -0.18, 1.03]} size={[0.025, 0.22, 0.52]} viewMode={viewMode} />
        {/* Right Side Attached Balcony Extension */}
        <ArchBox
          position={[1.45, -0.34, 0.25]}
          size={[0.42, 0.09, 2.08]}
          viewMode={viewMode}
          solidColor="#221F1B"
          edgeColor="#D6A45F"
        />
        <GlassRailing position={[1.647, -0.18, 0.255]} size={[0.025, 0.22, 2.07]} viewMode={viewMode} />
        <GlassRailing position={[1.38, -0.18, -0.77]} size={[0.56, 0.22, 0.025]} viewMode={viewMode} />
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
        <GlassPane position={[-0.16, 0.86, 0.74]} size={[2.0, 0.64, 0.025]} viewMode={viewMode} />
        <GlassPane position={[0.86, 0.86, 0]} size={[0.025, 0.64, 1.46]} viewMode={viewMode} />
        {/* Floor 3 Seamless L-Shaped Wrap-Around Balcony (Zero corner or railing gaps) */}
        <ArchBox
          position={[0.105, 0.45, 1.08]}
          size={[2.665, 0.09, 0.48]}
          viewMode={viewMode}
          solidColor="#221F1B"
          edgeColor="#D6A45F"
        />
        {/* Continuous Front Glass Railing from left corner (-1.22) to right corner (+1.43) */}
        <GlassRailing position={[0.105, 0.62, 1.31]} size={[2.665, 0.22, 0.025]} viewMode={viewMode} />
        {/* Left Return Railing connecting into Floor 3 wall */}
        <GlassRailing position={[-1.215, 0.62, 1.025]} size={[0.025, 0.22, 0.59]} viewMode={viewMode} />
        {/* Connected Right Balcony Slab extending back cleanly from front slab */}
        <ArchBox
          position={[1.18, 0.45, 0.19]}
          size={[0.52, 0.09, 1.3]}
          viewMode={viewMode}
          solidColor="#221F1B"
          edgeColor="#D6A45F"
        />
        {/* Continuous Right Glass Railing from front corner (+1.31) back to (-0.46) */}
        <GlassRailing position={[1.425, 0.62, 0.425]} size={[0.025, 0.22, 1.795]} viewMode={viewMode} />
        {/* Back Return Railing closing right balcony into Floor 3 wall */}
        <GlassRailing position={[1.14, 0.62, -0.46]} size={[0.59, 0.22, 0.025]} viewMode={viewMode} />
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
        {/* Left cantilevered wing positioned strictly outside Floor 3 wall */}
        <ArchBox
          position={[-1.47, 0.84, 0.08]}
          size={[0.52, 0.64, 1.2]}
          viewMode={viewMode}
          solidColor="#B9784D"
          edgeColor="#D6A45F"
          metalness={0.35}
        />
      </FloorStage>

      {/* STAGE 4: Fourth Floor Sky Penthouse + Terrace Planters & Lounge */}
      <FloorStage progress={progressRef} start={0.66} end={0.85} baseY={1.21}>
        <ArchBox
          position={[0.08, 1.26, -0.04]}
          size={[2.32, 0.12, 1.72]}
          viewMode={viewMode}
          solidColor="#221F1B"
          edgeColor="#D6A45F"
        />
        {/* Penthouse Glass Pavilion (True transparent glazing on all open sides) */}
        <GlassPane position={[-0.18, 1.62, 0.48]} size={[1.4, 0.56, 0.025]} viewMode={viewMode} />
        <GlassPane position={[0.52, 1.62, -0.14]} size={[0.025, 0.56, 1.22]} viewMode={viewMode} />
        <GlassPane position={[-0.88, 1.62, -0.14]} size={[0.025, 0.56, 1.22]} viewMode={viewMode} />
        <ArchBox
          position={[-0.18, 1.62, -0.74]}
          size={[1.42, 0.6, 0.1]}
          viewMode={viewMode}
          solidColor="#221F1B"
          edgeColor="#D6A45F"
        />
        {/* Connected Sky-Deck Glass Balustrade wrapping terrace seamlessly */}
        <GlassRailing position={[0.08, 1.44, 0.8]} size={[2.31, 0.22, 0.025]} viewMode={viewMode} />
        <GlassRailing position={[1.222, 1.44, -0.04]} size={[0.025, 0.22, 1.7]} viewMode={viewMode} />
        {/* Interior Penthouse Lounge Chairs */}
        <ArchBox
          position={[-0.45, 1.42, -0.1]}
          size={[0.26, 0.2, 0.26]}
          viewMode={viewMode}
          solidColor="#B9784D"
          edgeColor="#F4F0E8"
        />
        <ArchBox
          position={[0.05, 1.42, -0.1]}
          size={[0.26, 0.2, 0.26]}
          viewMode={viewMode}
          solidColor="#B9784D"
          edgeColor="#F4F0E8"
        />
        {/* Rooftop Terrace Planter Boxes */}
        <ArchBox
          position={[0.88, 1.42, -0.45]}
          size={[0.42, 0.2, 0.24]}
          viewMode={viewMode}
          solidColor="#2A2621"
          edgeColor="#D6A45F"
        />
        <ArchBox
          position={[0.88, 1.42, 0.35]}
          size={[0.42, 0.2, 0.24]}
          viewMode={viewMode}
          solidColor="#2A2621"
          edgeColor="#D6A45F"
        />
        {[-0.45, -0.2, 0.05, 0.3, 0.55].map((z, idx) => (
          <ArchBox
            key={`pergola-${idx}`}
            position={[0.82, 1.9, z]}
            size={[0.78, 0.05, 0.06]}
            viewMode={viewMode}
            solidColor="#B9784D"
            edgeColor="#D6A45F"
          />
        ))}
        <ArchBox
          position={[1.18, 1.6, 0.62]}
          size={[0.07, 0.58, 0.07]}
          viewMode={viewMode}
          solidColor="#D6A45F"
          edgeColor="#F4F0E8"
        />
      </FloorStage>

      {/* STAGE 5: Roofline, Crown Fins & Architectural Mast */}
      <FloorStage progress={progressRef} start={0.82} end={1.0} baseY={1.92}>
        <ArchBox
          position={[-0.12, 1.97, -0.12]}
          size={[1.72, 0.1, 1.48]}
          viewMode={viewMode}
          solidColor="#1C1A16"
          edgeColor="#D6A45F"
        />
        <ArchBox
          position={[-0.22, 2.16, -0.2]}
          size={[0.92, 0.28, 0.82]}
          viewMode={viewMode}
          solidColor="#B9784D"
          edgeColor="#F4F0E8"
          metalness={0.5}
        />
      </FloorStage>
    </group>
  );
}
