import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const RAIN_COUNT = 340;
const SNOW_COUNT = 360;
const SUMMER_MOTE_COUNT = 80;

function seededRandom(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function createSoftCircleTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 250, 230, 1)');
  grad.addColorStop(0.35, 'rgba(255, 215, 130, 0.65)');
  grad.addColorStop(1, 'rgba(255, 180, 80, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const SUN_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SUN_FRAGMENT = `
  uniform float uTime;
  uniform float uLightMode;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv - 0.5;
    float dist = length(uv) * 2.0;

    // Blazing white-hot solar core + natural exponential atmospheric corona
    float core = exp(-dist * dist * 46.0);
    float innerGlow = exp(-dist * 5.2) * 0.85;
    float outerCorona = exp(-dist * 2.6) * 0.34;

    // Subtle organic solar shimmer
    float angle = atan(uv.y, uv.x);
    float rays = 0.88 + 0.12 * sin(angle * 8.0 + uTime * 0.35) * cos(angle * 5.0 - uTime * 0.2);

    vec3 darkCore = vec3(1.0, 0.98, 0.9);
    vec3 darkWarm = vec3(1.0, 0.72, 0.32);
    vec3 darkAmber = vec3(0.85, 0.45, 0.16);

    vec3 lightCore = vec3(1.0, 0.96, 0.82);
    vec3 lightWarm = vec3(0.95, 0.65, 0.25);
    vec3 lightAmber = vec3(0.85, 0.52, 0.22);

    vec3 coreColor = mix(darkCore, lightCore, uLightMode);
    vec3 warmColor = mix(darkWarm, lightWarm, uLightMode);
    vec3 deepAmber = mix(darkAmber, lightAmber, uLightMode);

    vec3 color = coreColor * core * mix(1.45, 1.0, uLightMode)
               + warmColor * innerGlow * rays
               + deepAmber * outerCorona;

    float alpha = clamp(core + innerGlow * 0.78 + outerCorona * 0.65, 0.0, 1.0);
    alpha *= mix(1.0, 0.72, uLightMode);
    // Smoothly force zero alpha before plane border so no edge is ever visible
    alpha *= smoothstep(1.0, 0.52, dist);

    gl_FragColor = vec4(color, alpha);
  }
