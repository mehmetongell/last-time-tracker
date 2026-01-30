import { Activity } from '@/types/activity';
import { getTimeSince, getActivityStatus, formatReminderDays, getDaysSince } from '@/utils/timeHelpers';
import { DoneButton } from './DoneButton';
import { ArrowLeft, Trash2, Bell, Clock, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface ActivityDetailProps {
  activity: Activity;
  onBack: () => void;
  onDone: () => void;
  onDelete: () => void;
}

export function ActivityDetail({ activity, onBack, onDone, onDelete }: ActivityDetailProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const status = getActivityStatus(activity);
  const timeSince = getTimeSince(activity.lastDone);
  const daysSince = getDaysSince(activity.lastDone);

  const statusStyles = {
    fresh: 'text-status-fresh',
    approaching: 'text-status-approaching',
    overdue: 'text-status-overdue',
    never: 'text-muted-foreground',
  };

  const handleDelete = () => {
    setShowDeleteDialog(false);
    onDelete();
  };

  return (
    <div className="min-h-screen flex flex-col animate-fade-in-up">
      {/* Header */}
      <header className="flex items-center justify-between p-4 pt-12">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-card flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => setShowDeleteDialog(true)}
          className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center text-destructive hover:bg-destructive/20 transition-colors"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </header>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-32">
        <span className="text-7xl mb-6">{activity.emoji}</span>
        <h1 className="text-2xl font-bold text-center mb-2">{activity.name}</h1>
        
        <p className={cn('text-4xl font-bold mb-2', statusStyles[status])}>
          {timeSince}
        </p>

        {daysSince !== null && (
          <p className="text-muted-foreground">
            {daysSince === 0 ? 'Bugün yapıldı' : `${daysSince} gün oldu`}
          </p>
        )}

        {/* Info Cards */}
        <div className="flex gap-4 mt-8">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card">
            <Bell className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm">{formatReminderDays(activity.reminderDays)}</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm">{activity.history.length} kayıt</span>
          </div>
        </div>

        {/* History */}
        {activity.history.length > 0 && (
          <div className="w-full mt-8">
            <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Son Kayıtlar
            </h3>
            <div className="space-y-2">
              {activity.history.slice(0, 5).map((date, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-xl bg-card"
                >
                  <span className="text-sm">
                    {format(date, 'd MMMM yyyy', { locale: tr })}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {format(date, 'HH:mm', { locale: tr })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Done Button - Fixed at bottom */}
      <div className="fixed bottom-0 left-0 right-0 p-6 pb-10 bg-gradient-to-t from-background via-background to-transparent">
        <DoneButton onDone={onDone} lastDone={activity.lastDone} />
      </div>

      {/* Delete Confirmation */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Aktiviteyi Sil?</AlertDialogTitle>
            <AlertDialogDescription>
              "{activity.name}" aktivitesi ve tüm geçmişi silinecek. Bu işlem geri alınamaz.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">İptal</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Sil
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
