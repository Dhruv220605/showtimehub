import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock, Play, ShieldAlert, Swords } from 'lucide-react';
import { cn } from '../utils/cn';

const modules = [
  { id: 1, title: 'Arrays', status: 'completed', problems: 15 },
  { id: 2, title: 'Strings', status: 'in-progress', problems: 10, progress: 60 },
  { id: 3, title: 'Hashing', status: 'locked', problems: 12 },
  { id: 4, title: 'Binary Search', status: 'locked', problems: 8 },
  { id: 5, title: 'Linked Lists', status: 'locked', problems: 14 },
];

const ModuleCard = ({ module, index }) => {
  const isCompleted = module.status === 'completed';
  const isInProgress = module.status === 'in-progress';
  const isLocked = module.status === 'locked';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        "relative flex items-center p-4 rounded-xl border transition-all duration-300",
        isCompleted ? "bg-slate-900/50 border-green-500/30" :
        isInProgress ? "bg-primary-900/20 border-primary-500/50 aura-glow" :
        "bg-slate-900/30 border-slate-800/50 opacity-70 grayscale"
      )}
    >
      <div className={cn(
        "w-12 h-12 rounded-full flex items-center justify-center shrink-0 mr-4",
        isCompleted ? "bg-green-500/20 text-green-400" :
        isInProgress ? "bg-primary-500/20 text-primary-400" :
        "bg-slate-800 text-slate-500"
      )}>
        {isCompleted && <CheckCircle2 className="w-6 h-6" />}
        {isInProgress && <Play className="w-6 h-6 ml-1" />}
        {isLocked && <Lock className="w-5 h-5" />}
      </div>

      <div className="flex-1">
        <h3 className={cn(
          "text-lg font-bold",
          isCompleted ? "text-slate-200" :
          isInProgress ? "text-primary-300" : "text-slate-500"
        )}>
          {index + 1}. {module.title}
        </h3>
        <p className="text-xs text-slate-400 mt-1">{module.problems} Problems</p>

        {isInProgress && (
          <div className="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${module.progress}%` }}
              className="h-full bg-primary-500"
            ></motion.div>
          </div>
        )}
      </div>

      {isInProgress && (
        <button className="ml-4 px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white text-sm font-bold rounded-lg transition-colors shadow-[0_0_15px_rgba(139,92,246,0.3)]">
          Continue
        </button>
      )}
    </motion.div>
  );
};

const Roadmap = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      <div className="text-center space-y-2 mb-10">
        <h2 className="text-3xl font-black tracking-tight text-gradient uppercase">DSA Campaign</h2>
        <p className="text-slate-400">Master the data structures to conquer the placement interviews.</p>
      </div>

      <div className="space-y-6 relative">
        {/* Connecting Line */}
        <div className="absolute left-[2.25rem] top-10 bottom-10 w-0.5 bg-slate-800/50 z-0"></div>

        {modules.map((module, index) => (
          <ModuleCard key={module.id} module={module} index={index} />
        ))}

        {/* Boss Battle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="relative flex flex-col items-center p-8 rounded-xl border border-red-500/30 bg-red-950/20 overflow-hidden mt-12"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/20 via-transparent to-transparent opacity-50"></div>
          <Swords className="w-12 h-12 text-red-500 mb-4 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" />
          <h3 className="text-xl font-black text-red-400 uppercase tracking-widest mb-2">Boss Battle: The Array Guardian</h3>
          <p className="text-slate-400 text-sm text-center mb-6">Test your mastery of Arrays, Strings, and Hashing in this timed survival challenge.</p>
          <button className="px-8 py-3 bg-red-600/50 text-red-200 border border-red-500/50 hover:bg-red-600 hover:text-white font-bold rounded-lg transition-all flex items-center gap-2 cursor-not-allowed opacity-50">
            <Lock className="w-4 h-4" /> Locked
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Roadmap;
