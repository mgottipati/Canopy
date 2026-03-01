import { motion } from 'framer-motion';
import { ArrowLeft, Settings, Award } from 'lucide-react';

export default function Profile({ setPage }) {
  return (
    <div className="p-6 h-full flex flex-col items-center">
      {/* Header */}
      <div className="flex items-center justify-between w-full mb-8">
        <button onClick={() => setPage('home')} className="hover:scale-110 transition-transform">
          <ArrowLeft size={32} />
        </button>
        <div className="bg-[#6D4C3D] px-8 py-2 rounded-sm border-2 border-black/10 shadow-md">
          <h2 className="text-[#EBE6D3] font-bold uppercase tracking-widest">Profile</h2>
        </div>
        <button className="hover:rotate-90 transition-transform duration-500">
          <Settings size={32} />
        </button>
      </div>

      {/* Avatar Section */}
      <div className="relative mb-6">
        <div className="w-32 h-32 rounded-full border-4 border-[#6D4C3D] bg-[#D9CDB8] shadow-lg flex items-center justify-center overflow-hidden">
          <div className="w-full h-full bg-gradient-to-tr from-black/20 to-transparent" />
        </div>
        <div className="absolute -bottom-2 -right-2 bg-[#2D4F1E] text-white font-bold px-3 py-1 rounded-full border-2 border-[#EBE6D3] text-sm">
          Lv. 12
        </div>
      </div>

      <h3 className="text-3xl font-bold text-[#4A3728] mb-1">Forest Dweller</h3>
      <p className="text-sm opacity-60 italic mb-8">Member since Feb 2026</p>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 w-full mb-8">
        <div className="bg-[#6D4C3D] p-4 rounded-lg border-2 border-black/10 text-[#EBE6D3] text-center shadow-md">
          <p className="text-xs uppercase opacity-70">Focus Time</p>
          <p className="text-2xl font-bold">24h 15m</p>
        </div>
        <div className="bg-[#6D4C3D] p-4 rounded-lg border-2 border-black/10 text-[#EBE6D3] text-center shadow-md">
          <p className="text-xs uppercase opacity-70">Plants Grown</p>
          <p className="text-2xl font-bold">18</p>
        </div>
      </div>

      {/* Achievements Section */}
      <div className="w-full bg-white/30 rounded-xl p-4 border-2 border-[#6D4C3D]/10">
        <div className="flex items-center gap-2 mb-4 text-[#4A3728]">
          <Award size={24} />
          <h4 className="font-bold text-lg">Recent Badges</h4>
        </div>
        <div className="flex justify-around">
          {[1, 2, 3].map((i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="w-16 h-16 bg-[#D9CDB8] rounded-lg border-2 border-[#6D4C3D] flex items-center justify-center shadow-sm"
            >
              <div className="w-10 h-10 bg-[#6D4C3D]/20 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Sign Out Button */}
      <button className="mt-auto mb-10 text-[#8B4513] font-bold hover:underline">
        Switch Account
      </button>
    </div>
  );
}