import { motion } from 'framer-motion';
import { MessageSquare, ArrowLeft } from 'lucide-react';

export default function Feed({ setPage }) {
  const critters = ["Alex", "Sam", "Jordan", "Taylor"];

  return (
    <div className="p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => setPage('home')} className="p-2">
                    <ArrowLeft size={32} />
        </button>
        <div className="bg-[#6D4C3D] px-6 py-2 rounded-sm border-2 border-black/10 shadow-md">
          <h2 className="text-[#EBE6D3] font-bold uppercase tracking-widest">Your Feed</h2>
        </div>
        <button onClick={() => setPage('messages')} className="hover:scale-110 transition-transform">
          <MessageSquare size={32} />
        </button>
      </div>

      {/* Message Cards */}
      <div className="space-y-4 mb-8">
        {[1, 2].map((i) => (
          <motion.div key={i} whileHover={{ x: 5 }} className="bg-[#6D4C3D] p-4 rounded-sm border-2 border-black/10 text-[#EBE6D3] shadow-md">
            <h3 className="font-bold text-lg leading-tight">Message Title - User Name</h3>
            <p className="opacity-80 text-sm mt-1">Working on the garden today! Check out my new mint plant.</p>
          </motion.div>
        ))}
      </div>

      {/* Critters Section */}
      <h3 className="mb-4 text-2xl font-bold text-[#4A3728] text-center border-b-2 border-[#6D4C3D]/20 pb-2 italic">Critters Near You!</h3>
      <div className="grid grid-cols-2 gap-6 overflow-y-auto pb-10">
        {critters.map((name, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 rounded-full border-4 border-[#6D4C3D] bg-[#D9CDB8] shadow-inner flex items-center justify-center overflow-hidden">
               <div className="w-full h-full bg-gradient-to-tr from-black/10 to-transparent" />
            </div>
            <span className="font-bold text-[#4A3728]">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}