`;

function RainSystem() {
  const linesRef = useRef(null);

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(RAIN_COUNT * 2 * 3);
    const spd = new Float32Array(RAIN_COUNT);

    for (let i = 0; i < RAIN_COUNT; i++) {
      const x = (seededRandom(i * 3 + 1) - 0.35) * 9.5;
      const y = seededRandom(i * 3 + 2) * 7.5 - 1.5;
      const z = (seededRandom(i * 3 + 3) - 0.5) * 9.0;
      const len = 0.28 + seededRandom(i * 7 + 5) * 0.22;

      const idx = i * 6;
      pos[idx] = x;
      pos[idx + 1] = y;
      pos[idx + 2] = z;
      pos[idx + 3] = x - 0.04;
      pos[idx + 4] = y - len;
      pos[idx + 5] = z;
      spd[i] = 6.5 + seededRandom(i * 5 + 9) * 3.5;
    }
    return { positions: pos, speeds: spd };
  }, []);

  useFrame((_, delta) => {
    if (!linesRef.current) return;
    const attr = linesRef.current.geometry.attributes.position;
    const arr = attr.array;

    for (let i = 0; i < RAIN_COUNT; i++) {
      const idx = i * 6;
      const drop = speeds[i] * delta;
      arr[idx + 1] -= drop;
      arr[idx + 4] -= drop;
      arr[idx] -= drop * 0.1;
      arr[idx + 3] -= drop * 0.1;

      if (arr[idx + 4] < -1.8) {
        const resetY = 5.4 + seededRandom(i + performance.now() * 0.001) * 1.4;
        const x = (seededRandom(i * 3 + 1) - 0.35) * 9.5;
        const len = 0.32;
        arr[idx] = x;
        arr[idx + 1] = resetY;
        arr[idx + 3] = x - 0.04;
        arr[idx + 4] = resetY - len;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <lineSegments ref={linesRef} position={[1.4, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={RAIN_COUNT * 2}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#A8C4E0" transparent opacity={0.48} />
    </lineSegments>
  );
}

function SnowSystem() {
  const pointsRef = useRef(null);
  const snowflakeTex = useMemo(() => createSoftCircleTexture(), []);

  const { positions, speeds, drifts } = useMemo(() => {
    const pos = new Float32Array(SNOW_COUNT * 3);
    const spd = new Float32Array(SNOW_COUNT);
    const drf = new Float32Array(SNOW_COUNT);

    for (let i = 0; i < SNOW_COUNT; i++) {
      pos[i * 3] = (seededRandom(i * 11 + 1) - 0.35) * 9.8;
      pos[i * 3 + 1] = seededRandom(i * 11 + 2) * 7.2 - 1.5;
      pos[i * 3 + 2] = (seededRandom(i * 11 + 3) - 0.5) * 9.2;
      spd[i] = 0.55 + seededRandom(i * 11 + 4) * 0.65;
      drf[i] = seededRandom(i * 11 + 5) * Math.PI * 2;
    }
    return { positions: pos, speeds: spd, drifts: drf };
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    const attr = pointsRef.current.geometry.attributes.position;
    const arr = attr.array;

    for (let i = 0; i < SNOW_COUNT; i++) {
      const idx = i * 3;
      arr[idx + 1] -= speeds[i] * delta;
      arr[idx] += Math.sin(t * 0.8 + drifts[i]) * 0.18 * delta;

      if (arr[idx + 1] < -1.65) {
        arr[idx + 1] = 5.4;
        arr[idx] = (seededRandom(i * 11 + 1) - 0.35) * 9.8;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} position={[1.4, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={SNOW_COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#EAF2FA"
        map={snowflakeTex}
        size={0.14}
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function SummerMotes({ isLight = false }) {
  const pointsRef = useRef(null);
  const sunMatRef = useRef(null);
  const moteTex = useMemo(() => createSoftCircleTexture(), []);

  const sunUniforms = useMemo(() => ({ uTime: { value: 0 }, uLightMode: { value: 0.0 } }), []);

  const positions = useMemo(() => {
    const pos = new Float32Array(SUMMER_MOTE_COUNT * 3);
    for (let i = 0; i < SUMMER_MOTE_COUNT; i++) {
      pos[i * 3] = (seededRandom(i * 13 + 1) - 0.35) * 8.2;
      pos[i * 3 + 1] = seededRandom(i * 13 + 2) * 5.0 - 1.2;
      pos[i * 3 + 2] = (seededRandom(i * 13 + 3) - 0.5) * 7.5;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (sunMatRef.current) {
      sunMatRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      sunMatRef.current.uniforms.uLightMode.value = isLight ? 1.0 : 0.0;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.018;
      pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
    }
  });

  return (
    <group position={[1.4, 0, 0]}>
      {/* Realistic Seamless GLSL Solar Corona (positioned on right above the 3D wall switch) */}
      <mesh position={[6.4, 1.95, -5.2]}>
        <planeGeometry args={[6.8, 6.8]} />
        <shaderMaterial
          ref={sunMatRef}
          vertexShader={SUN_VERTEX}
          fragmentShader={SUN_FRAGMENT}
          uniforms={sunUniforms}
          transparent
          depthWrite={false}
          blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
        />
      </mesh>

      {/* Soft circular bokeh golden dust motes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={SUMMER_MOTE_COUNT}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color={isLight ? '#C48A3A' : '#FFD993'}
          map={moteTex}
          size={isLight ? 0.1 : 0.14}
          transparent
          opacity={isLight ? 0.35 : 0.55}
          sizeAttenuation
          depthWrite={false}
          blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default function SeasonEffects({ season = 'summer', isLight = false }) {
  if (season === 'rainy') return <RainSystem />;
  if (season === 'winter') return <SnowSystem />;
  return <SummerMotes isLight={isLight} />;
}
