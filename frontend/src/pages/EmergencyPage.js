import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import GlassCard from '../components/GlassCard';

const EmergencyPage = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState('idle'); 
  const [donors, setDonors] = useState([]);
  
  const [formData, setFormData] = useState({
    bloodGroup: 'O+',
    location: ''
  });

 const handleEmergency = async (e) => {
    e.preventDefault();
    if(!formData.location) { alert("Please enter a location!"); return; }

    setStatus('searching');

    try {
      // 1. Log that we are starting
      console.log("Attempting to connect to http://127.0.0.1:5000/emergency...");
      
      const res = await axios.post('http://127.0.0.1:5000/emergency', formData);

      console.log("Response received:", res.data); // Log success

      if (res.data.success) {
        setDonors(res.data.donors);
        setStatus('found');
      } else {
        alert("Backend Error: " + res.data.message); // Show the specific backend error
        setStatus('idle');
      }
    } catch (error) {
      console.error("FULL ERROR DETAILS:", error); // Log full error to F12 Console
      
      // 2. Show the SPECIFIC error to the user
      if (error.response) {
        // The request was made and the server responded with a status code (e.g., 500)
        alert(`Server Error (${error.response.status}): ${JSON.stringify(error.response.data)}`);
      } else if (error.request) {
        // The request was made but no response was received
        alert("Network Error: No response from server. Is Python running?");
      } else {
        // Something happened in setting up the request
        alert("Error: " + error.message);
      }
      setStatus('idle');
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[#050505] flex items-center justify-center p-4">
      
      {/* Red Pulse Animation */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full animate-pulse pointer-events-none blur-[100px]"></div>

      <GlassCard className="z-10 w-full max-w-lg p-8 border border-red-500/20 bg-black/60 shadow-red-900/30">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600/20 mb-4 animate-bounce">
            <span className="text-3xl">🚨</span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-wider">EMERGENCY</h1>
          <p className="text-red-400 text-sm tracking-widest uppercase mt-2 font-bold">Live AI Broadcast</p>
        </div>

        {status === 'idle' && (
          <form onSubmit={handleEmergency} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-gray-400 font-bold ml-1 text-sm uppercase">Blood Group Needed</label>
              <select 
                className="p-4 rounded-xl bg-white/5 text-white border border-white/10 outline-none focus:border-red-500 transition-all cursor-pointer"
                value={formData.bloodGroup}
                onChange={(e) => setFormData({...formData, bloodGroup: e.target.value})}
              >
                <option value="A+" className="bg-black">A+</option>
                <option value="O+" className="bg-black">O+</option>
                <option value="B+" className="bg-black">B+</option>
                <option value="AB+" className="bg-black">AB+</option>
                <option value="A-" className="bg-black">A-</option>
                <option value="O-" className="bg-black">O-</option>
                <option value="B-" className="bg-black">B-</option>
                <option value="AB-" className="bg-black">AB-</option>
                {/* Add others as needed */}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-gray-400 font-bold ml-1 text-sm uppercase">Location</label>
              <input 
                type="text" 
                placeholder="e.g. Apollo Hospital" 
                className="p-4 rounded-xl bg-white/5 text-white border border-white/10 outline-none focus:border-red-500 transition-all"
                onChange={(e) => setFormData({...formData, location: e.target.value})}
              />
            </div>

            <button type="submit" className="mt-4 w-full py-5 bg-red-600 hover:bg-red-700 text-white text-xl font-bold rounded-2xl shadow-xl shadow-red-600/40 transition-all active:scale-95 border-2 border-red-500">
              BROADCAST SOS 📡
            </button>
          </form>
        )}

        {status === 'searching' && (
          <div className="flex flex-col items-center justify-center py-10">
            <div className="w-20 h-20 border-4 border-red-500 border-t-transparent rounded-full animate-spin mb-6"></div>
            <h2 className="text-xl font-bold text-white animate-pulse">Scanning Network...</h2>
            <p className="text-gray-500 mt-2 text-sm">Querying Database & Sending Emails</p>
          </div>
        )}

        {status === 'found' && (
          <div className="flex flex-col gap-4 w-full">
            <div className="bg-green-500/10 p-4 rounded-xl border border-green-500/30 text-center">
              <h3 className="text-lg font-bold text-green-400">✅ {donors.length} Donors Alerted</h3>
              <p className="text-white/60 text-xs mt-1">Emails sent successfully</p>
            </div>
            
            {donors.map((d, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                <div>
                  <h4 className="font-bold text-white">{d.name}</h4>
                  <p className="text-green-400 text-xs">{d.status}</p>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] text-gray-400 uppercase">Availability</span>
                  <span className="text-xl font-bold text-green-400">{d.score}</span>
                </div>
              </div>
            ))}
            
            <button onClick={() => setStatus('idle')} className="mt-4 w-full py-3 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20">
              Send Another Request
            </button>
          </div>
        )}
      </GlassCard>
    </div>
  );
};

export default EmergencyPage;