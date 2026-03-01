import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export default function Study({ setPage }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSeconds(prev => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (s) => {
    const mins = Math.floor(s / 60).toString().padStart(2, '0');
    const secs = (s % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  return (
    <div className="h-full flex flex-col items-center p-6 text-[#4A3728]">
      <div className="w-full flex justify-start">
        <button onClick={() => setPage('home')} className="p-2"><ArrowLeft size={32} /></button>
      </div>

      {/* Floating Plant */}
      <motion.div 
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="my-10"
      >
        <img src="/plant.png" className="w-56 h-auto drop-shadow-2xl" />
      </motion.div>

      {/* Timer Display */}
      <div className="bg-[#6D4C3D] w-full py-8 rounded-sm shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] border-2 border-black/10 text-center">
        <h3 className="text-[#EBE6D3] text-xl font-pixel opacity-80 uppercase tracking-tighter">Time Elapsed:</h3>
        <p className="text-[#EBE6D3] text-6xl font-mono font-bold mt-2 tracking-widest leading-none">
          {formatTime(seconds)}
        </p>
      </div>

      <div className="mt-12 text-center">
        <h3 className="text-2xl font-pixel mb-4 italic">Studying With:</h3>
        <div className="flex flex-col items-center gap-2">
          <div className="w-24 h-24 rounded-full border-4 border-[#6D4C3D] bg-[#D9CDB8] overflow-hidden shadow-lg">
             <div className="w-full h-full bg-gradient-to-br from-white/20 to-transparent" />
          </div>
          <span className="text-xl font-bold">Friend Name</span>
        </div>
      </div>
    </div>
  );
}