import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import ParticleBackground from './ParticleBackground';

const Layout = ({ children }) => {
  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans relative">
      <ParticleBackground />
      <div className="z-10 flex w-full h-full">
        <Sidebar />
        <div className="flex flex-col flex-1 w-full overflow-hidden">
          <Topbar />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-950/50 p-6 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;
