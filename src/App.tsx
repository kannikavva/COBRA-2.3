import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col items-center justify-center relative overflow-hidden font-mono">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-neon-cyan opacity-5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-neon-pink opacity-5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Retro Grid Background */}
      <div 
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundSize: '40px 40px',
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          transform: 'perspective(500px) rotateX(60deg) scale(2.5) translateY(20%)',
          transformOrigin: 'bottom center'
        }}
      ></div>

      <div className="z-10 w-full max-w-5xl px-4 flex flex-col items-center gap-12 py-12">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 drop-shadow-[0_0_15px_rgba(255,0,255,0.5)] mb-4 text-center uppercase">
          Neon <span className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,1)]">Snake</span>
        </h1>
        
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 w-full">
          <SnakeGame />
          <MusicPlayer />
        </div>
      </div>
      
      {/* Footer decorative edge */}
      <div className="w-full h-1 bg-gradient-to-r from-neon-cyan via-neon-pink to-neon-cyan absolute bottom-0 shadow-[0_0_20px_rgba(255,0,255,1)]"></div>
    </div>
  );
}
