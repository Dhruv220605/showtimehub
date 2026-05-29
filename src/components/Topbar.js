import React from 'react';
import { Flame, Star, Bell } from 'lucide-react';
import { motion } from 'framer-motion';

const Topbar = () => {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-md z-20 sticky top-0">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold text-slate-200">Level <span className="text-primary-400">1</span></h1>

        <div className="ml-6 flex items-center w-64 bg-slate-900 rounded-full h-3 border border-slate-700/50 overflow-hidden relative">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "25%" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-primary-600 to-pink-500 relative"
          >
             <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
          </motion.div>
        </div>
        <span className="ml-3 text-xs text-slate-400 font-mono">250 / 1000 XP</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center bg-orange-950/30 border border-orange-500/20 px-3 py-1.5 rounded-lg text-orange-400 group cursor-pointer hover:bg-orange-950/50 transition-colors">
          <Flame className="h-4 w-4 mr-1.5 group-hover:animate-pulse" />
          <span className="font-bold text-sm">0 Day Streak</span>
        </div>

        <div className="flex items-center bg-blue-950/30 border border-blue-500/20 px-3 py-1.5 rounded-lg text-blue-400 group cursor-pointer hover:bg-blue-950/50 transition-colors">
          <Star className="h-4 w-4 mr-1.5" />
          <span className="font-bold text-sm">Rank: Bronze</span>
        </div>

        <button className="h-9 w-9 flex items-center justify-center rounded-full hover:bg-slate-800 text-slate-400 transition-colors relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2.5 h-2 w-2 bg-pink-500 rounded-full animate-ping"></span>
          <span className="absolute top-2 right-2.5 h-2 w-2 bg-pink-500 rounded-full"></span>
        </button>
      </div>
    </header>
  );
};

export default Topbar;
