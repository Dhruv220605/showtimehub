import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  Code2,
  Target,
  Trophy,
  Swords,
  BookOpen
} from 'lucide-react';
import { cn } from '../utils/cn';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Roadmap', path: '/roadmap', icon: Map },
    { name: 'Challenges', path: '/challenges', icon: Swords },
    { name: 'Learning', path: '/learning', icon: BookOpen },
    { name: 'Achievements', path: '/achievements', icon: Trophy },
    { name: 'Placement Mode', path: '/placement', icon: Target },
  ];

  return (
    <aside className="w-64 flex-shrink-0 border-r border-slate-800/60 bg-slate-950/80 backdrop-blur-md flex flex-col h-full">
      <div className="h-16 flex items-center px-6 border-b border-slate-800/60">
        <Code2 className="h-8 w-8 text-primary-500 mr-3" />
        <span className="text-xl font-bold tracking-wider text-gradient">DSA QUEST</span>
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1 overflow-y-auto">
        <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2 mt-4 px-2">Menu</div>
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center px-4 py-3 rounded-lg transition-all duration-200 group",
              isActive
                ? "bg-primary-900/40 text-primary-400 border border-primary-500/30 aura-glow"
                : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
            )}
          >
            <item.icon className={cn("h-5 w-5 mr-3 transition-colors duration-200")} />
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-slate-800/60">
        <div className="flex items-center bg-slate-900/50 p-3 rounded-lg border border-slate-800">
          <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center border border-primary-500/50 mr-3">
             <span className="text-sm font-bold text-primary-400">NP</span>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-200">User</div>
            <div className="text-xs text-primary-400">Novice Programmer</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
