import { useState, useEffect, useCallback } from 'react';
import { Activity } from '@/types/activity';

const STORAGE_KEY = 'lasttime_activities';

export function useActivities() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Convert date strings back to Date objects
        const activitiesWithDates = parsed.map((a: any) => ({
          ...a,
          lastDone: a.lastDone ? new Date(a.lastDone) : null,
          history: a.history.map((d: string) => new Date(d)),
          createdAt: new Date(a.createdAt),
        }));
        setActivities(activitiesWithDates);
      } catch (e) {
        console.error('Failed to parse activities', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
    }
  }, [activities, isLoaded]);

  const addActivity = useCallback((activity: Omit<Activity, 'id' | 'lastDone' | 'history' | 'createdAt'>) => {
    const newActivity: Activity = {
      ...activity,
      id: crypto.randomUUID(),
      lastDone: null,
      history: [],
      createdAt: new Date(),
    };
    setActivities(prev => [...prev, newActivity]);
    return newActivity;
  }, []);

  const updateActivity = useCallback((id: string, updates: Partial<Activity>) => {
    setActivities(prev =>
      prev.map(a => (a.id === id ? { ...a, ...updates } : a))
    );
  }, []);

  const deleteActivity = useCallback((id: string) => {
    setActivities(prev => prev.filter(a => a.id !== id));
  }, []);

  const markAsDone = useCallback((id: string) => {
    const now = new Date();
    setActivities(prev =>
      prev.map(a =>
        a.id === id
          ? {
              ...a,
              lastDone: now,
              history: [now, ...a.history].slice(0, 50), // Keep last 50 entries
            }
          : a
      )
    );
  }, []);

  const getActivity = useCallback((id: string) => {
    return activities.find(a => a.id === id);
  }, [activities]);

  return {
    activities,
    isLoaded,
    addActivity,
    updateActivity,
    deleteActivity,
    markAsDone,
    getActivity,
  };
}
