export interface Activity {
  id: string;
  name: string;
  emoji: string;
  category: string;
  lastDone: string | null;
  reminderDays: number | null;
  history: string[];
  createdAt: string;
}

export type ActivityStatus = 'fresh' | 'approaching' | 'overdue' | 'never';

export interface ActivityCategory {
  id: string;
  nameKey: string;
  emoji: string;
}

export const DEFAULT_CATEGORIES: ActivityCategory[] = [
  { id: 'home', nameKey: 'catHome', emoji: '🏠' },
  { id: 'health', nameKey: 'catHealth', emoji: '💊' },
  { id: 'car', nameKey: 'catCar', emoji: '🚗' },
  { id: 'pet', nameKey: 'catPet', emoji: '🐕' },
  { id: 'personal', nameKey: 'catPersonal', emoji: '✨' },
  { id: 'plants', nameKey: 'catPlants', emoji: '🌿' },
  { id: 'other', nameKey: 'catOther', emoji: '📌' },
];

export interface ActivityTemplate {
  nameKey: string;
  emoji: string;
  category: string;
  reminderDays: number;
}

export const ACTIVITY_TEMPLATES: ActivityTemplate[] = [
  { nameKey: 'tplWaterPlants', emoji: '🌿', category: 'plants', reminderDays: 7 },
  { nameKey: 'tplWaterFilter', emoji: '💧', category: 'home', reminderDays: 30 },
  { nameKey: 'tplCarMaintenance', emoji: '🚗', category: 'car', reminderDays: 90 },
  { nameKey: 'tplDentist', emoji: '🦷', category: 'health', reminderDays: 180 },
  { nameKey: 'tplHaircut', emoji: '💇', category: 'personal', reminderDays: 30 },
  { nameKey: 'tplACFilter', emoji: '❄️', category: 'home', reminderDays: 90 },
  { nameKey: 'tplVitamins', emoji: '💊', category: 'health', reminderDays: 1 },
  { nameKey: 'tplPetVaccine', emoji: '🐕', category: 'pet', reminderDays: 365 },
  { nameKey: 'tplBedSheets', emoji: '🛏️', category: 'home', reminderDays: 14 },
  { nameKey: 'tplFridgeClean', emoji: '🧊', category: 'home', reminderDays: 30 },
];
