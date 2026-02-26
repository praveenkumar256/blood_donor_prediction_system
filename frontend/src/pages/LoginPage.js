import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import GlassCard from '../components/GlassCard';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setStatus('Logging in...');

    try {
      // 1. Connect to Backend
      const res = await axios.post('http://127.0.0.1:5000/login', formData);

      if (res.data.success) {
        // 2. SAVE USER INFO (Optional but good for later)
        localStorage.setItem('user', JSON.stringify(res.data.user));

        // ✅ 3. REDIRECT TO DASHBOARD (The Fix!)
        setStatus('✅ Success! Redirecting...');
        setTimeout(() => {
          navigate('/dashboard'); 
        }, 1000); 

      } else {
        setStatus('❌ ' + res.data.message);
      }
    } catch (error) {
      console.error(error);
      setStatus('❌ Login Failed. Is Backend running?');
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#050505] flex items-center justify-center">
      
      {/* Background Red Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-red-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-red-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <GlassCard className="z-10 w-full max-w-md p-10 border border-white/20">
        <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-800 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-red-600/40">
          <span className="text-3xl text-white">❤️</span>
        </div>

        <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
        <p className="text-gray-400 mb-8 text-sm">Login to your donor account</p>
        
        <form className="flex flex-col gap-5 w-full" onSubmit={handleLogin}>
          <div className="flex flex-col gap-2">
            <label className="text-gray-200 text-xs uppercase tracking-wider font-bold ml-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:bg-white/20 focus:border-red-500 transition-all outline-none"
              onChange={handleChange}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-gray-200 text-xs uppercase tracking-wider font-bold ml-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:bg-white/20 focus:border-red-500 transition-all outline-none"
              onChange={handleChange}
              required
            />
          </div>
          
          <button type="submit" className="mt-4 w-full py-4 bg-gradient-to-r from-red-600 to-pink-700 text-white font-bold text-lg rounded-2xl shadow-lg shadow-red-600/30 hover:scale-[1.02] transition-all">
            Login
          </button>

          {/* Status Message */}
          {status && <p className="text-center text-yellow-400 font-bold mt-2 text-sm">{status}</p>}
        </form>

        <p className="mt-8 text-center text-gray-400 text-sm">
          New donor?{' '}
          <span onClick={() => navigate('/register')} className="text-red-500 font-bold cursor-pointer hover:underline">
            Register here
          </span>
        </p>
      </GlassCard>
    </div>
  );
};

export default LoginPage;