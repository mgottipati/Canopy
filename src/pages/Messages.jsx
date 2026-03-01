import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export default function Messages({ setPage }) {
  const contacts = [
    { name: "Alex", status: "1 new message", unread: true },
    { name: "Sam", status: "1 new message", unread: true },
    { name: "Jordan", status: "Past Messages in the chat", unread: false },
    { name: "Taylor", status: "Past Messages in the chat", unread: false },
    { name: "Casey", status: "Past Messages in the chat", unread: false },
  ];

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex items-center mb-8">
        <button onClick={() => setPage('feed')} className="p-2">
            <ArrowLeft size={32} />
        </button>
        <div className="bg-[#6D4C3D] px-8 py-2 rounded-sm border-2 border-black/10 mx-auto">
          <h2 className="text-[#EBE6D3] font-bold uppercase tracking-widest">Messages</h2>
        </div>
      </div>

      <div className="space-y-3 overflow-y-auto pr-1">
        {contacts.map((contact, i) => (
          <motion.div 
            key={i} 
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-between p-4 bg-white/40 rounded-lg border-2 border-[#6D4C3D]/10 hover:bg-white/60 cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full border-2 border-[#6D4C3D] bg-[#D9CDB8]" />
              <div>
                <p className="font-bold text-[#4A3728] text-lg leading-none mb-1">{contact.name}</p>
                <p className="text-xs opacity-60 italic">{contact.status}</p>
              </div>
            </div>
            {contact.unread && <div className="w-3 h-3 bg-[#8B4513] rounded-full shadow-sm" />}
          </motion.div>
        ))}
      </div>
    </div>
  );
}