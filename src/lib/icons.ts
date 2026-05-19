export interface HabitIconEntry {
  name: string;
  source: 'material' | 'ionicon';
  labelTr: string;
  labelEn: string;
}

export interface IconCategory {
  key: string;
  labelTr: string;
  labelEn: string;
  icons: HabitIconEntry[];
}

export const ICON_CATEGORIES: IconCategory[] = [
  {
    key: 'health_fitness',
    labelTr: 'Sağlık & Fitness',
    labelEn: 'Health & Fitness',
    icons: [
      {name: 'fitness-center', source: 'material', labelTr: 'Fitness', labelEn: 'Fitness'},
      {name: 'directions-run', source: 'material', labelTr: 'Koşu', labelEn: 'Running'},
      {name: 'directions-walk', source: 'material', labelTr: 'Yürüyüş', labelEn: 'Walking'},
      {name: 'directions-bike', source: 'material', labelTr: 'Bisiklet', labelEn: 'Cycling'},
      {name: 'pool', source: 'material', labelTr: 'Yüzme', labelEn: 'Swimming'},
      {name: 'sports-martial-arts', source: 'material', labelTr: 'Dövüş Sanatları', labelEn: 'Martial Arts'},
      {name: 'self-improvement', source: 'material', labelTr: 'Kişisel Gelişim', labelEn: 'Self Improvement'},
      {name: 'spa', source: 'material', labelTr: 'Spa', labelEn: 'Spa'},
      {name: 'favorite', source: 'material', labelTr: 'Favori', labelEn: 'Favorite'},
      {name: 'monitor-heart', source: 'material', labelTr: 'Kalp Atışı', labelEn: 'Heart Rate'},
      {name: 'water-drop', source: 'material', labelTr: 'Su', labelEn: 'Water'},
    ],
  },
  {
    key: 'food_drink',
    labelTr: 'Yiyecek & İçecek',
    labelEn: 'Food & Drink',
    icons: [
      {name: 'restaurant', source: 'material', labelTr: 'Restoran', labelEn: 'Restaurant'},
      {name: 'local-cafe', source: 'material', labelTr: 'Kafe', labelEn: 'Cafe'},
      {name: 'local-bar', source: 'material', labelTr: 'Bar', labelEn: 'Bar'},
      {name: 'lunch-dining', source: 'material', labelTr: 'Yemek', labelEn: 'Dining'},
      {name: 'icecream', source: 'material', labelTr: 'Dondurma', labelEn: 'Ice Cream'},
      {name: 'egg-alt', source: 'material', labelTr: 'Yumurta', labelEn: 'Egg'},
      {name: 'local-pizza', source: 'material', labelTr: 'Pizza', labelEn: 'Pizza'},
    ],
  },
  {
    key: 'education_work',
    labelTr: 'Eğitim & İş',
    labelEn: 'Education & Work',
    icons: [
      {name: 'school', source: 'material', labelTr: 'Okul', labelEn: 'School'},
      {name: 'auto-stories', source: 'material', labelTr: 'Kitap', labelEn: 'Book'},
      {name: 'menu-book', source: 'material', labelTr: 'Okuma', labelEn: 'Reading'},
      {name: 'edit-note', source: 'material', labelTr: 'Not', labelEn: 'Note'},
      {name: 'work', source: 'material', labelTr: 'İş', labelEn: 'Work'},
      {name: 'laptop', source: 'material', labelTr: 'Bilgisayar', labelEn: 'Laptop'},
      {name: 'code', source: 'material', labelTr: 'Kodlama', labelEn: 'Coding'},
      {name: 'science', source: 'material', labelTr: 'Bilim', labelEn: 'Science'},
      {name: 'psychology', source: 'material', labelTr: 'Psikoloji', labelEn: 'Psychology'},
      {name: 'translate', source: 'material', labelTr: 'Çeviri', labelEn: 'Translation'},
    ],
  },
  {
    key: 'arts_entertainment',
    labelTr: 'Sanat & Eğlence',
    labelEn: 'Arts & Entertainment',
    icons: [
      {name: 'music-note', source: 'material', labelTr: 'Müzik', labelEn: 'Music'},
      {name: 'headphones', source: 'material', labelTr: 'Kulaklık', labelEn: 'Headphones'},
      {name: 'piano', source: 'material', labelTr: 'Piyano', labelEn: 'Piano'},
      {name: 'movie', source: 'material', labelTr: 'Film', labelEn: 'Movie'},
      {name: 'videogame-asset', source: 'material', labelTr: 'Oyun', labelEn: 'Gaming'},
      {name: 'sports-esports', source: 'material', labelTr: 'E-Spor', labelEn: 'Esports'},
      {name: 'palette', source: 'material', labelTr: 'Palet', labelEn: 'Palette'},
      {name: 'brush', source: 'material', labelTr: 'Fırça', labelEn: 'Brush'},
      {name: 'photo-camera', source: 'material', labelTr: 'Fotoğraf', labelEn: 'Photography'},
    ],
  },
  {
    key: 'lifestyle_nature',
    labelTr: 'Yaşam & Doğa',
    labelEn: 'Lifestyle & Nature',
    icons: [
      {name: 'park', source: 'material', labelTr: 'Park', labelEn: 'Park'},
      {name: 'eco', source: 'material', labelTr: 'Doğa', labelEn: 'Nature'},
      {name: 'grass', source: 'material', labelTr: 'Çim', labelEn: 'Grass'},
      {name: 'pets', source: 'material', labelTr: 'Evcil Hayvan', labelEn: 'Pets'},
      {name: 'terrain', source: 'material', labelTr: 'Arazi', labelEn: 'Terrain'},
      {name: 'wb-sunny', source: 'material', labelTr: 'Güneş', labelEn: 'Sunny'},
      {name: 'bedtime', source: 'material', labelTr: 'Uyku', labelEn: 'Sleep'},
      {name: 'nights-stay', source: 'material', labelTr: 'Gece', labelEn: 'Night'},
      {name: 'mood', source: 'material', labelTr: 'Ruh Hali', labelEn: 'Mood'},
      {name: 'sentiment-satisfied', source: 'material', labelTr: 'Mutlu', labelEn: 'Happy'},
      {name: 'visibility', source: 'material', labelTr: 'Meditasyon', labelEn: 'Meditation'},
      {name: 'people', source: 'material', labelTr: 'İnsanlar', labelEn: 'People'},
      {name: 'call', source: 'material', labelTr: 'Arama', labelEn: 'Call'},
      {name: 'chat', source: 'material', labelTr: 'Sohbet', labelEn: 'Chat'},
      {name: 'mail', source: 'material', labelTr: 'E-posta', labelEn: 'Email'},
      {name: 'volunteer-activism', source: 'material', labelTr: 'Gönüllülük', labelEn: 'Volunteering'},
    ],
  },
  {
    key: 'productivity_misc',
    labelTr: 'Üretkenlik & Diğer',
    labelEn: 'Productivity & Other',
    icons: [
      {name: 'timer', source: 'material', labelTr: 'Zamanlayıcı', labelEn: 'Timer'},
      {name: 'alarm', source: 'material', labelTr: 'Alarm', labelEn: 'Alarm'},
      {name: 'checklist', source: 'material', labelTr: 'Kontrol Listesi', labelEn: 'Checklist'},
      {name: 'task-alt', source: 'material', labelTr: 'Görev', labelEn: 'Task'},
      {name: 'savings', source: 'material', labelTr: 'Birikim', labelEn: 'Savings'},
      {name: 'account-balance-wallet', source: 'material', labelTr: 'Cüzdan', labelEn: 'Wallet'},
      {name: 'star', source: 'material', labelTr: 'Yıldız', labelEn: 'Star'},
      {name: 'bolt', source: 'material', labelTr: 'Şimşek', labelEn: 'Lightning'},
      {name: 'rocket-launch', source: 'material', labelTr: 'Roket', labelEn: 'Rocket'},
      {name: 'diamond', source: 'material', labelTr: 'Elmas', labelEn: 'Diamond'},
      {name: 'emoji-events', source: 'material', labelTr: 'Ödül', labelEn: 'Trophy'},
      {name: 'military-tech', source: 'material', labelTr: 'Madalya', labelEn: 'Medal'},
      {name: 'local-fire-department', source: 'material', labelTr: 'Ateş', labelEn: 'Fire'},
      {name: 'celebration', source: 'material', labelTr: 'Kutlama', labelEn: 'Celebration'},
    ],
  },
];

// Flat list of all icons for backward compatibility
export const HABIT_ICONS: HabitIconEntry[] = ICON_CATEGORIES.flatMap(c => c.icons);

// Get icon entry by name
export function getIconEntry(name: string): HabitIconEntry | undefined {
  return HABIT_ICONS.find(i => i.name === name);
}
