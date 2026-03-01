import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// IMPORT YOUR PAGES
import Home from './pages/Home';
import Den from './pages/Den';
import Study from './pages/Study';
import Feed from './pages/Feed';
import Messages from './pages/Messages';
import Profile from './pages/Profile';

export default function App() {
  const [page, setPage] = useState('home');

  return (
    <div className="flex justify-center bg-[#1a1a1a] min-h-screen items-center p-4">
      {/* Phone Frame */}
      <div className="w-full max-w-md bg-[#EBE6D3] h-[850px] shadow-2xl relative overflow-hidden border-[8px] border-[#4A3728] rounded-[40px]">
        <AnimatePresence mode="wait">
          {page === 'home' && (
            <motion.div key="h" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full">
              <Home setPage={setPage} />
            </motion.div>
          )}
          {page === 'gotoden' && (
            <motion.div key="d" initial={{ x: 300 }} animate={{ x: 0 }} exit={{ x: -300 }} className="h-full">
              <Den setPage={setPage} />
            </motion.div>
          )}
          {page === 'study' && (
            <motion.div key="s" initial={{ x: 300 }} animate={{ x: 0 }} exit={{ x: -300 }} className="h-full">
              <Study setPage={setPage} />
            </motion.div>
          )}
          {page === 'feed' && (
            <motion.div key="f" initial={{ x: 300 }} animate={{ x: 0 }} exit={{ x: -300 }} className="h-full">
              <Feed setPage={setPage} />
            </motion.div>
          )}
          {page === 'messages' && (
            <motion.div key="m" initial={{ x: 300 }} animate={{ x: 0 }} exit={{ x: -300 }} className="h-full">
              <Messages setPage={setPage} />
            </motion.div>
          )}
          {page === 'profile' && (
            <motion.div key="p" initial={{ x: 300 }} animate={{ x: 0 }} exit={{ x: -300 }} className="h-full">
              <Profile setPage={setPage} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}