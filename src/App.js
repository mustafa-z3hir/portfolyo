import React from 'react';
import Oneko from './components/Oneko';     // Kedi bileşeni
import Wolf from './components/Wolf';       // Yeni Kurt bileşeni
import Terminal from './components/Terminal'; 
import { motion } from 'framer-motion';     

function App() {
  const projects = [
    { n: "AniVerse", d: "Anime Streaming System", t: "Go, Fiber, Redis" },
    { n: "LogiTrack", d: "Inventory Management System", t: "React, GORM" },
    { n: "Bozkurt AI", d: "Gemini AI Assistant Interface", t: "Flask, Gemini API" }
  ];

  return (
    <div className="p-10 md:p-24 max-w-5xl mx-auto min-h-screen relative overflow-hidden">
      {/* Karakterlerimizi ekledik */}
      <Oneko /> 
      <Wolf /> 

      <header className="mb-16">
        <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase">MUSTAFA IŞIK</h1>
        <p className="text-z3hir-green font-mono mt-2 underline decoration-wavy decoration-zinc-800 tracking-widest uppercase">
          Full-Stack Developer Candidate
        </p>
      </header>

      <div className="mb-20">
        <Terminal />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.02, borderColor: '#00ff41' }}
            className="p-8 border border-zinc-900 bg-zinc-900/30 rounded-2xl transition-all cursor-pointer group"
          >
            <h3 className="text-xl font-bold text-white group-hover:text-z3hir-green transition-colors uppercase">{p.n}</h3>
            <p className="text-zinc-500 text-xs mt-2 font-mono">{p.d}</p>
            <div className="mt-6 text-[10px] font-mono text-z3hir-green bg-green-950/20 w-fit px-2 py-1 rounded uppercase tracking-tighter">
              {p.t}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default App;