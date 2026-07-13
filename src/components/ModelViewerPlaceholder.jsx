import React from 'react';

export default function ModelViewerPlaceholder({
  controls,
  activeControls,
  onControlToggle,
}) {
  return (
    <div className="flex-1 relative bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center h-[calc(100vh-73px)] overflow-hidden">
      {/* 3D Grid Mock Overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(#1E3A8A 1px, transparent 1px), linear-gradient(to right, #e5e7eb 1px, transparent 1px), linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)',
             backgroundSize: '40px 40px, 20px 20px, 20px 20px',
             backgroundPosition: 'center'
           }} 
      />

      {/* Axis Gizmo Top-Right */}
      <div className="absolute top-6 right-6 bg-white/80 backdrop-blur-md px-3 py-2 rounded-lg border border-gray-200/50 shadow-sm flex items-center space-x-3 text-[10px] font-mono text-gray-500">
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
      <div className="absolute top-6 left-6 bg-white/80 backdrop-blur-md px-4 py-2 rounded-lg border border-gray-200/50 shadow-sm">
        <span className="text-xs font-bold text-gray-600 uppercase tracking-widest block">Perspective View</span>
        <span className="text-[10px] text-gray-400 font-mono">FOV: 45° | FPS: 60</span>
      </div>

      {/* Visual Placeholder Content representing 3D blueprints */}
      <div className="flex flex-col items-center justify-center text-center p-8 bg-white/40 backdrop-blur-sm rounded-2xl border border-white/50 max-w-md shadow-lg select-none">
        <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-md mb-4 text-[#1E3A8A] border border-gray-100">
          <svg className="w-10 h-10 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
          </svg>
        </div>
        <h3 className="text-base font-bold text-[#1E3A8A]">3D Canvas Canvas Viewport</h3>
        <p className="text-xs text-gray-500 mt-2 leading-relaxed">
          Rendering real-time CAD assets. Drag to rotate model. Scroll to zoom.
        </p>
      </div>

      {/* Floating Control Bar at Bottom */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl border border-gray-200/50 shadow-2xl flex items-center space-x-3">
        {controls.map((control) => {
          const isActive = activeControls[control.id];
          return (
            <button
              key={control.id}
              onClick={() => onControlToggle(control.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer flex items-center space-x-2 ${
                isActive
                  ? 'bg-[#1E3A8A] text-white shadow-md shadow-blue-900/10'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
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
