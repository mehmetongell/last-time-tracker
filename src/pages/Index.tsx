import { useState } from 'react';
import { useActivities } from '@/hooks/useActivities';
import { ActivityCard } from '@/components/ActivityCard';
import { ActivityDetail } from '@/components/ActivityDetail';
import { AddActivitySheet } from '@/components/AddActivitySheet';
import { EmptyState } from '@/components/EmptyState';
import { Plus, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const navigate = useNavigate();
  const { activities, isLoaded, addActivity, markAsDone, deleteActivity } = useActivities();
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);
  const [showAddSheet, setShowAddSheet] = useState(false);

  const selectedActivity = selectedActivityId
    ? activities.find(a => a.id === selectedActivityId)
    : null;

  const handleAddActivity = (data: { name: string; emoji: string; category: string; reminderDays: number | null }) => {
    addActivity(data);
  };

  const handleDone = () => {
    if (selectedActivityId) {
      markAsDone(selectedActivityId);
    }
  };

  const handleDelete = () => {
    if (selectedActivityId) {
      deleteActivity(selectedActivityId);
      setSelectedActivityId(null);
    }
  };

  // Show activity detail view
  if (selectedActivity) {
    return (
      <ActivityDetail
        activity={selectedActivity}
        onBack={() => setSelectedActivityId(null)}
        onDone={handleDone}
        onDelete={handleDelete}
      />
    );
  }

  // Main list view
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-6 pt-14">
        <div>
          <h1 className="text-3xl font-bold">Last Time</h1>
          <p className="text-muted-foreground">Ne zaman yaptın?</p>
        </div>
        <button
          onClick={() => navigate('/settings')}
          className="w-11 h-11 rounded-full bg-card flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
        >
          <Settings className="w-5 h-5" />
        </button>
      </header>

      {/* Content */}
      {!isLoaded ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" />
        </div>
      ) : activities.length === 0 ? (
        <EmptyState onAddFirst={() => setShowAddSheet(true)} />
      ) : (
        <div className="flex-1 px-6 pb-24 space-y-3">
          {activities.map((activity, index) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              index={index}
              onClick={() => setSelectedActivityId(activity.id)}
            />
          ))}
        </div>
      )}

      {/* FAB */}
      {activities.length > 0 && (
        <button
          onClick={() => setShowAddSheet(true)}
          className="fixed bottom-8 right-6 w-16 h-16 rounded-full bg-accent text-accent-foreground shadow-lg flex items-center justify-center hover:shadow-xl hover:scale-105 transition-all active:scale-95"
        >
          <Plus className="w-7 h-7" />
        </button>
      )}

      {/* Add Activity Sheet */}
      <AddActivitySheet
        open={showAddSheet}
        onOpenChange={setShowAddSheet}
        onAdd={handleAddActivity}
      />
    </div>
  );
};

export default Index;
