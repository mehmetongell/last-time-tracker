import React, { useState, Component, ErrorInfo, ReactNode } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { LanguageProvider } from './src/contexts/LanguageContext';
import { ThemeProvider, useTheme } from './src/contexts/ThemeContext';
import { NotificationProvider } from './src/contexts/NotificationContext';
import { HomeScreen } from './src/screens/HomeScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { ActivityDetailScreen } from './src/screens/ActivityDetailScreen';
import { Activity } from './src/types/activity';

type Screen = 'home' | 'settings' | 'detail';

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
    state = { hasError: false };

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('App Error:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorEmoji}>😔</Text>
                    <Text style={styles.errorTitle}>Bir şeyler yanlış gitti</Text>
                    <Pressable
                        style={styles.errorButton}
                        onPress={() => this.setState({ hasError: false })}
                    >
                        <Text style={styles.errorButtonText}>Tekrar Dene</Text>
                    </Pressable>
                </View>
            );
        }
        return this.props.children;
    }
}

function AppContent() {
    const { isDark } = useTheme();
    const [currentScreen, setCurrentScreen] = useState<Screen>('home');
    const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

    const navigateToSettings = () => setCurrentScreen('settings');
    const navigateToDetail = (activity: Activity) => {
        setSelectedActivity(activity);
        setCurrentScreen('detail');
    };
    const navigateToHome = () => {
        setSelectedActivity(null);
        setCurrentScreen('home');
    };

    return (
        <>
            <StatusBar style={isDark ? 'light' : 'dark'} />
            {currentScreen === 'home' && (
                <HomeScreen
                    onNavigateToSettings={navigateToSettings}
                    onNavigateToDetail={navigateToDetail}
                />
            )}
            {currentScreen === 'settings' && (
                <SettingsScreen onBack={navigateToHome} />
            )}
            {currentScreen === 'detail' && selectedActivity && (
                <ActivityDetailScreen activity={selectedActivity} onBack={navigateToHome} />
            )}
        </>
    );
}

export default function App() {
    return (
        <ErrorBoundary>
            <LanguageProvider>
                <ThemeProvider>
                    <NotificationProvider>
                        <AppContent />
                    </NotificationProvider>
                </ThemeProvider>
            </LanguageProvider>
        </ErrorBoundary>
    );
}

const styles = StyleSheet.create({
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1a1a2e',
        padding: 24,
    },
    errorEmoji: {
        fontSize: 64,
        marginBottom: 16,
    },
    errorTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: 24,
    },
    errorButton: {
        backgroundColor: '#22c55e',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
    },
    errorButtonText: {
        color: '#ffffff',
        fontWeight: '600',
        fontSize: 16,
    },
});
