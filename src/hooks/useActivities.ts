import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Activity } from '../types/activity';
import {
  scheduleActivityNotifications,
  cancelActivityNotifications,
  NotificationMessages,
} from '../utils/notificationService';

const STORAGE_KEY = 'lasttime_activities';

export function useActivities(notificationMessages?: NotificationMessages) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setActivities(parsed);
      }
    } catch (error) {
      console.error('Failed to load activities:', error);
    }
    setIsLoaded(true);
  };

  const saveActivities = async (newActivities: Activity[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newActivities));
    } catch (error) {
      console.error('Failed to save activities:', error);
    }
  };

  const addActivity = useCallback(
    (activity: Omit<Activity, 'id' | 'lastDone' | 'history' | 'createdAt'>) => {
      const newActivity: Activity = {
        ...activity,
        id: generateUUID(),
        lastDone: null,
        history: [],
        createdAt: new Date().toISOString(),
      };
      const newActivities = [...activities, newActivity];
      setActivities(newActivities);
      saveActivities(newActivities);
      return newActivity;
    },
    [activities]
  );

  const updateActivity = useCallback(
    (id: string, updates: Partial<Activity>) => {
      const newActivities = activities.map((a) =>
        a.id === id ? { ...a, ...updates } : a
      );
      setActivities(newActivities);
      saveActivities(newActivities);

      if (notificationMessages) {
        const updatedActivity = newActivities.find((a) => a.id === id);
        if (updatedActivity) {
          scheduleActivityNotifications(updatedActivity, notificationMessages);
        }
      }
    },
    [activities, notificationMessages]
  );

  const deleteActivity = useCallback(
    (id: string) => {
      const newActivities = activities.filter((a) => a.id !== id);
      setActivities(newActivities);
      saveActivities(newActivities);

      cancelActivityNotifications(id);
    },
    [activities]
  );

  const markAsDone = useCallback(
    (id: string) => {
      const now = new Date().toISOString();
      const newActivities = activities.map((a) =>
        a.id === id
          ? {
            ...a,
            lastDone: now,
            history: [now, ...a.history].slice(0, 50),
          }
          : a
      );
      setActivities(newActivities);
      saveActivities(newActivities);

      if (notificationMessages) {
        const updatedActivity = newActivities.find((a) => a.id === id);
        if (updatedActivity) {
          scheduleActivityNotifications(updatedActivity, notificationMessages);
        }
      }
    },
    [activities, notificationMessages]
  );

  const getActivity = useCallback(
    (id: string) => {
      return activities.find((a) => a.id === id);
    },
    [activities]
  );

  const exportData = useCallback(async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      return data || '[]';
    } catch (error) {
      console.error('Failed to export data:', error);
      return '[]';
    }
  }, []);

  return {
    activities,
    isLoaded,
    addActivity,
    updateActivity,
    deleteActivity,
    markAsDone,
    getActivity,
    exportData,
  };
}

function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
