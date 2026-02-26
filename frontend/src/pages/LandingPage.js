import React from 'react';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../components/GlassCard';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#050505] flex items-center justify-center">
      
      {/* Background Red Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-red-600/30 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-red-900/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Floating Bubbles */}
      {[...Array(12)].map((_, i) => (
        <div 
          key={i}
          className="bubble"
          style={{
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 80 + 30}px`,
            height: `${Math.random() * 80 + 30}px`,
            animationDuration: `${Math.random() * 10 + 10}s`,
            animationDelay: `${Math.random() * 5}s`
          }}
        />
      ))}

      {/* The Center Card */}
      <GlassCard className="z-10 w-full max-w-sm">
        
        {/* Glowing Heart Icon */}
        <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-800 rounded-full flex items-center justify-center mb-8 shadow-lg shadow-red-600/60">
          <span className="text-4xl text-white"></span>
        </div>

        <h1 className="text-5xl font-black text-white mb-2 tracking-tighter">Blood Donor</h1>
        <p className="text-gray-200 text-center mb-10 font-semibold text-sm">Predicting Availability. Saving Lives.</p>

        {/* Vertical Buttons - High Contrast */}
        <div className="flex flex-col w-full gap-5">
          <button 
            onClick={() => navigate('/login')}
            className="w-full py-4 bg-white/10 border border-white/30 text-white font-bold rounded-2xl hover:bg-white/20 hover:border-red-500 transition-all text-lg shadow-lg"
          >
            Login
          </button>
          
          <button 
            onClick={() => navigate('/register')}
            className="w-full py-4 bg-white/10 border border-white/30 text-white font-bold rounded-2xl hover:bg-white/20 hover:border-red-500 transition-all text-lg shadow-lg"
          >
            Register
          </button>
          
          <button 
            onClick={() => navigate('/emergency')}
            className="w-full py-5 bg-gradient-to-r from-red-600 to-pink-700 text-white font-black rounded-2xl shadow-2xl shadow-red-600/50 hover:scale-[1.03] transition-all text-xl border-2 border-red-400"
          >
            EMERGENCY REQUEST
          </button>
        </div>
      </GlassCard>
    </div>
  );
};

export default LandingPage;