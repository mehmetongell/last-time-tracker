import { Activity, ActivityStatus } from '@/types/activity';
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInMonths, differenceInWeeks, differenceInYears } from 'date-fns';

export function getTimeSince(date: Date | null): string {
  if (!date) return 'Henüz yapılmadı';

  const now = new Date();
  const minutes = differenceInMinutes(now, date);
  const hours = differenceInHours(now, date);
  const days = differenceInDays(now, date);
  const weeks = differenceInWeeks(now, date);
  const months = differenceInMonths(now, date);
  const years = differenceInYears(now, date);

  if (minutes < 1) return 'Az önce';
  if (minutes < 60) return `${minutes} dakika önce`;
  if (hours < 24) return `${hours} saat önce`;
  if (days === 1) return 'Dün';
  if (days < 7) return `${days} gün önce`;
  if (weeks === 1) return '1 hafta önce';
  if (weeks < 4) return `${weeks} hafta önce`;
  if (months === 1) return '1 ay önce';
  if (months < 12) return `${months} ay önce`;
  if (years === 1) return '1 yıl önce';
  return `${years} yıl önce`;
}

export function getDaysSince(date: Date | null): number | null {
  if (!date) return null;
  return differenceInDays(new Date(), date);
}

export function getActivityStatus(activity: Activity): ActivityStatus {
  if (!activity.lastDone) return 'never';
  
  const daysSince = getDaysSince(activity.lastDone);
  if (daysSince === null) return 'never';
  
  // If no reminder set, use a default threshold
  const threshold = activity.reminderDays || 30;
  
  if (daysSince <= threshold * 0.5) return 'fresh';
  if (daysSince <= threshold) return 'approaching';
  return 'overdue';
}

export function formatReminderDays(days: number | null): string {
  if (!days) return 'Hatırlatma yok';
  if (days === 1) return 'Her gün';
  if (days === 7) return 'Her hafta';
  if (days === 14) return 'Her 2 hafta';
  if (days === 30) return 'Her ay';
  if (days === 90) return 'Her 3 ay';
  if (days === 180) return 'Her 6 ay';
  if (days === 365) return 'Her yıl';
  return `Her ${days} gün`;
}
