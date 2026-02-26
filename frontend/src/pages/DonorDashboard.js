import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import GlassCard from '../components/GlassCard';

const DonorDashboard = () => {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Fetch Requests from Backend on Load
  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:5000/requests');
      setRequests(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching requests:", error);
      setLoading(false);
    }
  };

  // 2. Handle "Accept" Action
  const handleAccept = async (id) => {
    try {
      const res = await axios.post('http://127.0.0.1:5000/accept', { id });
      if (res.data.success) {
        alert("✅ Thank you! The hospital has been notified.");
        fetchRequests(); // Refresh list
      }
    } catch (error) {
      alert("Error accepting request.");
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[#050505] p-6 flex flex-col items-center">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-20%] w-[600px] h-[600px] bg-red-900/20 rounded-full blur-[120px]"></div>
      </div>

      {/* Navbar */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-10 z-10">
        <div>
          <h1 className="text-3xl font-bold text-white">Donor Dashboard</h1>
          <p className="text-gray-400 text-sm">Welcome back, Hero.</p>
        </div>
        <button 
          onClick={() => navigate('/login')} 
          className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-white hover:bg-red-600 transition-all"
        >
          Logout
        </button>
      </div>

      {/* Content Area */}
      <div className="w-full max-w-4xl z-10">
        <h2 className="text-xl text-gray-300 mb-6 border-l-4 border-red-500 pl-4">
          Live Emergency Requests near you
        </h2>

        {loading ? (
          <p className="text-white text-center animate-pulse">Scanning network...</p>
        ) : requests.length === 0 ? (
          <div className="text-center p-10 bg-white/5 rounded-2xl border border-white/10">
            <p className="text-gray-400">No active emergencies right now. Great job!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {requests.map((req) => (
              <GlassCard key={req.id} className="p-6 border border-red-500/30 hover:border-red-500 transition-all group">
                
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-red-600 text-white font-bold px-3 py-1 rounded-lg text-sm shadow-lg shadow-red-600/40">
                    {req.blood_group} NEEDED
                  </div>
                  <span className="text-red-400 text-xs font-bold animate-pulse">URGENT</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-1">{req.location}</h3>
                
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-gray-400 text-sm">📍 {req.distance} km away</span>
                  <span className="text-gray-600 text-xs">•</span>
                  <span className="text-gray-400 text-sm">Est. Travel: {Math.round(req.distance * 2)} mins</span>
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={() => handleAccept(req.id)}
                    className="flex-1 py-3 bg-white text-black font-bold rounded-xl hover:bg-green-500 hover:text-white transition-all shadow-lg"
                  >
                    ACCEPT
                  </button>
                  <button className="px-4 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20">
                    Ignore
                  </button>
                </div>

              </GlassCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DonorDashboard;