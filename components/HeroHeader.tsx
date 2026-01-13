import React from 'react';
import { Zap } from 'lucide-react';

export const HeroHeader: React.FC = () => {
  return (
    <header className="w-full py-12 flex flex-col items-center justify-center text-center space-y-4">
      <div className="flex items-center space-x-2 animate-pulse">
        <Zap className="w-8 h-8 text-yellow-400 fill-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" />
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-yellow-400 drop-shadow-[0_2px_10px_rgba(168,85,247,0.5)]">
          Beastify
        </h1>
        <Zap className="w-8 h-8 text-yellow-400 fill-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" />
      </div>
      <p className="text-slate-400 text-sm md:text-base font-medium max-w-lg leading-relaxed">
        Turn your ideas into viral, high-CTR, MrBeast-style thumbnails instantly with <span className="text-cyan-400 font-bold drop-shadow-sm">Gemini 3 Pro</span>.
      </p>
    </header>
  );
};