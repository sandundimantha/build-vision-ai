import React from 'react';

export default function Header({ onSavePlan, onExportBOQ, onUndo, onRedo }) {
  return (
    <header className="bg-[#1E3A8A] text-white px-6 py-4 flex items-center justify-between shadow-md border-b border-[#1E3A8A]/20">
      {/* Title */}
      <div className="flex items-center space-x-3">
        {/* 3D Cube Icon */}
        <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-14L4 7m8 4v10M4 7v10l8 4" />
        </svg>
        <h1 className="text-xl font-bold tracking-wider font-sans">
          AI Build Architect
        </h1>
      </div>

      {/* Action Controls */}
      <div className="flex items-center space-x-4">
        {/* Undo / Redo */}
        <div className="flex items-center space-x-2 bg-[#172E6B] rounded-lg p-1 border border-blue-800">
          <button
            onClick={onUndo}
            className="p-2 rounded hover:bg-blue-800 text-blue-200 hover:text-white transition-all duration-200 cursor-pointer"
            title="Undo"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
            </svg>
          </button>
          <button
            onClick={onRedo}
            className="p-2 rounded hover:bg-blue-800 text-blue-200 hover:text-white transition-all duration-200 cursor-pointer"
            title="Redo"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 10H11a8 8 0 00-8 8v2m18-20l-6 6m6-6l-6 6" />
            </svg>
          </button>
        </div>

        {/* Export BOQ Button */}
        <button
          onClick={onExportBOQ}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-lg shadow-lg hover:shadow-blue-500/20 active:scale-95 transition-all duration-200 flex items-center space-x-2 cursor-pointer text-xs"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span>Export BOQ</span>
        </button>

        {/* Save Plan Button */}
        <button
          onClick={onSavePlan}
          className="bg-[#10B981] hover:bg-[#059669] text-white font-bold px-5 py-2.5 rounded-lg shadow-lg hover:shadow-emerald-500/20 active:scale-95 transition-all duration-200 flex items-center space-x-2 cursor-pointer text-xs"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 00-2 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
          </svg>
          <span>Save Plan</span>
        </button>
      </div>
    </header>
  );
}
