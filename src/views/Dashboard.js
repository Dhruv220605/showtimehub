import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Target, Zap, Clock, Trophy, CheckCircle2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '../utils/cn';

const data = [
  { name: 'Mon', xp: 120 },
  { name: 'Tue', xp: 250 },
  { name: 'Wed', xp: 180 },
  { name: 'Thu', xp: 300 },
  { name: 'Fri', xp: 450 },
  { name: 'Sat', xp: 200 },
  { name: 'Sun', xp: 500 },
];

const StatCard = ({ title, value, icon: Icon, colorClass }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className={cn("bg-slate-900/80 border border-slate-800/60 rounded-xl p-5 backdrop-blur-sm relative overflow-hidden group")}
  >
    <div className={cn("absolute -right-6 -top-6 w-24 h-24 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity", colorClass)}></div>
    <div className="flex items-start justify-between">
      <div>
        <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-100">{value}</h3>
      </div>
      <div className={cn("p-2 rounded-lg bg-slate-800", colorClass.replace('bg-', 'text-'))}>
        <Icon className="w-5 h-5" />
      </div>
    </div>
  </motion.div>
);

const QuestItem = ({ title, progress, total, reward }) => (
  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/30 border border-slate-700/30 hover:border-primary-500/30 transition-colors">
    <div className="flex items-center gap-3">
      <div className={cn(
        "w-10 h-10 rounded-full flex items-center justify-center",
        progress >= total ? "bg-green-500/20 text-green-400" : "bg-slate-800 text-slate-400"
      )}>
        <Target className="w-5 h-5" />
      </div>
      <div>
        <h4 className="text-sm font-semibold text-slate-200">{title}</h4>
        <div className="w-32 h-1.5 bg-slate-800 rounded-full mt-1.5 overflow-hidden">
          <div
            className="h-full bg-primary-500"
            style={{ width: `${(progress / total) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
    <div className="text-right">
      <span className="text-xs font-bold text-primary-400">+{reward} XP</span>
      <div className="text-xs text-slate-500 mt-0.5">{progress}/{total}</div>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-100">Welcome Back, Hunter</h2>
          <p className="text-slate-400 text-sm mt-1">Your journey to Placement Ready continues.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total XP" value="12,450" icon={Zap} colorClass="bg-yellow-500" />
        <StatCard title="Problems Solved" value="142" icon={Code2} colorClass="bg-blue-500" />
        <StatCard title="Hours Studied" value="48.5" icon={Clock} colorClass="bg-green-500" />
        <StatCard title="Achievements" value="12" icon={Trophy} colorClass="bg-pink-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800/60 rounded-xl p-6 backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-slate-100 mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary-400" />
            Learning Velocity
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '0.5rem' }}
                  itemStyle={{ color: '#8b5cf6' }}
                />
                <Line
                  type="monotone"
                  dataKey="xp"
                  stroke="#8b5cf6"
                  strokeWidth={3}
                  dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800/60 rounded-xl p-6 backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-orange-400" />
            Daily Quests
          </h3>
          <div className="space-y-3">
            <QuestItem title="Solve 3 Problems" progress={2} total={3} reward={150} />
            <QuestItem title="Study 30 Minutes" progress={30} total={30} reward={100} />
            <QuestItem title="Complete 1 Lesson" progress={0} total={1} reward={50} />
          </div>

          <div className="mt-6 p-4 rounded-lg bg-gradient-to-br from-primary-900/40 to-pink-900/20 border border-primary-500/20">
            <h4 className="text-sm font-bold text-slate-200 mb-2">Weekly Goal</h4>
            <div className="flex justify-between items-end">
              <span className="text-xs text-slate-400">Complete Array Module</span>
              <span className="text-sm font-bold text-pink-400">80%</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary-500 to-pink-500" style={{ width: '80%' }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/80 border border-slate-800/60 rounded-xl p-6 backdrop-blur-sm">
         <h3 className="text-lg font-semibold text-slate-100 mb-4">Recent Activity</h3>
         <div className="space-y-4">
           <div className="flex items-center gap-4">
             <div className="w-10 h-10 rounded-full bg-green-900/30 text-green-400 flex items-center justify-center">
               <CheckCircle2 className="w-5 h-5" />
             </div>
             <div>
               <p className="text-sm font-medium text-slate-200">Solved Two Sum</p>
               <p className="text-xs text-slate-500">2 hours ago • Array • Easy</p>
             </div>
             <div className="ml-auto text-sm font-bold text-green-400">+150 XP</div>
           </div>
           <div className="flex items-center gap-4">
             <div className="w-10 h-10 rounded-full bg-blue-900/30 text-blue-400 flex items-center justify-center">
               <Code2 className="w-5 h-5" />
             </div>
             <div>
               <p className="text-sm font-medium text-slate-200">Completed Lesson: Time Complexity</p>
               <p className="text-xs text-slate-500">5 hours ago • Basics</p>
             </div>
             <div className="ml-auto text-sm font-bold text-blue-400">+50 XP</div>
           </div>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
