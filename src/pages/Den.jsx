import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export default function Den({ setPage }) {
  // These represent the items in your "Decorate" tray
  const items = Array.from({ length: 21 }); 

  return (
    <div className="h-full flex flex-col pt-6 bg-[#EBE6D3]">
      {/* Top Navigation */}
      <div className="px-6 flex items-center mb-4">
        <button 
          onClick={() => setPage('home')} 
          className="p-2 hover:scale-110 active:scale-95 transition-transform"
        >
          <ArrowLeft size={32} color="#4A3728" />
        </button>
        <h1 className="text-4xl font-bold mx-auto pr-8 text-[#4A3728] tracking-tighter">
          Your Den
        </h1>
      </div>

      {/* Isometric Garden View Section */}
      <div className="flex-1 flex items-center justify-center p-4">
        <motion.div 
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-full max-w-sm aspect-square flex items-center justify-center"
        >
          {/* Main Garden Image */}
          <img 
            src="/den-bg.png" 
            alt="Isometric Garden"
            className="w-full h-full object-contain drop-shadow-2xl" 
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/400?text=Isometric+Garden+Image";
            }}
          />
          
          {/* User Tag - Matches your Figma perfectly */}
          <div className="absolute top-[45%] left-[48%] bg-[#4A3728] text-[#EBE6D3] text-[10px] px-3 py-0.5 rounded-full border border-white/20 font-bold uppercase shadow-sm">
            User
          </div>
        </motion.div>
      </div>

      {/* Decoration Tray Section */}
      <div className="bg-[#6D4C3D] p-6 rounded-t-[40px] border-t-4 border-black/10 shadow-[0_-10px_20px_rgba(0,0,0,0.1)]">
        <h2 className="text-[#EBE6D3] text-2xl font-bold mb-4 italic opacity-90">
          Decorate:
        </h2>
        
        {/* Item Grid - 3 rows as seen in your screenshot */}
        <div className="grid grid-cols-7 gap-2 overflow-y-auto max-h-48 pr-2 custom-scrollbar">
          {items.map((_, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="aspect-square bg-[#EBE6D3]/20 rounded-md border border-white/10 flex items-center justify-center cursor-pointer p-1 shadow-inner"
            >
              <img 
                src={`/item-${(i % 12) + 1}.png`} 
                className="w-full h-full object-contain"
                onError={(e) => e.target.style.opacity = 0} 
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}