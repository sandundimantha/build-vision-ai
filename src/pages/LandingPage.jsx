import React from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center px-4 relative overflow-hidden select-none">
      {/* Visual background patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(#1E3A8A 1.5px, transparent 1.5px)',
             backgroundSize: '30px 30px'
           }} 
      />

      <div className="max-w-xl text-center space-y-8 z-10">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 bg-blue-50 border border-[#1E3A8A]/10 px-3.5 py-1.5 rounded-full">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-bold text-[#1E3A8A] uppercase tracking-widest">
            Next-Gen Blueprint Editor
          </span>
        </div>

        {/* Hero Copy */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#1E3A8A] tracking-tight">
            AI Build Architect
          </h1>
          <p className="text-sm md:text-base text-gray-500 leading-relaxed">
            Collaborate with an intelligent AI model to perform real-time cost estimations, structural checks, and AR-enabled layout validations instantly.
          </p>
        </div>

        {/* CTA Button */}
        <div>
          <Link
            to="/workspace"
            className="inline-flex items-center space-x-2 bg-[#1E3A8A] hover:bg-[#172E6B] text-white font-semibold px-8 py-4 rounded-2xl shadow-xl hover:shadow-blue-900/20 active:scale-98 transition-all duration-200 cursor-pointer"
          >
            <span>Start Designing</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Decorative footer label */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 font-mono">
        v1.0.0-Beta | Powered by Antigravity AI
      </div>
    </div>
  );
}
