import React, { useState, useEffect } from 'react';
import { PlusCircle, Edit3, X, Sparkles, Send } from 'lucide-react';

const MOODS = [
  { label: 'Mutlu', emoji: '😊', active: 'bg-emerald-500/20 border-emerald-500 text-emerald-300 ring-2 ring-emerald-500/30' },
  { label: 'Düşünceli', emoji: '🤔', active: 'bg-blue-500/20 border-blue-500 text-blue-300 ring-2 ring-blue-500/30' },
  { label: 'Yorgun', emoji: '😴', active: 'bg-purple-500/20 border-purple-500 text-purple-300 ring-2 ring-purple-500/30' },
  { label: 'Heyecanlı', emoji: '🚀', active: 'bg-amber-500/20 border-amber-500 text-amber-300 ring-2 ring-amber-500/30' },
  { label: 'Sakin', emoji: '🌿', active: 'bg-teal-500/20 border-teal-500 text-teal-300 ring-2 ring-teal-500/30' }
];

export default function DiaryForm({ onAdd, onUpdate, editingDiary, onCancelEdit }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('Mutlu');

  useEffect(() => {
    if (editingDiary) {
      setTitle(editingDiary.title);
      setContent(editingDiary.content);
      setMood(editingDiary.mood);
    } else {
      setTitle('');
      setContent('');
      setMood('Mutlu');
    }
  }, [editingDiary]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    if (editingDiary) {
      onUpdate({ ...editingDiary, title, content, mood });
    } else {
      onAdd({
        id: Date.now().toString(),
        title,
        content,
        mood,
        date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })
      });
    }

    setTitle('');
    setContent('');
    setMood('Mutlu');
  };

  return (
    <div className={`rounded-3xl p-6 sm:p-7 border backdrop-blur-xl transition-all duration-300 mb-8 shadow-xl ${
      editingDiary
        ? 'bg-amber-950/20 border-amber-500/40 ring-1 ring-amber-500/20'
        : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700/80'
    }`}>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-bold text-white flex items-center gap-2.5">
          {editingDiary ? (
            <>
              <span className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Edit3 className="w-4 h-4" />
              </span>
              <span>Girdiyi Güncelle</span>
            </>
          ) : (
            <>
              <span className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Sparkles className="w-4 h-4" />
              </span>
              <span>Yeni Düşünce Kaydet</span>
            </>
          )}
        </h2>
        {editingDiary && (
          <button
            onClick={onCancelEdit}
            className="text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" /> İptal Et
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Bugünün ana fikri veya başlığı..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl bg-slate-950/60 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 text-sm font-medium transition-all"
            required
          />
        </div>

        <div>
          <textarea
            placeholder="Aklından neler geçiyor? Neler öğrendin, neler hissettin?..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 rounded-2xl bg-slate-950/60 border border-slate-800 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 text-sm leading-relaxed transition-all resize-none"
            required
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Ruh Hali:</span>
            <div className="flex gap-2">
              {MOODS.map((item) => (
                <button
                  type="button"
                  key={item.label}
                  onClick={() => setMood(item.label)}
                  className={`px-3 py-1.5 text-xs rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
                    mood === item.label
                      ? item.active
                      : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  <span className="text-sm">{item.emoji}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className={`px-6 py-2.5 rounded-2xl text-white text-sm font-bold transition-all shadow-lg active:scale-95 cursor-pointer flex items-center justify-center gap-2 ${
              editingDiary
                ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:opacity-95 shadow-orange-500/20'
                : 'bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 hover:shadow-indigo-500/30 hover:opacity-95 shadow-indigo-500/20'
            }`}
          >
            {editingDiary ? <Edit3 className="w-4 h-4" /> : <Send className="w-4 h-4" />}
            <span>{editingDiary ? 'Güncellemeyi Kaydet' : 'Günlüğe Ekle'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}