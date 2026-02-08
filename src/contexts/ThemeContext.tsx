import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'react-native';

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeColors {
    background: string;
    card: string;
    text: string;
    textMuted: string;
    accent: string;
    accentText: string;
    border: string;
    statusFresh: string;
    statusApproaching: string;
    statusOverdue: string;
    destructive: string;
}

interface ThemeContextType {
    isDark: boolean;
    themeMode: ThemeMode;
    setThemeMode: (mode: ThemeMode) => void;
    colors: ThemeColors;
}

const lightColors: ThemeColors = {
    background: '#f8f9fa',
    card: '#ffffff',
    text: '#1a1a2e',
    textMuted: '#6b7280',
    accent: '#22c55e',
    accentText: '#ffffff',
    border: '#e5e7eb',
    statusFresh: '#22c55e',
    statusApproaching: '#f59e0b',
    statusOverdue: '#ef4444',
    destructive: '#ef4444',
};

const darkColors: ThemeColors = {
    background: '#1a1a2e',
    card: '#2d2d44',
    text: '#f8f9fa',
    textMuted: '#9ca3af',
    accent: '#4ade80',
    accentText: '#1a1a2e',
    border: '#374151',
    statusFresh: '#4ade80',
    statusApproaching: '#fbbf24',
    statusOverdue: '#f87171',
    destructive: '#f87171',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_KEY = 'app_theme';

export function ThemeProvider({ children }: { children: ReactNode }) {
    const systemColorScheme = useColorScheme();
    const [themeMode, setThemeModeState] = useState<ThemeMode>('system');

    useEffect(() => {
        loadTheme();
    }, []);

    const loadTheme = async () => {
        try {
            const saved = await AsyncStorage.getItem(THEME_KEY);
            if (saved === 'light' || saved === 'dark' || saved === 'system') {
                setThemeModeState(saved);
            }
        } catch (error) {
            console.error('Failed to load theme preference:', error);
        }
    };

    const setThemeMode = async (mode: ThemeMode) => {
        try {
            await AsyncStorage.setItem(THEME_KEY, mode);
            setThemeModeState(mode);
        } catch (error) {
            console.error('Failed to save theme preference:', error);
        }
    };

    const isDark =
        themeMode === 'dark' || (themeMode === 'system' && systemColorScheme === 'dark');

    return (
        <ThemeContext.Provider
            value={{
                isDark,
                themeMode,
                setThemeMode,
                colors: isDark ? darkColors : lightColors,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
