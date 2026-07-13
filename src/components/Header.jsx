import React from 'react';

export default function Header({ onSavePlan, onUndo, onRedo }) {
  return (
    <header className="bg-[#1E3A8A] text-white px-6 py-4 flex items-center justify-between shadow-md border-b border-[#1E3A8A]/20">
      {/* Title */}
      <div className="flex items-center space-x-3">
        <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
        <h1 className="text-xl font-bold tracking-wider font-sans">
          AI Build Architect
        </h1>
      </div>

      {/* Action Controls */}
      <div className="flex items-center space-x-6">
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

        {/* Save Plan Button */}
        <button
          onClick={onSavePlan}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-5 py-2.5 rounded-lg shadow-lg hover:shadow-emerald-500/20 active:scale-95 transition-all duration-200 flex items-center space-x-2 cursor-pointer"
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
