import React from 'react';
import {
    View,
    Text,
    ScrollView,
    Pressable,
    StyleSheet,
    SafeAreaView,
    Share,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useNotifications } from '../contexts/NotificationContext';
import { useActivities } from '../hooks/useActivities';

interface SettingsScreenProps {
    onBack: () => void;
}

export function SettingsScreen({ onBack }: SettingsScreenProps) {
    const { colors, isDark, setThemeMode } = useTheme();
    const { t, language, setLanguage } = useLanguage();
    const { notificationsEnabled, toggleNotifications, getNotificationMessages } = useNotifications();
    const { exportData, activities } = useActivities(getNotificationMessages());

    const handleExport = async () => {
        try {
            const data = await exportData();
            await Share.share({
                message: data,
                title: 'En Son Ne Zaman - Backup',
            });
        } catch (error) {
            console.error('Export failed:', error);
        }
    };

    const toggleTheme = () => {
        setThemeMode(isDark ? 'light' : 'dark');
    };

    const toggleLanguage = () => {
        setLanguage(language === 'tr' ? 'en' : 'tr');
    };

    const handleNotificationToggle = async () => {
        await toggleNotifications(activities);
    };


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
                <Text style={[styles.title, { color: colors.text }]}>{t.settings}</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Language */}
                <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>{t.language}</Text>
                <View style={[styles.card, { backgroundColor: colors.card }]}>
                    <Pressable onPress={toggleLanguage} style={styles.settingRow}>
                        <View style={styles.settingLeft}>
                            <Text style={styles.settingIcon}>🌐</Text>
                            <View>
                                <Text style={[styles.settingLabel, { color: colors.text }]}>{t.language}</Text>
                                <Text style={[styles.settingSubtitle, { color: colors.textMuted }]}>
                                    {language === 'tr' ? 'Türkçe' : 'English'}
                                </Text>
                            </View>
                        </View>
                        <View style={styles.languageButtons}>
                            <Pressable
                                onPress={() => setLanguage('tr')}
                                style={[
                                    styles.langButton,
                                    {
                                        backgroundColor: language === 'tr' ? colors.accent : colors.background,
                                    },
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.langButtonText,
                                        { color: language === 'tr' ? colors.accentText : colors.text },
                                    ]}
                                >
                                    TR
                                </Text>
                            </Pressable>
                            <Pressable
                                onPress={() => setLanguage('en')}
                                style={[
                                    styles.langButton,
                                    {
                                        backgroundColor: language === 'en' ? colors.accent : colors.background,
                                    },
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.langButtonText,
                                        { color: language === 'en' ? colors.accentText : colors.text },
                                    ]}
                                >
                                    EN
                                </Text>
                            </Pressable>
                        </View>
                    </Pressable>
                </View>

                {/* Appearance */}
                <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>{t.appearance}</Text>
                <View style={[styles.card, { backgroundColor: colors.card }]}>
                    <Pressable onPress={toggleTheme} style={styles.settingRow}>
                        <View style={styles.settingLeft}>
                            <Text style={styles.settingIcon}>{isDark ? '🌙' : '☀️'}</Text>
                            <Text style={[styles.settingLabel, { color: colors.text }]}>{t.darkMode}</Text>
                        </View>
                        <View
                            style={[
                                styles.toggle,
                                {
                                    backgroundColor: isDark ? colors.accent : colors.border,
                                },
                            ]}
                        >
                            <View
                                style={[
                                    styles.toggleThumb,
                                    {
                                        backgroundColor: '#fff',
                                        transform: [{ translateX: isDark ? 20 : 0 }],
                                    },
                                ]}
                            />
                        </View>
                    </Pressable>
                </View>

                {/* Notifications */}
                <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>{t.notifications}</Text>
                <View style={[styles.card, { backgroundColor: colors.card }]}>
                    <Pressable onPress={handleNotificationToggle} style={styles.settingRow}>
                        <View style={styles.settingLeft}>
                            <Text style={styles.settingIcon}>🔔</Text>
                            <View>
                                <Text style={[styles.settingLabel, { color: colors.text }]}>{t.reminders}</Text>
                                <Text style={[styles.settingSubtitle, { color: notificationsEnabled ? colors.statusFresh : colors.textMuted }]}>
                                    {notificationsEnabled ? t.notificationsEnabled : t.notificationsDisabled}
                                </Text>
                            </View>
                        </View>
                        <View
                            style={[
                                styles.toggle,
                                {
                                    backgroundColor: notificationsEnabled ? colors.accent : colors.border,
                                },
                            ]}
                        >
                            <View
                                style={[
                                    styles.toggleThumb,
                                    {
                                        backgroundColor: '#fff',
                                        transform: [{ translateX: notificationsEnabled ? 20 : 0 }],
                                    },
                                ]}
                            />
                        </View>
                    </Pressable>
                </View>

                {/* Data */}
                <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>{t.data}</Text>
                <View style={[styles.card, { backgroundColor: colors.card }]}>
                    <Pressable onPress={handleExport} style={styles.settingRow}>
                        <View style={styles.settingLeft}>
                            <Text style={styles.settingIcon}>📥</Text>
                            <View>
                                <Text style={[styles.settingLabel, { color: colors.text }]}>{t.exportData}</Text>
                                <Text style={[styles.settingSubtitle, { color: colors.textMuted }]}>
                                    {t.downloadAsJson}
                                </Text>
                            </View>
                        </View>
                        <Text style={[styles.chevron, { color: colors.textMuted }]}>›</Text>
                    </Pressable>
                </View>

                {/* About */}
                <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>{t.about}</Text>
                <View style={[styles.card, { backgroundColor: colors.card }]}>
                    <View style={styles.aboutContent}>
                        <Text style={styles.aboutEmoji}>⏱️</Text>
                        <Text style={[styles.aboutTitle, { color: colors.text }]}>{t.appName}</Text>
                        <Text style={[styles.aboutVersion, { color: colors.textMuted }]}>
                            {t.version} 1.0.0
                        </Text>
                        <Text style={[styles.aboutTagline, { color: colors.textMuted }]}>
                            "{t.tagline}"
                        </Text>
                    </View>
                </View>
            </ScrollView>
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
        paddingBottom: 8,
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
    title: {
        fontSize: 20,
        fontWeight: '700',
    },
    placeholder: {
        width: 40,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        marginTop: 24,
        marginBottom: 8,
        paddingLeft: 4,
    },
    card: {
        borderRadius: 16,
        overflow: 'hidden',
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    settingIcon: {
        fontSize: 20,
    },
    settingLabel: {
        fontSize: 16,
        fontWeight: '500',
    },
    settingSubtitle: {
        fontSize: 12,
        marginTop: 2,
    },
    toggle: {
        width: 50,
        height: 30,
        borderRadius: 15,
        padding: 2,
    },
    toggleThumb: {
        width: 26,
        height: 26,
        borderRadius: 13,
    },
    languageButtons: {
        flexDirection: 'row',
        gap: 8,
    },
    langButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    langButtonText: {
        fontSize: 14,
        fontWeight: '600',
    },
    chevron: {
        fontSize: 24,
    },
    aboutContent: {
        alignItems: 'center',
        padding: 24,
    },
    aboutEmoji: {
        fontSize: 48,
        marginBottom: 12,
    },
    aboutTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 4,
    },
    aboutVersion: {
        fontSize: 14,
        marginBottom: 8,
    },
    aboutTagline: {
        fontSize: 14,
        fontStyle: 'italic',
    },
});
