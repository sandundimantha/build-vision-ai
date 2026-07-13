import React from 'react';

export default function ModelViewerPlaceholder({
  controls,
  activeControls,
  onControlToggle,
}) {
  return (
    <div className="flex-1 bg-slate-100 relative flex items-center justify-center overflow-hidden">
      {/* 3D Grid Mock Overlay */}
      <div className="absolute inset-0 opacity-15 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(#1E3A8A 1px, transparent 1px), linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)',
             backgroundSize: '40px 40px, 20px 20px, 20px 20px',
             backgroundPosition: 'center'
           }} 
      />

      {/* Axis Gizmo Top-Right */}
      <div className="absolute top-6 right-6 bg-white/90 px-3 py-2 rounded-lg border border-slate-200 shadow-sm flex items-center space-x-3 text-[10px] font-mono text-slate-500">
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
      <div className="absolute top-6 left-6 bg-white/90 px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
        <span className="text-xs font-bold text-slate-600 uppercase tracking-widest block">Perspective View</span>
        <span className="text-[10px] text-slate-400 font-mono">FOV: 45° | FPS: 60</span>
      </div>

      {/* Visual Placeholder Content representing 3D blueprints */}
      <div className="flex flex-col items-center justify-center text-center p-8 select-none z-10">
        <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-md mb-4 text-[#1E3A8A] border border-slate-200">
          {/* House Icon */}
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-[#1E3A8A]">Interactive 3D Canvas Area</h3>
        <p className="text-xs text-slate-500 mt-2 max-w-xs leading-relaxed font-medium">
          Rendering real-time CAD assets. Drag to rotate model. Scroll to zoom.
        </p>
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
