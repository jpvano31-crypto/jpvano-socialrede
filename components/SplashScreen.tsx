
import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white">
      <div className="relative animate-bounce">
        <div className="w-24 h-24 bg-black rounded-[28px] rotate-12 flex items-center justify-center shadow-2xl">
          <span className="text-white text-4xl font-black -rotate-12 tracking-tighter">JP</span>
        </div>
      </div>
      <div className="mt-8 text-center">
        <h1 className="text-3xl font-black tracking-tighter text-black uppercase">JPVano</h1>
        <p className="text-gray-400 text-xs mt-1 font-bold tracking-widest animate-pulse">EST. 2025</p>
      </div>
      <div className="absolute bottom-12 flex flex-col items-center">
        <p className="text-[10px] text-gray-300 font-black tracking-[0.3em] uppercase">VANO LABS</p>
      </div>
    </div>
  );
};

export default SplashScreen;
