import React from 'react';
import { Calendar, Trash2, Edit3 } from 'lucide-react';

const MOOD_CONFIG = {
  'Mutlu': { emoji: '😊', badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' },
  'Düşünceli': { emoji: '🤔', badge: 'bg-blue-500/10 text-blue-300 border-blue-500/30' },
  'Yorgun': { emoji: '😴', badge: 'bg-purple-500/10 text-purple-300 border-purple-500/30' },
  'Heyecanlı': { emoji: '🚀', badge: 'bg-amber-500/10 text-amber-300 border-amber-500/30' },
  'Sakin': { emoji: '🌿', badge: 'bg-teal-500/10 text-teal-300 border-teal-500/30' }
};

export default function DiaryCard({ diary, onDelete, onEdit }) {
  const currentMood = MOOD_CONFIG[diary.mood] || { emoji: '📝', badge: 'bg-slate-800 text-slate-300 border-slate-700' };

  return (
    <div className="group bg-slate-900/60 backdrop-blur-md rounded-3xl p-6 border border-slate-800/80 shadow-lg hover:shadow-cyan-500/5 hover:border-slate-700 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
      <div>
        <div className="flex items-start justify-between gap-2 mb-4">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold ${currentMood.badge}`}>
            <span className="text-sm">{currentMood.emoji}</span>
            <span>{diary.mood}</span>
          </div>

          <div className="flex items-center gap-1.5 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(diary)}
              className="p-2 text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 rounded-xl border border-transparent hover:border-amber-500/20 transition-all cursor-pointer"
              title="Düzenle"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(diary.id)}
              className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl border border-transparent hover:border-rose-500/20 transition-all cursor-pointer"
              title="Sil"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <h3 className="font-bold text-white text-lg leading-snug mb-2 group-hover:text-cyan-400 transition-colors">
          {diary.title}
        </h3>

        <p className="text-slate-300 text-sm whitespace-pre-wrap leading-relaxed">
          {diary.content}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-slate-500" />
          <span>{diary.date}</span>
        </div>
      </div>
    </div>
  );
}