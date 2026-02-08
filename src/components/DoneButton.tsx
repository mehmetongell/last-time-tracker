import React, { useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { differenceInDays, differenceInHours } from 'date-fns';

interface DoneButtonProps {
    onDone: () => void;
    lastDone: string | null;
    reminderDays: number | null;
}

export function DoneButton({ onDone, lastDone, reminderDays }: DoneButtonProps) {
    const { colors } = useTheme();
    const { t, language } = useLanguage();
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const isDisabled = (() => {
        if (!lastDone || !reminderDays) return false;

        const lastDoneDate = new Date(lastDone);
        const now = new Date();
        const daysSinceLastDone = differenceInDays(now, lastDoneDate);

        return daysSinceLastDone < reminderDays;
    })();

    const getRemainingTime = () => {
        if (!lastDone || !reminderDays) return null;

        const lastDoneDate = new Date(lastDone);
        const now = new Date();
        const daysSinceLastDone = differenceInDays(now, lastDoneDate);
        const remainingDays = reminderDays - daysSinceLastDone;

        if (remainingDays <= 0) return null;

        if (remainingDays === 1) {
            const hoursSince = differenceInHours(now, lastDoneDate);
            const remainingHours = (reminderDays * 24) - hoursSince;
            if (remainingHours > 0 && remainingHours < 24) {
                return language === 'tr'
                    ? `${remainingHours} saat sonra tekrar yapabilirsiniz`
                    : `Available again in ${remainingHours} hours`;
            }
        }

        return language === 'tr'
            ? `${remainingDays} gün sonra tekrar yapabilirsiniz`
            : `Available again in ${remainingDays} days`;
    };

    const handlePress = () => {
        if (isDisabled) return;

        Animated.sequence([
            Animated.timing(scaleAnim, {
                toValue: 0.9,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
                toValue: 1.1,
                duration: 150,
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 100,
                useNativeDriver: true,
            }),
        ]).start();

        onDone();
    };

    const remainingTime = getRemainingTime();

    return (
        <View>
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <Pressable
                    onPress={handlePress}
                    disabled={isDisabled}
                    style={({ pressed }) => [
                        styles.button,
                        {
                            backgroundColor: isDisabled
                                ? colors.textMuted
                                : colors.accent,
                            opacity: isDisabled ? 0.5 : (pressed ? 0.9 : 1),
                        },
                    ]}
                >
                    <Text style={[styles.checkmark, { opacity: isDisabled ? 0.7 : 1 }]}>
                        {isDisabled ? '⏳' : '✓'}
                    </Text>
                    <Text style={[styles.text, { color: colors.accentText, opacity: isDisabled ? 0.7 : 1 }]}>
                        {isDisabled ? (language === 'tr' ? 'Yakında' : 'Soon') : t.done}
                    </Text>
                </Pressable>
            </Animated.View>
            {isDisabled && remainingTime && (
                <Text style={[styles.remainingText, { color: colors.textMuted }]}>
                    {remainingTime}
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    checkmark: {
        fontSize: 24,
        marginRight: 8,
        color: 'white',
    },
    text: {
        fontSize: 18,
        fontWeight: '700',
    },
    remainingText: {
        textAlign: 'center',
        marginTop: 12,
        fontSize: 14,
    },
});
