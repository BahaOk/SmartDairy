import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import DiaryForm from './components/DiaryForm';
import DiaryCard from './components/DiaryCard';
import { getStoredDiaries, saveDiaries } from './utils/storage';
import { Search, Sparkles, Compass } from 'lucide-react';

export default function App() {
  const [diaries, setDiaries] = useState([]);
  const [editingDiary, setEditingDiary] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMood, setSelectedMood] = useState('Tümü');

  useEffect(() => {
    setDiaries(getStoredDiaries());
  }, []);

  const handleAddDiary = (newDiary) => {
    const updated = [newDiary, ...diaries];
    setDiaries(updated);
    saveDiaries(updated);
  };

  const handleUpdateDiary = (updatedDiary) => {
    const updated = diaries.map((item) => (item.id === updatedDiary.id ? updatedDiary : item));
    setDiaries(updated);
    saveDiaries(updated);
    setEditingDiary(null);
  };

  const handleDeleteDiary = (id) => {
    if (window.confirm('Bu anıyı silmek istediğinize emin misiniz?')) {
      const updated = diaries.filter((item) => item.id !== id);
      setDiaries(updated);
      saveDiaries(updated);
      if (editingDiary && editingDiary.id === id) setEditingDiary(null);
    }
  };

  const filteredDiaries = diaries.filter((diary) => {
    const matchesSearch =
      diary.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      diary.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMood = selectedMood === 'Tümü' || diary.mood === selectedMood;
    return matchesSearch && matchesMood;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      <Navbar totalEntries={diaries.length} />

      <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 flex-1">
        {/* Canlı Hero Banner */}
        <div className="relative overflow-hidden mb-8 rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/20 shadow-2xl">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 -mb-8 w-64 h-64 bg-fuchsia-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold tracking-wide mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Akıllı Zihin Akışı
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Fikirlerini & Anılarını Aydınlat
              </h2>
              <p className="text-slate-400 text-sm mt-1.5 max-w-md leading-relaxed">
                Her gün yeni bir adım. Zihnindekileri dök, ruh halini takip et ve gelişimini izle.
              </p>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-slate-800 text-xs font-semibold text-slate-300 self-start sm:self-auto">
              <Compass className="w-4 h-4 text-cyan-400" />
              <span>Yerel & Güvenli</span>
            </div>
          </div>
        </div>

        {/* Ekle / Güncelle Formu */}
        <DiaryForm
          onAdd={handleAddDiary}
          onUpdate={handleUpdateDiary}
          editingDiary={editingDiary}
          onCancelEdit={() => setEditingDiary(null)}
        />

        {/* Arama & Filtreleme */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Günlüklerde ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {['Tümü', 'Mutlu', 'Düşünceli', 'Yorgun', 'Heyecanlı', 'Sakin'].map((mood) => (
              <button
                key={mood}
                onClick={() => setSelectedMood(mood)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedMood === mood
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20 scale-105'
                    : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
                }`}
              >
                {mood}
              </button>
            ))}
          </div>
        </div>

        {/* Kartlar Listesi */}
        {filteredDiaries.length === 0 ? (
          <div className="text-center py-16 px-4 bg-slate-900/40 rounded-3xl border border-slate-800/80 border-dashed">
            <div className="w-12 h-12 rounded-2xl bg-slate-800 text-slate-500 mx-auto flex items-center justify-center mb-3">
              <Search className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-300 text-sm">Girdi bulunamadı</h4>
            <p className="text-slate-500 text-xs mt-1">Arama kelimeni değiştirebilir veya yeni bir not ekleyebilirsin.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredDiaries.map((diary) => (
              <DiaryCard
                key={diary.id}
                diary={diary}
                onDelete={handleDeleteDiary}
                onEdit={(item) => {
                  setEditingDiary(item);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}