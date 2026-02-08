import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    Pressable,
    StyleSheet,
    SafeAreaView,
    Alert,
    Modal,
} from 'react-native';
import { format } from 'date-fns';
import { tr, enUS } from 'date-fns/locale';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useNotifications } from '../contexts/NotificationContext';
import { useActivities } from '../hooks/useActivities';
import { DoneButton } from '../components/DoneButton';
import { Activity } from '../types/activity';
import {
    getTimeSince,
    getActivityStatus,
    formatReminderDays,
    getDaysSinceText,
} from '../utils/timeHelpers';

interface ActivityDetailScreenProps {
    activity: Activity;
    onBack: () => void;
}

export function ActivityDetailScreen({ activity: initialActivity, onBack }: ActivityDetailScreenProps) {
    const { colors } = useTheme();
    const { t, language } = useLanguage();
    const { getNotificationMessages } = useNotifications();
    const { markAsDone, deleteActivity, getActivity } = useActivities(getNotificationMessages());
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const activity = getActivity(initialActivity.id) || initialActivity;

    const status = getActivityStatus(activity);
    const timeSince = getTimeSince(activity.lastDone, t);
    const daysSinceText = getDaysSinceText(activity.lastDone, t);

    const getStatusColor = () => {
        switch (status) {
            case 'fresh':
                return colors.statusFresh;
            case 'approaching':
                return colors.statusApproaching;
            case 'overdue':
                return colors.statusOverdue;
            default:
                return colors.textMuted;
        }
    };

    const handleDone = () => {
        markAsDone(activity.id);
    };

    const handleDelete = () => {
        deleteActivity(activity.id);
        onBack();
    };

    const dateLocale = language === 'tr' ? tr : enUS;

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <Pressable
                    onPress={onBack}
                    style={[styles.backButton, { backgroundColor: colors.card }]}
                >
                    <Text style={[styles.backIcon, { color: colors.text }]}>←</Text>
                </Pressable>
                <Pressable
                    onPress={() => setShowDeleteConfirm(true)}
                    style={[styles.deleteButton, { backgroundColor: colors.destructive + '20' }]}
                >
                    <Text style={styles.deleteIcon}>🗑️</Text>
                </Pressable>
            </View>

            {/* Content */}
            <ScrollView
                style={styles.content}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.emoji}>{activity.emoji}</Text>
                <Text style={[styles.name, { color: colors.text }]}>{activity.name}</Text>
                <Text style={[styles.timeSince, { color: getStatusColor() }]}>{timeSince}</Text>
                {daysSinceText && (
                    <Text style={[styles.daysSince, { color: colors.textMuted }]}>{daysSinceText}</Text>
                )}

                {/* Info Cards */}
                <View style={styles.infoCards}>
                    <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
                        <Text style={styles.infoIcon}>🔔</Text>
                        <Text style={[styles.infoText, { color: colors.text }]}>
                            {formatReminderDays(activity.reminderDays, t)}
                        </Text>
                    </View>
                    <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
                        <Text style={styles.infoIcon}>📊</Text>
                        <Text style={[styles.infoText, { color: colors.text }]}>
                            {activity.history.length} {t.records}
                        </Text>
                    </View>
                </View>

                {/* History */}
                {activity.history.length > 0 && (
                    <View style={styles.historySection}>
                        <Text style={[styles.historyTitle, { color: colors.textMuted }]}>
                            📅 {t.lastRecords}
                        </Text>
                        {activity.history.slice(0, 5).map((dateStr, index) => (
                            <View
                                key={index}
                                style={[styles.historyItem, { backgroundColor: colors.card }]}
                            >
                                <Text style={[styles.historyDate, { color: colors.text }]}>
                                    {format(new Date(dateStr), 'd MMMM yyyy', { locale: dateLocale })}
                                </Text>
                                <Text style={[styles.historyTime, { color: colors.textMuted }]}>
                                    {format(new Date(dateStr), 'HH:mm', { locale: dateLocale })}
                                </Text>
                            </View>
                        ))}
                    </View>
                )}
            </ScrollView>

            {/* Done Button */}
            <View style={styles.bottomBar}>
                <DoneButton onDone={handleDone} lastDone={activity.lastDone} reminderDays={activity.reminderDays} />
            </View>

            {/* Delete Confirmation Modal */}
            <Modal
                visible={showDeleteConfirm}
                transparent
                animationType="fade"
                onRequestClose={() => setShowDeleteConfirm(false)}
            >
                <Pressable
                    style={styles.modalOverlay}
                    onPress={() => setShowDeleteConfirm(false)}
                >
                    <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
                        <Text style={[styles.modalTitle, { color: colors.text }]}>{t.deleteActivity}</Text>
                        <Text style={[styles.modalMessage, { color: colors.textMuted }]}>
                            "{activity.name}" {t.deleteActivityConfirm}
                        </Text>
                        <View style={styles.modalActions}>
                            <Pressable
                                onPress={() => setShowDeleteConfirm(false)}
                                style={[styles.modalButton, { borderColor: colors.border }]}
                            >
                                <Text style={[styles.modalButtonText, { color: colors.text }]}>
                                    {t.cancel}
                                </Text>
                            </Pressable>
                            <Pressable
                                onPress={handleDelete}
                                style={[styles.modalButton, { backgroundColor: colors.destructive }]}
                            >
                                <Text style={[styles.modalButtonText, { color: '#fff' }]}>{t.delete}</Text>
                            </Pressable>
                        </View>
                    </View>
                </Pressable>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    backIcon: {
        fontSize: 20,
    },
    deleteButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    deleteIcon: {
        fontSize: 18,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 32,
        paddingBottom: 120,
    },
    emoji: {
        fontSize: 72,
        marginBottom: 16,
    },
    name: {
        fontSize: 24,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 8,
    },
    timeSince: {
        fontSize: 36,
        fontWeight: '700',
        marginBottom: 4,
    },
    daysSince: {
        fontSize: 16,
        marginBottom: 24,
    },
    infoCards: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 32,
    },
    infoCard: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        gap: 8,
    },
    infoIcon: {
        fontSize: 16,
    },
    infoText: {
        fontSize: 14,
        fontWeight: '500',
    },
    historySection: {
        width: '100%',
    },
    historyTitle: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 12,
    },
    historyItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 14,
        borderRadius: 12,
        marginBottom: 8,
    },
    historyDate: {
        fontSize: 14,
    },
    historyTime: {
        fontSize: 14,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 24,
        paddingBottom: 40,
        paddingTop: 20,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    modalContent: {
        width: '100%',
        borderRadius: 20,
        padding: 24,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 8,
    },
    modalMessage: {
        fontSize: 16,
        lineHeight: 22,
        marginBottom: 24,
    },
    modalActions: {
        flexDirection: 'row',
        gap: 12,
    },
    modalButton: {
        flex: 1,
        height: 48,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'transparent',
    },
    modalButtonText: {
        fontSize: 16,
        fontWeight: '600',
    },
});
