import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../utils/supabaseClient';

export default function LandingPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Check auth session
  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user || null);
    };
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (isLogin) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setErrorMsg(error.message);
      } else {
        setSuccessMsg('Successfully logged in!');
        setUser(data.user);
        setTimeout(() => navigate('/workspace'), 800);
      }
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setErrorMsg(error.message);
      } else {
        setSuccessMsg('Signup successful! Check email or login now.');
        setIsLogin(true);
      }
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSuccessMsg('Logged out successfully.');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col md:flex-row items-center justify-center px-6 md:px-16 gap-12 relative overflow-hidden select-none">
      {/* Background overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(#1E3A8A 1.5px, transparent 1.5px)',
             backgroundSize: '30px 30px'
           }} 
      />

      {/* Hero Left Section */}
      <div className="max-w-xl space-y-6 z-10 md:w-1/2">
        <div className="inline-flex items-center space-x-2 bg-blue-50 border border-[#1E3A8A]/10 px-3.5 py-1.5 rounded-full">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-bold text-[#1E3A8A] uppercase tracking-widest">
            Next-Gen Blueprint Editor
          </span>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#1E3A8A] tracking-tight">
            AI Build Architect
          </h1>
          <p className="text-sm md:text-base text-gray-500 leading-relaxed">
            Collaborate with an intelligent AI model to perform real-time cost estimations, structural checks, and AR-enabled layout validations instantly.
          </p>
        </div>
      </div>

      {/* Auth UI Right Section */}
      <div className="w-full max-w-sm bg-white p-8 rounded-2xl border border-slate-200/80 shadow-xl z-10 md:w-1/2">
        {user ? (
          // Authenticated View
          <div className="text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-blue-50 text-[#1E3A8A] flex items-center justify-center mx-auto border border-blue-100 shadow-inner">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#1E3A8A]">Welcome Back!</h2>
              <p className="text-xs text-slate-400 mt-1 font-mono">{user.email}</p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => navigate('/workspace')}
                className="w-full bg-[#1E3A8A] hover:bg-[#172E6B] text-white font-bold py-3 rounded-xl shadow-lg transition duration-200 cursor-pointer flex items-center justify-center space-x-2"
              >
                <span>Enter Workspace</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
              <button
                onClick={handleLogout}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold py-2.5 rounded-xl transition duration-200 cursor-pointer text-xs"
              >
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          // Sign In / Sign Up Form
          <form onSubmit={handleAuthSubmit} className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                {isLogin ? 'Sign In' : 'Create Account'}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Access your CAD designs and blueprints
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-[11px] text-red-600 font-semibold">
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-[11px] text-emerald-600 font-semibold">
                {successMsg}
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/35 focus:border-[#1E3A8A] focus:bg-white transition"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/35 focus:border-[#1E3A8A] focus:bg-white transition"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-[#1E3A8A] hover:bg-[#172E6B] text-white font-bold py-3 rounded-xl shadow-lg transition duration-200 cursor-pointer text-xs"
              >
                {isLogin ? 'Sign In' : 'Sign Up'}
              </button>
            </div>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setErrorMsg('');
                  setSuccessMsg('');
                }}
                className="text-[11px] text-slate-500 hover:text-[#1E3A8A] font-semibold underline cursor-pointer"
              >
                {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Sign In'}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Footer label */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[9px] text-gray-400 font-mono">
        v1.0.0-Beta | Powered by Supabase Auth
      </div>
    </div>
  );
}
