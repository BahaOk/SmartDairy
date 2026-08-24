const STORAGE_KEY = 'smart_diary_entries';

const initialData = [
  {
    id: '1',
    title: 'Yeni Projeye Başladım',
    content: 'React ve Tailwind kullanarak akıllı günlük uygulamamı geliştirmeye başladım.',
    mood: 'Mutlu',
    date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
  }
];

export const getStoredDiaries = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    return initialData;
  }
  return JSON.parse(data);
};

export const saveDiaries = (diaries) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(diaries));
};