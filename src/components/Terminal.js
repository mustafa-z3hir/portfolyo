import React, { useState } from 'react';

const Terminal = () => {
  const [history, setHistory] = useState([{ t: 'sys', c: 'Z3hir OS v1.0.0 başlatıldı. "help" yazın.' }]);
  const [input, setInput] = useState('');

  const cmds = {
    help: "Komutlar: projects, about, clear, github",
    about: "Mustafa Işık: Full-Stack Developer.",
    projects: "AniVerse, LogiTrack, Bozkurt AI. (Detaylar aşağıda mevcut)",
    github: "github.com/z3hir-mstf",
  };

  const exec = (e) => {
    if (e.key === 'Enter') {
      const val = input.toLowerCase().trim();
      if (val === 'clear') setHistory([]);
      else setHistory([...history, { t: 'usr', c: `> ${val}` }, { t: 'sys', c: cmds[val] || 'Hata: Komut bulunamadı.' }]);
      setInput('');
    }
  };

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 p-4 font-mono text-xs rounded-lg h-48 overflow-y-auto shadow-2xl backdrop-blur-md">
      {history.map((h, i) => (
        <div key={i} className={h.t === 'sys' ? 'text-z3hir-green' : 'text-zinc-400'}>{h.c}</div>
      ))}
      <div className="flex mt-2">
        <span className="text-z3hir-green mr-2">z3hir@mustafa:~$</span>
        <input className="bg-transparent outline-none flex-1 text-white" value={input} onChange={e => setInput(e.target.value)} onKeyDown={exec} autoFocus />
      </div>
    </div>
  );
};
export default Terminal;