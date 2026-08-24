import React from 'react';
import { BookOpen, Sparkles, Flame } from 'lucide-react';

export default function Navbar({ totalEntries }) {
  return (
    <header className="bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/80 sticky top-0 z-30 transition-all">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-fuchsia-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 ring-1 ring-white/20">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-white text-base tracking-tight flex items-center gap-2">
              Smart Diary
            </h1>
            <p className="text-xs text-slate-400 font-medium">Kişisel Zihin & Düşünce Alanı</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 pr-3 border-r border-slate-800">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>Aktif Günlük</span>
          </div>
          <span className="text-xs font-bold bg-slate-800 text-cyan-400 px-3.5 py-1.5 rounded-xl border border-slate-700/60 shadow-inner">
            <b className="text-white">{totalEntries}</b> Anı
          </span>
        </div>
      </div>
    </header>
  );
}