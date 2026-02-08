import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    requestNotificationPermissions,
    areNotificationsEnabled,
    rescheduleAllNotifications,
    cancelAllNotifications,
    NotificationMessages,
} from '../utils/notificationService';
import { useLanguage } from './LanguageContext';
import { Activity } from '../types/activity';

const NOTIFICATIONS_PREFERENCE_KEY = 'notifications_preference';

interface NotificationContextType {
    notificationsEnabled: boolean;
    toggleNotifications: (activities: Activity[]) => Promise<boolean>;
    getNotificationMessages: () => NotificationMessages;
    rescheduleNotifications: (activities: Activity[]) => Promise<void>;
}

const NotificationContext = createContext<NotificationContextType | null>(null);

const defaultNotificationMessages: NotificationMessages = {
    reminderTitle: 'Reminder',
    reminderBodyToday: "It's time!",
    reminderBodyTomorrow: 'Tomorrow!',
};

export function NotificationProvider({ children }: { children: ReactNode }) {
    const { t } = useLanguage();
    const [notificationsEnabled, setNotificationsEnabled] = useState(false);

    useEffect(() => {
        loadNotificationPreference();
    }, []);

    const loadNotificationPreference = async () => {
        try {
            const preference = await AsyncStorage.getItem(NOTIFICATIONS_PREFERENCE_KEY);
            if (preference === 'enabled') {
                const systemEnabled = await areNotificationsEnabled();
                setNotificationsEnabled(systemEnabled);
                if (!systemEnabled) {
                    await AsyncStorage.setItem(NOTIFICATIONS_PREFERENCE_KEY, 'disabled');
                }
            } else {
                setNotificationsEnabled(false);
            }
        } catch (error) {
            console.error('Error loading notification preference:', error);
            setNotificationsEnabled(false);
        }
    };

    const getNotificationMessages = useCallback((): NotificationMessages => {
        try {
            return {
                reminderTitle: t?.appName || defaultNotificationMessages.reminderTitle,
                reminderBodyToday: t?.reminderBodyToday || defaultNotificationMessages.reminderBodyToday,
                reminderBodyTomorrow: t?.reminderBodyTomorrow || defaultNotificationMessages.reminderBodyTomorrow,
            };
        } catch {
            return defaultNotificationMessages;
        }
    }, [t]);

    const toggleNotifications = useCallback(async (activities: Activity[]): Promise<boolean> => {
        try {
            if (notificationsEnabled) {
                await cancelAllNotifications();
                await AsyncStorage.setItem(NOTIFICATIONS_PREFERENCE_KEY, 'disabled');
                setNotificationsEnabled(false);
                return false;
            } else {
                const granted = await requestNotificationPermissions();
                if (granted) {
                    await AsyncStorage.setItem(NOTIFICATIONS_PREFERENCE_KEY, 'enabled');
                    setNotificationsEnabled(true);
                    await rescheduleAllNotifications(activities, getNotificationMessages());
                    return true;
                }
                return false;
            }
        } catch (error) {
            console.error('Error toggling notifications:', error);
            return notificationsEnabled;
        }
    }, [notificationsEnabled, getNotificationMessages]);

    const rescheduleNotifications = useCallback(async (activities: Activity[]) => {
        try {
            if (notificationsEnabled) {
                await rescheduleAllNotifications(activities, getNotificationMessages());
            }
        } catch (error) {
            console.error('Error rescheduling notifications:', error);
        }
    }, [notificationsEnabled, getNotificationMessages]);

    return (
        <NotificationContext.Provider
            value={{
                notificationsEnabled,
                toggleNotifications,
                getNotificationMessages,
                rescheduleNotifications,
            }}
        >
            {children}
        </NotificationContext.Provider>
    );
}

export function useNotifications(): NotificationContextType {
    const context = useContext(NotificationContext);

    if (!context) {
        return {
            notificationsEnabled: false,
            toggleNotifications: async () => false,
            getNotificationMessages: () => defaultNotificationMessages,
            rescheduleNotifications: async () => { },
        };
    }

    return context;
}
