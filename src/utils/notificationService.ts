import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Activity } from '../types/activity';
import { addDays, startOfDay, setHours, setMinutes } from 'date-fns';

const NOTIFICATION_PERMISSION_KEY = 'notification_permission_asked';

try {
    Notifications.setNotificationHandler({
        handleNotification: async () => ({
            shouldShowAlert: true,
            shouldPlaySound: true,
            shouldSetBadge: true,
            shouldShowBanner: true,
            shouldShowList: true,
        }),
    });
} catch (error) {
    console.warn('Failed to set notification handler:', error);
}

export interface NotificationMessages {
    reminderTitle: string;
    reminderBodyToday: string;
    reminderBodyTomorrow: string;
}

export async function requestNotificationPermissions(): Promise<boolean> {
    try {
        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;

        if (existingStatus !== 'granted') {
            const { status } = await Notifications.requestPermissionsAsync();
            finalStatus = status;
        }

        if (finalStatus !== 'granted') {
            console.log('Notification permission not granted');
            return false;
        }

        if (Platform.OS === 'android') {
            await Notifications.setNotificationChannelAsync('reminders', {
                name: 'Hatırlatmalar',
                importance: Notifications.AndroidImportance.HIGH,
                vibrationPattern: [0, 250, 250, 250],
                lightColor: '#22c55e',
            });
        }

        await AsyncStorage.setItem(NOTIFICATION_PERMISSION_KEY, 'true');
        return true;
    } catch (error) {
        console.error('Error requesting notification permissions:', error);
        return false;
    }
}

export async function areNotificationsEnabled(): Promise<boolean> {
    try {
        const { status } = await Notifications.getPermissionsAsync();
        return status === 'granted';
    } catch {
        return false;
    }
}

export async function scheduleActivityNotifications(
    activity: Activity,
    messages: NotificationMessages
): Promise<void> {
    try {
        await cancelActivityNotifications(activity.id);

        if (!activity.reminderDays || !activity.lastDone) {
            return;
        }

        const lastDoneDate = new Date(activity.lastDone);
        const dueDate = addDays(startOfDay(lastDoneDate), activity.reminderDays);
        const now = new Date();

        const oneDayBefore = addDays(dueDate, -1);
        const oneDayBeforeNotificationTime = setMinutes(setHours(oneDayBefore, 10), 0);

        if (oneDayBeforeNotificationTime > now) {
            await Notifications.scheduleNotificationAsync({
                content: {
                    title: `${activity.emoji} ${activity.name}`,
                    body: messages.reminderBodyTomorrow,
                    data: { activityId: activity.id, type: 'reminder_tomorrow' },
                    sound: true,
                },
                trigger: {
                    type: Notifications.SchedulableTriggerInputTypes.DATE,
                    date: oneDayBeforeNotificationTime,
                },
                identifier: `${activity.id}_tomorrow`,
            });
        }

        const dueDateNotificationTime = setMinutes(setHours(dueDate, 9), 0);

        if (dueDateNotificationTime > now) {
            await Notifications.scheduleNotificationAsync({
                content: {
                    title: `${activity.emoji} ${activity.name}`,
                    body: messages.reminderBodyToday,
                    data: { activityId: activity.id, type: 'reminder_today' },
                    sound: true,
                },
                trigger: {
                    type: Notifications.SchedulableTriggerInputTypes.DATE,
                    date: dueDateNotificationTime,
                },
                identifier: `${activity.id}_today`,
            });
        }

        console.log(`Scheduled notifications for activity: ${activity.name}`);
    } catch (error) {
        console.error('Error scheduling notifications:', error);
    }
}

export async function cancelActivityNotifications(activityId: string): Promise<void> {
    try {
        await Notifications.cancelScheduledNotificationAsync(`${activityId}_tomorrow`);
        await Notifications.cancelScheduledNotificationAsync(`${activityId}_today`);
    } catch (error) {
    }
}

export async function cancelAllNotifications(): Promise<void> {
    try {
        await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
        console.error('Error canceling all notifications:', error);
    }
}

export async function rescheduleAllNotifications(
    activities: Activity[],
    messages: NotificationMessages
): Promise<void> {
    try {
        await cancelAllNotifications();

        for (const activity of activities) {
            if (activity.reminderDays && activity.lastDone) {
                await scheduleActivityNotifications(activity, messages);
            }
        }

        console.log(`Rescheduled notifications for ${activities.length} activities`);
    } catch (error) {
        console.error('Error rescheduling all notifications:', error);
    }
}
