import { Activity, ActivityStatus } from '../types/activity';
import { Translations } from '../i18n/translations';
import {
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  differenceInMonths,
  differenceInWeeks,
  differenceInYears,
} from 'date-fns';

export function getTimeSince(date: string | null, t: Translations): string {
  if (!date) return t.neverDone;

  const dateObj = new Date(date);
  const now = new Date();
  const minutes = differenceInMinutes(now, dateObj);
  const hours = differenceInHours(now, dateObj);
  const days = differenceInDays(now, dateObj);
  const weeks = differenceInWeeks(now, dateObj);
  const months = differenceInMonths(now, dateObj);
  const years = differenceInYears(now, dateObj);

  if (minutes < 1) return t.justNow;
  if (minutes < 60) return `${minutes} ${t.minutesAgo}`;
  if (hours < 24) return `${hours} ${t.hoursAgo}`;
  if (days === 1) return t.yesterday;
  if (days < 7) return `${days} ${t.daysAgo}`;
  if (weeks === 1) return t.weekAgo;
  if (weeks < 4) return `${weeks} ${t.weeksAgo}`;
  if (months === 1) return t.monthAgo;
  if (months < 12) return `${months} ${t.monthsAgo}`;
  if (years === 1) return t.yearAgo;
  return `${years} ${t.yearsAgo}`;
}

export function getDaysSince(date: string | null): number | null {
  if (!date) return null;
  return differenceInDays(new Date(), new Date(date));
}

export function getActivityStatus(activity: Activity): ActivityStatus {
  if (!activity.lastDone) return 'never';

  const daysSince = getDaysSince(activity.lastDone);
  if (daysSince === null) return 'never';

  const threshold = activity.reminderDays || 30;

  if (daysSince <= threshold * 0.5) return 'fresh';
  if (daysSince <= threshold) return 'approaching';
  return 'overdue';
}

export function formatReminderDays(days: number | null, t: Translations): string {
  if (!days) return t.noReminder;
  if (days === 1) return t.everyDay;
  if (days === 7) return t.everyWeek;
  if (days === 14) return t.every2Weeks;
  if (days === 30) return t.everyMonth;
  if (days === 90) return t.every3Months;
  if (days === 180) return t.every6Months;
  if (days === 365) return t.everyYear;
  return t.everyNDays.replace('{n}', String(days));
}

export function getDaysSinceText(date: string | null, t: Translations): string {
  const days = getDaysSince(date);
  if (days === null) return '';
  if (days === 0) return t.doneToday;
  return `${days} ${t.daysHavePassed}`;
}
