import { Suspense } from 'react';
import { useGLTF } from '@react-three/drei';

function GLBModel({ url, scale = 1, position = [1.35, -0.2, 0] }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={scale} position={position} />;
}

/**
 * Reusable GLB Model Loader for custom 3D assets placed in `public/models/`.
 * Wrap with a Suspense fallback when loading external `.glb` files.
 */
export default function ModelLoader({ url, scale, position, fallback = null }) {
  if (!url) return fallback;

  return (
    <Suspense fallback={fallback}>
      <GLBModel url={url} scale={scale} position={position} />
    </Suspense>
  );
}
