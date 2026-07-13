import React, { useRef, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Color } from 'three';
import { useProject } from '../context/ProjectContext';

// Public domain / sample GLTF URL (using a standard low-poly house model URL)
const MODEL_URL = 'https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/house/model.gltf';

export default function HouseModel() {
  const { modelState } = useProject();
  const wallMaterialRef = useRef();

  // Color objects for lerping
  const targetWallColor = useMemo(() => new Color(modelState.wallColor || '#cbd5e1'), [modelState.wallColor]);

  // Attempt to load the GLTF model (wrapped in Suspense outside or handled gracefully)
  let gltf = null;
  try {
    gltf = useGLTF(MODEL_URL);
  } catch (e) {
    console.warn("GLTF load failed, displaying architectural procedural fallback house", e);
  }

  // Smoothly animate the material colors
  useFrame(() => {
    if (wallMaterialRef.current) {
      wallMaterialRef.current.color.lerp(targetWallColor, 0.08);
    }
  });

  // If the GLTF model successfully loaded, map modelState to its materials
  if (gltf) {
    // Map materials inside the loaded scene
    gltf.scene.traverse((child) => {
      if (child.isMesh) {
        // Match mesh names like 'Wall', 'walls', 'Base' to customize their colors
        if (child.name.toLowerCase().includes('wall') || child.name.toLowerCase().includes('facade')) {
          child.castShadow = true;
          child.receiveShadow = true;
          // Dynamically lerp the color
          child.material.color.lerp(targetWallColor, 0.08);
        }
      }
    });

    return <primitive object={gltf.scene} scale={[0.5, 0.5, 0.5]} position={[0, -0.5, 0]} />;
  }

  // Fallback: A detailed procedural 3D house model structure
  return (
    <group position={[0, -0.25, 0]}>
      {/* Foundation / Floor */}
      <mesh position={[0, -0.25, 0]} receiveShadow>
        <boxGeometry args={[3, 0.1, 3]} />
        <meshStandardMaterial color="#475569" roughness={0.8} />
      </mesh>

      {/* Main Walls (with color state bound and animated) */}
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.4, 1.4, 2.4]} />
        <meshStandardMaterial ref={wallMaterialRef} roughness={0.5} />
      </mesh>

      {/* Roof Structure (conditional visibility based on modelState) */}
      {modelState.roofVisible !== false && (
        <group>
          {/* Main Roof */}
          <mesh position={[0, 1.6, 0]} castShadow>
            <coneGeometry args={[2.0, 0.9, 4]} />
            <meshStandardMaterial color="#B91C1C" roughness={0.3} flatShading />
          </mesh>
          {/* Roof Trim */}
          <mesh position={[0, 1.16, 0]}>
            <boxGeometry args={[2.5, 0.05, 2.5]} />
            <meshStandardMaterial color="#7f1d1d" roughness={0.5} />
          </mesh>
        </group>
      )}

      {/* Front Door */}
      <mesh position={[0, 0.15, 1.21]} castShadow>
        <boxGeometry args={[0.6, 1.0, 0.05]} />
        <meshStandardMaterial color="#78350f" roughness={0.6} />
      </mesh>

      {/* Windows */}
      <mesh position={[0.7, 0.5, 1.21]}>
        <boxGeometry args={[0.5, 0.5, 0.05]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.1} metalness={0.9} />
      </mesh>
      <mesh position={[-0.7, 0.5, 1.21]}>
        <boxGeometry args={[0.5, 0.5, 0.05]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.1} metalness={0.9} />
      </mesh>
    </group>
  );
}

// Preload the GLTF asset helper
try {
  useGLTF.preload(MODEL_URL);
} catch (e) {}
