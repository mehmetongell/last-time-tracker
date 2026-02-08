import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

interface EmptyStateProps {
    onAddFirst: () => void;
}

export function EmptyState({ onAddFirst }: EmptyStateProps) {
    const { colors } = useTheme();
    const { t } = useLanguage();

    return (
        <View style={styles.container}>
            <Text style={styles.emoji}>⏱️</Text>
            <Text style={[styles.title, { color: colors.text }]}>{t.noActivitiesYet}</Text>
            <Text style={[styles.subtitle, { color: colors.textMuted }]}>
                {t.whenDidYouDoIt}
            </Text>
            <Pressable
                onPress={onAddFirst}
                style={({ pressed }) => [
                    styles.button,
                    {
                        backgroundColor: colors.accent,
                        opacity: pressed ? 0.9 : 1,
                    },
                ]}
            >
                <Text style={[styles.buttonText, { color: colors.accentText }]}>
                    + {t.addFirstActivity}
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
    },
    emoji: {
        fontSize: 64,
        marginBottom: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 32,
    },
    button: {
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 12,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
    },
});
