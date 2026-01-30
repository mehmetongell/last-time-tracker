export interface Activity {
  id: string;
  name: string;
  emoji: string;
  category: string;
  lastDone: Date | null;
  reminderDays: number | null;
  history: Date[];
  createdAt: Date;
}

export type ActivityStatus = 'fresh' | 'approaching' | 'overdue' | 'never';

export interface ActivityCategory {
  id: string;
  name: string;
  emoji: string;
}

export const DEFAULT_CATEGORIES: ActivityCategory[] = [
  { id: 'home', name: 'Ev İşleri', emoji: '🏠' },
  { id: 'health', name: 'Sağlık', emoji: '💊' },
  { id: 'car', name: 'Araba', emoji: '🚗' },
  { id: 'pet', name: 'Evcil Hayvan', emoji: '🐕' },
  { id: 'personal', name: 'Kişisel Bakım', emoji: '✨' },
  { id: 'plants', name: 'Bitkiler', emoji: '🌿' },
  { id: 'other', name: 'Diğer', emoji: '📌' },
];

export const ACTIVITY_TEMPLATES: Omit<Activity, 'id' | 'lastDone' | 'history' | 'createdAt'>[] = [
  { name: 'Bitkileri Sula', emoji: '🌿', category: 'plants', reminderDays: 7 },
  { name: 'Su Filtresi Değiştir', emoji: '💧', category: 'home', reminderDays: 30 },
  { name: 'Araba Bakımı', emoji: '🚗', category: 'car', reminderDays: 90 },
  { name: 'Diş Hekimi', emoji: '🦷', category: 'health', reminderDays: 180 },
  { name: 'Saç Kesimi', emoji: '💇', category: 'personal', reminderDays: 30 },
  { name: 'Klima Filtresi', emoji: '❄️', category: 'home', reminderDays: 90 },
  { name: 'Vitamin Al', emoji: '💊', category: 'health', reminderDays: 1 },
  { name: 'Evcil Hayvan Aşısı', emoji: '🐕', category: 'pet', reminderDays: 365 },
  { name: 'Yatak Çarşafları', emoji: '🛏️', category: 'home', reminderDays: 14 },
  { name: 'Buzdolabı Temizliği', emoji: '🧊', category: 'home', reminderDays: 30 },
];
