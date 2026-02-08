import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    Pressable,
    StyleSheet,
    SafeAreaView,
    ActivityIndicator,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useNotifications } from '../contexts/NotificationContext';
import { useActivities } from '../hooks/useActivities';
import { ActivityCard } from '../components/ActivityCard';
import { EmptyState } from '../components/EmptyState';
import { AddActivityModal } from '../components/AddActivityModal';
import { Activity } from '../types/activity';

interface HomeScreenProps {
    onNavigateToSettings: () => void;
    onNavigateToDetail: (activity: Activity) => void;
}

export function HomeScreen({ onNavigateToSettings, onNavigateToDetail }: HomeScreenProps) {
    const { colors } = useTheme();
    const { t } = useLanguage();
    const { getNotificationMessages } = useNotifications();
    const { activities, isLoaded, addActivity } = useActivities(getNotificationMessages());
    const [showAddModal, setShowAddModal] = useState(false);

    const handleAddActivity = (data: {
        name: string;
        emoji: string;
        category: string;
        reminderDays: number | null;
    }) => {
        addActivity(data);
    };

    if (!isLoaded) {
        return (
            <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
                <ActivityIndicator size="large" color={colors.accent} />
            </View>
        );
    }

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={[styles.title, { color: colors.text }]}>{t.appName}</Text>
                    <Text style={[styles.subtitle, { color: colors.textMuted }]}>{t.appTagline}</Text>
                </View>
                <Pressable
                    onPress={onNavigateToSettings}
                    style={[styles.settingsButton, { backgroundColor: colors.card }]}
                >
                    <Text style={styles.settingsIcon}>⚙️</Text>
                </Pressable>
            </View>

            {/* Content */}
            {activities.length === 0 ? (
                <EmptyState onAddFirst={() => setShowAddModal(true)} />
            ) : (
                <ScrollView
                    style={styles.list}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                >
                    {activities.map((activity) => (
                        <ActivityCard
                            key={activity.id}
                            activity={activity}
                            onPress={() => onNavigateToDetail(activity)}
                        />
                    ))}
                </ScrollView>
            )}

            {/* FAB */}
            {activities.length > 0 && (
                <Pressable
                    onPress={() => setShowAddModal(true)}
                    style={({ pressed }) => [
                        styles.fab,
                        {
                            backgroundColor: colors.accent,
                            opacity: pressed ? 0.9 : 1,
                            transform: [{ scale: pressed ? 0.95 : 1 }],
                        },
                    ]}
                >
                    <Text style={[styles.fabIcon, { color: colors.accentText }]}>+</Text>
                </Pressable>
            )}

            {/* Add Modal */}
            <AddActivityModal
                visible={showAddModal}
                onClose={() => setShowAddModal(false)}
                onAdd={handleAddActivity}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
    },
    subtitle: {
        fontSize: 16,
        marginTop: 4,
    },
    settingsButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    settingsIcon: {
        fontSize: 20,
    },
    list: {
        flex: 1,
    },
    listContent: {
        paddingHorizontal: 24,
        paddingBottom: 100,
    },
    fab: {
        position: 'absolute',
        bottom: 32,
        right: 24,
        width: 64,
        height: 64,
        borderRadius: 32,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 6,
    },
    fabIcon: {
        fontSize: 32,
        fontWeight: '300',
    },
});
