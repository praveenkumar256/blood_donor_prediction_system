import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import GlassCard from '../components/GlassCard';

const RegisterPage = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    bloodGroup: ''
  });

  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.bloodGroup) { alert("Please select a blood group!"); return; }

    setStatus('Processing...');

    try {
      // ✅ Connects to the Unified Backend
      const response = await axios.post('http://127.0.0.1:5000/register', formData);
      
      if (response.data.success) {
        setStatus('✅ Registration Successful! Redirecting...');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setStatus('❌ ' + response.data.message);
      }
    } catch (error) {
      console.error(error);
      setStatus('❌ Registration Failed. Server Error.');
    }
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-[#050505] flex items-center justify-center py-10">
      
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-red-800/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-red-600/10 rounded-full blur-[100px]"></div>
      </div>

      <GlassCard className="z-10 w-full max-w-md p-8 border border-white/20 bg-black/80 shadow-red-900/20">
        <h2 className="text-3xl font-bold text-white mb-2 text-center">Join Guardian</h2>
        <p className="text-gray-400 text-center mb-6 text-sm">Become a donor and save lives.</p>
        
        <form className="flex flex-col gap-4 w-full" onSubmit={handleSubmit}>
          
          <div className="flex flex-col gap-1">
            <label className="text-gray-300 text-xs font-bold uppercase ml-1">Full Name</label>
            <input type="text" name="name" placeholder="John Doe" onChange={handleChange} required
              className="p-3 rounded-xl bg-white/10 text-white border border-white/20 focus:border-red-500 outline-none transition-all" />
          </div>
          
          <div className="flex flex-col gap-1">
            <label className="text-gray-300 text-xs font-bold uppercase ml-1">Email</label>
            <input type="email" name="email" placeholder="john@example.com" onChange={handleChange} required
              className="p-3 rounded-xl bg-white/10 text-white border border-white/20 focus:border-red-500 outline-none transition-all" />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-gray-300 text-xs font-bold uppercase ml-1">Phone</label>
            <input type="text" name="phone" placeholder="9876543210" onChange={handleChange} required
              className="p-3 rounded-xl bg-white/10 text-white border border-white/20 focus:border-red-500 outline-none transition-all" />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-gray-300 text-xs font-bold uppercase ml-1">Blood Group</label>
            <select name="bloodGroup" onChange={handleChange} required
              className="p-3 rounded-xl bg-white/10 text-white border border-white/20 focus:border-red-500 outline-none cursor-pointer appearance-none">
              <option value="" className="bg-black text-gray-500">Select Type</option>
              <option value="A+" className="bg-black">A+</option>
              <option value="O+" className="bg-black">O+</option>
              <option value="B+" className="bg-black">B+</option>
              <option value="AB+" className="bg-black">AB+</option>
              <option value="A-" className="bg-black">A-</option>
              <option value="O-" className="bg-black">O-</option>
              <option value="B-" className="bg-black">B-</option>
              <option value="AB-" className="bg-black">AB-</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-gray-300 text-xs font-bold uppercase ml-1">Password</label>
            <input type="password" name="password" placeholder="Create a password" onChange={handleChange} required
              className="p-3 rounded-xl bg-white/10 text-white border border-white/20 focus:border-red-500 outline-none transition-all" />
          </div>
          
          <button type="submit" className="mt-4 w-full py-4 bg-gradient-to-r from-red-600 to-pink-700 text-white font-bold rounded-2xl shadow-lg shadow-red-600/20 hover:scale-[1.02] transition-all">
            Create Account
          </button>

          {status && <p className="text-center text-yellow-400 font-bold mt-2">{status}</p>}

        </form>

        <p className="mt-6 text-center text-gray-400 text-sm">
          Already a member?{' '}
          <span onClick={() => navigate('/login')} className="text-red-400 font-bold cursor-pointer hover:text-red-300">
            Login
          </span>
        </p>
      </GlassCard>
    </div>
  );
};

export default RegisterPage;