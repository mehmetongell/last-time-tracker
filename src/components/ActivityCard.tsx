import { Activity } from '@/types/activity';
import { getTimeSince, getActivityStatus } from '@/utils/timeHelpers';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ActivityCardProps {
  activity: Activity;
  onClick: () => void;
  index: number;
}

export function ActivityCard({ activity, onClick, index }: ActivityCardProps) {
  const status = getActivityStatus(activity);
  const timeSince = getTimeSince(activity.lastDone);

  const statusStyles = {
    fresh: 'border-l-status-fresh bg-status-fresh-bg/30',
    approaching: 'border-l-status-approaching bg-status-approaching-bg/30',
    overdue: 'border-l-status-overdue bg-status-overdue-bg/30',
    never: 'border-l-muted-foreground/30 bg-muted/30',
  };

  const statusTextStyles = {
    fresh: 'text-status-fresh',
    approaching: 'text-status-approaching',
    overdue: 'text-status-overdue',
    never: 'text-muted-foreground',
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-4 p-4 rounded-xl border-l-4 transition-all duration-200',
        'hover:shadow-md hover:scale-[1.01] active:scale-[0.99]',
        'bg-card animate-fade-in-up opacity-0',
        statusStyles[status],
        `stagger-${Math.min(index + 1, 5)}`
      )}
    >
      <span className="text-3xl">{activity.emoji}</span>
      
      <div className="flex-1 text-left">
        <h3 className="font-semibold text-foreground">{activity.name}</h3>
        <p className={cn('text-sm font-medium', statusTextStyles[status])}>
          {timeSince}
        </p>
      </div>

      <ChevronRight className="w-5 h-5 text-muted-foreground" />
    </button>
  );
}
