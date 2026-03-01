import { motion } from 'framer-motion';

export default function Home({ setPage }) {
  const menuItems = ['Den', 'Study', 'Feed', 'Profile'];

  return (
    <div className="flex flex-col items-center justify-between h-full py-10 px-6 relative">
      {/* Title Area */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mt-10 p-6 border-2 border-black rounded-full bg-white/10 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
      >
        <img src="/logo.png" alt="Canopy" className="h-16 object-contain" />
      </motion.div>

      {/* Navigation Buttons */}
      <div className="flex flex-col gap-6 w-full max-w-[280px] z-10">
        {menuItems.map((item, i) => (
          <motion.button
            key={item}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.05, backgroundColor: '#5A3E32' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setPage(item.toLowerCase().replace(/ /g, ''))}
            className="bg-[#6D4C3D] text-[#EBE6D3] py-4 text-2xl font-pixel border-b-4 border-r-4 border-black/40 shadow-lg"
          >
            {item}
          </motion.button>
        ))}
      </div>

      {/* Pixel Grass Footer */}
      <div className="absolute bottom-0 w-full h-20 overflow-hidden flex">
        {[...Array(6)].map((_, i) => (
          <img key={i} src="/grass-pixel.png" className="h-full object-contain" />
        ))}
      </div>
    </div>
  );
}