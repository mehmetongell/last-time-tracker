import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Activity } from '../types/activity';
import { getTimeSince, getActivityStatus } from '../utils/timeHelpers';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

interface ActivityCardProps {
    activity: Activity;
    onPress: () => void;
}

export function ActivityCard({ activity, onPress }: ActivityCardProps) {
    const { colors } = useTheme();
    const { t } = useLanguage();
    const status = getActivityStatus(activity);
    const timeSince = getTimeSince(activity.lastDone, t);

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

    const getStatusBgColor = () => {
        switch (status) {
            case 'fresh':
                return colors.statusFresh + '20';
            case 'approaching':
                return colors.statusApproaching + '20';
            case 'overdue':
                return colors.statusOverdue + '20';
            default:
                return colors.textMuted + '20';
        }
    };

    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.container,
                {
                    backgroundColor: colors.card,
                    borderLeftColor: getStatusColor(),
                    opacity: pressed ? 0.9 : 1,
                    transform: [{ scale: pressed ? 0.98 : 1 }],
                },
            ]}
        >
            <Text style={styles.emoji}>{activity.emoji}</Text>
            <View style={styles.content}>
                <Text style={[styles.name, { color: colors.text }]}>{activity.name}</Text>
                <Text style={[styles.time, { color: getStatusColor() }]}>{timeSince}</Text>
            </View>
            <Text style={[styles.chevron, { color: colors.textMuted }]}>›</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        borderLeftWidth: 4,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    emoji: {
        fontSize: 32,
        marginRight: 16,
    },
    content: {
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    time: {
        fontSize: 14,
        fontWeight: '500',
    },
    chevron: {
        fontSize: 24,
        fontWeight: '300',
    },
});
