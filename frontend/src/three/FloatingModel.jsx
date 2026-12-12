import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export default function FloatingModel({ viewMode = 'lit' }) {
  const groupRef = useRef(null);
  const ringRef = useRef(null);
  const innerRingRef = useRef(null);
  const coreRef = useRef(null);

  const isWireframe = viewMode === 'wireframe';
  const isClay = viewMode === 'clay';

  const materials = useMemo(() => {
    if (isWireframe) {
      return {
        monolith: new THREE.MeshBasicMaterial({
          color: '#F5A039',
          wireframe: true,
          transparent: true,
          opacity: 0.75,
        }),
        accent: new THREE.MeshBasicMaterial({
          color: '#EBA487',
          wireframe: true,
          transparent: true,
          opacity: 0.85,
        }),
        glass: new THREE.MeshBasicMaterial({
          color: '#F1DBA0',
          wireframe: true,
          transparent: true,
          opacity: 0.65,
        }),
        terracotta: new THREE.MeshBasicMaterial({
          color: '#DE6828',
          wireframe: true,
          transparent: true,
          opacity: 0.9,
        }),
      };
    }

    if (isClay) {
      return {
        monolith: new THREE.MeshStandardMaterial({
          color: '#D7CFC5',
          roughness: 0.88,
          metalness: 0.02,
        }),
        accent: new THREE.MeshStandardMaterial({
          color: '#C7BDB1',
          roughness: 0.82,
          metalness: 0.05,
        }),
        glass: new THREE.MeshStandardMaterial({
          color: '#E4DDD3',
          roughness: 0.75,
          metalness: 0.05,
        }),
        terracotta: new THREE.MeshStandardMaterial({
          color: '#B8ADA1',
          roughness: 0.85,
          metalness: 0.04,
        }),
      };
    }

    return {
      monolith: new THREE.MeshStandardMaterial({
        color: '#2A231E',
        roughness: 0.65,
        metalness: 0.15,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: '#F1DBA0',
        roughness: 0.22,
        metalness: 0.88,
      }),
      glass: new THREE.MeshPhysicalMaterial({
        color: '#EBA487',
        roughness: 0.12,
        metalness: 0.1,
        transmission: 0.72,
        thickness: 1.4,
        ior: 1.45,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
      }),
      terracotta: new THREE.MeshStandardMaterial({
        color: '#DE6828',
        roughness: 0.42,
        metalness: 0.25,
      }),
    };
  }, [isWireframe, isClay]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const targetX = state.pointer.x * 0.28;
    const targetY = state.pointer.y * 0.18;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetX + t * 0.08,
        delta * 2.2
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -targetY * 0.6,
        delta * 2.2
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.18;
      ringRef.current.rotation.x = Math.sin(t * 0.4) * 0.25 + 0.45;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= delta * 0.25;
      innerRingRef.current.rotation.z = Math.cos(t * 0.35) * 0.3;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.22;
      coreRef.current.rotation.x += delta * 0.12;
    }
  });

  return (
    <group ref={groupRef} position={[1.35, -0.1, 0]}>
      <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.35}>
        <mesh position={[-0.35, -0.95, -0.25]} material={materials.monolith} castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.28, 1.5]} />
        </mesh>
        <mesh position={[-0.65, -0.42, -0.45]} material={materials.monolith} castShadow receiveShadow>
          <boxGeometry args={[0.85, 0.8, 0.85]} />
        </mesh>
        <mesh position={[0.72, 0.12, -0.55]} material={materials.terracotta} castShadow receiveShadow>
          <boxGeometry args={[0.36, 2.25, 0.92]} />
        </mesh>
        <mesh position={[0.05, 0.95, -0.1]} rotation={[0, 0, -0.06]} material={materials.monolith} castShadow>
          <boxGeometry args={[1.95, 0.16, 0.72]} />
        </mesh>
        <mesh ref={coreRef} position={[0, 0.15, 0.18]} material={materials.glass} castShadow>
          <icosahedronGeometry args={[0.62, isWireframe ? 1 : 2]} />
        </mesh>
        <mesh position={[0, 0.15, 0.18]} material={materials.accent}>
          <sphereGeometry args={[0.26, 32, 32]} />
        </mesh>
        <mesh ref={ringRef} position={[0, 0.15, 0.18]} material={materials.accent}>
          <torusGeometry args={[1.28, 0.028, 24, 96]} />
        </mesh>
        <mesh ref={innerRingRef} position={[0, 0.15, 0.18]} material={materials.terracotta}>
          <torusGeometry args={[0.96, 0.018, 16, 72]} />
        </mesh>
        <mesh position={[-1.22, 0.65, 0.35]} rotation={[0.4, 0.6, 0.2]} material={materials.accent}>
          <boxGeometry args={[0.2, 0.2, 0.2]} />
        </mesh>
        <mesh position={[1.18, -0.55, 0.55]} rotation={[0.2, 0.8, 0.4]} material={materials.terracotta}>
          <octahedronGeometry args={[0.18, 0]} />
        </mesh>
      </Float>
    </group>
  );
}
