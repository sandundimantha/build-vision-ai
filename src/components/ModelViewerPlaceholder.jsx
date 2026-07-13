import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Color } from 'three';
import { useProject } from '../context/ProjectContext';

// Animated house walls component with smooth color interpolation (lerping)
function AnimatedHouseWall({ color }) {
  const materialRef = useRef();
  
  // Cache the ThreeJS Color object to avoid garbage collection overhead
  const targetColor = useMemo(() => new Color(color || '#cbd5e1'), [color]);

  useFrame(() => {
    if (materialRef.current) {
      // Smoothly interpolate the current material color towards target color
      materialRef.current.color.lerp(targetColor, 0.08); // 0.08 transition speed
    }
  });

  return (
    <mesh position={[0, 0, 0]}>
      <boxGeometry args={[2, 1.5, 2]} />
      <meshStandardMaterial ref={materialRef} roughness={0.4} />
    </mesh>
  );
}

export default function ModelViewerPlaceholder({
  controls,
  activeControls,
  onControlToggle,
}) {
  const { modelState } = useProject();

  return (
    <div className="flex-1 bg-slate-100 relative flex items-center justify-center overflow-hidden h-[calc(100vh-73px)]">
      {/* 3D Grid Mock Overlay behind 3D Canvas */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-0" 
           style={{ 
             backgroundImage: 'radial-gradient(#1E3A8A 1px, transparent 1px), linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)',
             backgroundSize: '40px 40px, 20px 20px, 20px 20px',
             backgroundPosition: 'center'
           }} 
      />

      {/* Real React Three Fiber Canvas */}
      <div className="absolute inset-0 z-10 w-full h-full">
        <Canvas camera={{ position: [5, 5, 5], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 12, 8]} intensity={1.2} />
          
          {/* Roof representation - hidden if roofVisible is false */}
          {modelState.roofVisible !== false && (
            <mesh position={[0, 1.25, 0]}>
              <coneGeometry args={[1.6, 1, 4]} />
              <meshStandardMaterial color="#B91C1C" flatShading />
            </mesh>
          )}
          
          {/* Main House Wall Box with smooth color animation */}
          <AnimatedHouseWall color={modelState.wallColor} />

          {/* Ground Grid Helper */}
          <gridHelper args={[20, 20, '#1E3A8A', '#cbd5e1']} position={[0, -0.75, 0]} />
          
          {/* Orbit Controls to rotate view */}
          <OrbitControls makeDefault enableDamping dampingFactor={0.05} />
        </Canvas>
      </div>

      {/* Axis Gizmo Top-Right */}
      <div className="absolute top-6 right-6 bg-white/90 px-3 py-2 rounded-lg border border-slate-200 shadow-sm flex items-center space-x-3 text-[10px] font-mono text-slate-500 z-20">
        <div className="flex items-center space-x-1">
          <span className="w-2 h-2 rounded-full bg-red-500" />
          <span>X: 14.2m</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>Y: 8.5m</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-2 h-2 rounded-full bg-blue-500" />
          <span>Z: 6.0m</span>
        </div>
      </div>

      {/* Camera / FOV Indicator Top-Left */}
      <div className="absolute top-6 left-6 bg-white/90 px-4 py-2 rounded-lg border border-slate-200 shadow-sm z-20">
        <span className="text-xs font-bold text-slate-600 uppercase tracking-widest block">Perspective View</span>
        <span className="text-[10px] text-slate-400 font-mono">FOV: 45° | FPS: 60</span>
      </div>

      {/* Floating Control Bar at Bottom - Pill-shaped (white bg, shadow, rounded-full) */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white px-3 py-2 rounded-full shadow-2xl border border-slate-100 flex items-center space-x-2 z-20">
        {controls.map((control) => {
          const isActive = activeControls[control.id];
          return (
            <button
              key={control.id}
              onClick={() => onControlToggle(control.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all duration-200 cursor-pointer flex items-center space-x-2 hover:scale-105 active:scale-95 ${
                isActive
                  ? 'bg-[#1E3A8A] text-white shadow-md shadow-blue-900/10'
                  : 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-[#1E3A8A]'
              }`}
            >
              {control.icon && (
                <span dangerouslySetInnerHTML={{ __html: control.icon }} />
              )}
              <span>{control.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
