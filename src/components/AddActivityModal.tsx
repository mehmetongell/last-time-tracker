import React, { useState } from 'react';
import {
    View,
    Text,
    Modal,
    Pressable,
    TextInput,
    ScrollView,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { DEFAULT_CATEGORIES, ACTIVITY_TEMPLATES } from '../types/activity';
import { Translations } from '../i18n/translations';

interface AddActivityModalProps {
    visible: boolean;
    onClose: () => void;
    onAdd: (activity: { name: string; emoji: string; category: string; reminderDays: number | null }) => void;
}

const EMOJI_OPTIONS = ['🌿', '💧', '🚗', '🦷', '💊', '💇', '🏠', '🛏️', '🧊', '❄️', '🐕', '🐈', '✨', '🎯', '📱', '💪', '🧹', '🌸', '☕', '📌'];

type CustomReminderUnit = 'days' | 'weeks' | 'months';

export function AddActivityModal({ visible, onClose, onAdd }: AddActivityModalProps) {
    const { colors } = useTheme();
    const { t } = useLanguage();

    const [step, setStep] = useState<'templates' | 'custom'>('templates');
    const [name, setName] = useState('');
    const [emoji, setEmoji] = useState('📌');
    const [category, setCategory] = useState('other');
    const [reminderDays, setReminderDays] = useState<number | null>(null);
    const [isCustomReminder, setIsCustomReminder] = useState(false);
    const [customValue, setCustomValue] = useState('');
    const [customUnit, setCustomUnit] = useState<CustomReminderUnit>('days');

    const REMINDER_PRESETS = [
        { value: null, label: t.none },
        { value: 1, label: t.day1 },
        { value: 7, label: t.week1 },
        { value: 30, label: t.month1 },
    ];

    const resetForm = () => {
        setStep('templates');
        setName('');
        setEmoji('📌');
        setCategory('other');
        setReminderDays(null);
        setIsCustomReminder(false);
        setCustomValue('');
        setCustomUnit('days');
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    const calculateCustomDays = () => {
        const value = parseInt(customValue);
        if (isNaN(value) || value <= 0) return null;

        switch (customUnit) {
            case 'days':
                return value;
            case 'weeks':
                return value * 7;
            case 'months':
                return value * 30;
            default:
                return value;
        }
    };

    const handleAdd = () => {
        if (!name.trim()) return;
        const finalReminderDays = isCustomReminder ? calculateCustomDays() : reminderDays;
        onAdd({ name: name.trim(), emoji, category, reminderDays: finalReminderDays });
        handleClose();
    };

    const handleTemplateSelect = (template: typeof ACTIVITY_TEMPLATES[0]) => {
        const templateName = t[template.nameKey as keyof Translations] as string;
        onAdd({
            name: templateName,
            emoji: template.emoji,
            category: template.category,
            reminderDays: template.reminderDays,
        });
        handleClose();
    };

    const getCategoryName = (cat: typeof DEFAULT_CATEGORIES[0]) => {
        return t[cat.nameKey as keyof Translations] as string;
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            presentationStyle="pageSheet"
            onRequestClose={handleClose}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[styles.container, { backgroundColor: colors.background }]}
            >
                {/* Header */}
                <View style={[styles.header, { borderBottomColor: colors.border }]}>
                    <Text style={[styles.title, { color: colors.text }]}>
                        {step === 'templates' ? t.addActivity : t.customActivity}
                    </Text>
                    <Pressable onPress={handleClose} style={styles.closeButton}>
                        <Text style={[styles.closeText, { color: colors.textMuted }]}>✕</Text>
                    </Pressable>
                </View>

                <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                    {step === 'templates' ? (
                        <>
                            {/* Custom Activity Button */}
                            <Pressable
                                onPress={() => setStep('custom')}
                                style={[
                                    styles.customButton,
                                    {
                                        backgroundColor: colors.accent + '15',
                                        borderColor: colors.accent + '40',
                                    },
                                ]}
                            >
                                <View style={[styles.customIcon, { backgroundColor: colors.accent + '30' }]}>
                                    <Text style={styles.plusIcon}>+</Text>
                                </View>
                                <View style={styles.customTextContainer}>
                                    <Text style={[styles.customTitle, { color: colors.text }]}>
                                        {t.createCustomActivity}
                                    </Text>
                                    <Text style={[styles.customSubtitle, { color: colors.textMuted }]}>
                                        {t.addYourOwn}
                                    </Text>
                                </View>
                            </Pressable>

                            {/* Templates */}
                            <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
                                {t.readyTemplates}
                            </Text>
                            {ACTIVITY_TEMPLATES.map((template) => (
                                <Pressable
                                    key={template.nameKey}
                                    onPress={() => handleTemplateSelect(template)}
                                    style={[styles.templateItem, { backgroundColor: colors.card }]}
                                >
                                    <Text style={styles.templateEmoji}>{template.emoji}</Text>
                                    <View style={styles.templateContent}>
                                        <Text style={[styles.templateName, { color: colors.text }]}>
                                            {t[template.nameKey as keyof Translations] as string}
                                        </Text>
                                        <Text style={[styles.templateReminder, { color: colors.textMuted }]}>
                                            {template.reminderDays
                                                ? t.everyNDays.replace('{n}', String(template.reminderDays))
                                                : t.noReminder}
                                        </Text>
                                    </View>
                                </Pressable>
                            ))}
                        </>
                    ) : (
                        <>
                            {/* Name Input */}
                            <Text style={[styles.label, { color: colors.text }]}>{t.activityName}</Text>
                            <TextInput
                                value={name}
                                onChangeText={setName}
                                placeholder={t.activityNamePlaceholder}
                                placeholderTextColor={colors.textMuted}
                                style={[
                                    styles.input,
                                    {
                                        backgroundColor: colors.card,
                                        color: colors.text,
                                        borderColor: colors.border,
                                    },
                                ]}
                                autoFocus
                            />

                            {/* Emoji Picker */}
                            <Text style={[styles.label, { color: colors.text }]}>{t.emoji}</Text>
                            <View style={styles.emojiGrid}>
                                {EMOJI_OPTIONS.map((e) => (
                                    <Pressable
                                        key={e}
                                        onPress={() => setEmoji(e)}
                                        style={[
                                            styles.emojiButton,
                                            {
                                                backgroundColor: emoji === e ? colors.accent + '30' : colors.card,
                                                borderColor: emoji === e ? colors.accent : 'transparent',
                                            },
                                        ]}
                                    >
                                        <Text style={styles.emojiText}>{e}</Text>
                                    </Pressable>
                                ))}
                            </View>

                            {/* Category */}
                            <Text style={[styles.label, { color: colors.text }]}>{t.category}</Text>
                            <View style={styles.categoryGrid}>
                                {DEFAULT_CATEGORIES.map((cat) => (
                                    <Pressable
                                        key={cat.id}
                                        onPress={() => setCategory(cat.id)}
                                        style={[
                                            styles.categoryButton,
                                            {
                                                backgroundColor: category === cat.id ? colors.accent : colors.card,
                                            },
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.categoryText,
                                                { color: category === cat.id ? colors.accentText : colors.text },
                                            ]}
                                        >
                                            {cat.emoji} {getCategoryName(cat)}
                                        </Text>
                                    </Pressable>
                                ))}
                            </View>

                            {/* Reminder */}
                            <Text style={[styles.label, { color: colors.text }]}>{t.reminder}</Text>
                            <View style={styles.reminderGrid}>
                                {REMINDER_PRESETS.map((opt) => (
                                    <Pressable
                                        key={opt.label}
                                        onPress={() => {
                                            setIsCustomReminder(false);
                                            setReminderDays(opt.value);
                                        }}
                                        style={[
                                            styles.reminderButton,
                                            {
                                                backgroundColor:
                                                    !isCustomReminder && reminderDays === opt.value
                                                        ? colors.accent
                                                        : colors.card,
                                            },
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.reminderText,
                                                {
                                                    color:
                                                        !isCustomReminder && reminderDays === opt.value
                                                            ? colors.accentText
                                                            : colors.text,
                                                },
                                            ]}
                                        >
                                            {opt.label}
                                        </Text>
                                    </Pressable>
                                ))}
                                <Pressable
                                    onPress={() => setIsCustomReminder(true)}
                                    style={[
                                        styles.reminderButton,
                                        {
                                            backgroundColor: isCustomReminder ? colors.accent : colors.card,
                                        },
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.reminderText,
                                            { color: isCustomReminder ? colors.accentText : colors.text },
                                        ]}
                                    >
                                        {t.custom}
                                    </Text>
                                </Pressable>
                            </View>

                            {/* Custom Reminder Input */}
                            {isCustomReminder && (
                                <View style={[styles.customReminderContainer, { backgroundColor: colors.card }]}>
                                    <TextInput
                                        value={customValue}
                                        onChangeText={setCustomValue}
                                        keyboardType="number-pad"
                                        placeholder="7"
                                        placeholderTextColor={colors.textMuted}
                                        style={[
                                            styles.customReminderInput,
                                            {
                                                backgroundColor: colors.background,
                                                color: colors.text,
                                                borderColor: colors.border,
                                            },
                                        ]}
                                    />
                                    <View style={styles.unitButtons}>
                                        {[
                                            { value: 'days' as CustomReminderUnit, label: t.day },
                                            { value: 'weeks' as CustomReminderUnit, label: t.week },
                                            { value: 'months' as CustomReminderUnit, label: t.month },
                                        ].map((unit) => (
                                            <Pressable
                                                key={unit.value}
                                                onPress={() => setCustomUnit(unit.value)}
                                                style={[
                                                    styles.unitButton,
                                                    {
                                                        backgroundColor:
                                                            customUnit === unit.value ? colors.accent : colors.background,
                                                    },
                                                ]}
                                            >
                                                <Text
                                                    style={[
                                                        styles.unitText,
                                                        {
                                                            color: customUnit === unit.value ? colors.accentText : colors.text,
                                                        },
                                                    ]}
                                                >
                                                    {unit.label}
                                                </Text>
                                            </Pressable>
                                        ))}
                                    </View>
                                </View>
                            )}

                            {/* Actions */}
                            <View style={styles.actions}>
                                <Pressable
                                    onPress={() => setStep('templates')}
                                    style={[styles.backButton, { borderColor: colors.border }]}
                                >
                                    <Text style={[styles.backButtonText, { color: colors.text }]}>{t.back}</Text>
                                </Pressable>
                                <Pressable
                                    onPress={handleAdd}
                                    disabled={!name.trim()}
                                    style={[
                                        styles.addButton,
                                        {
                                            backgroundColor: name.trim() ? colors.accent : colors.textMuted,
                                        },
                                    ]}
                                >
                                    <Text style={[styles.addButtonText, { color: colors.accentText }]}>{t.add}</Text>
                                </Pressable>
                            </View>
                        </>
                    )}
                </ScrollView>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,
        borderBottomWidth: 1,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
    },
    closeButton: {
        position: 'absolute',
        right: 20,
        padding: 8,
    },
    closeText: {
        fontSize: 20,
    },
    content: {
        flex: 1,
        padding: 20,
    },
    customButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        borderWidth: 2,
        borderStyle: 'dashed',
        marginBottom: 24,
    },
    customIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    plusIcon: {
        fontSize: 24,
        fontWeight: '600',
    },
    customTextContainer: {
        flex: 1,
    },
    customTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    customSubtitle: {
        fontSize: 14,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 12,
    },
    templateItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        borderRadius: 12,
        marginBottom: 8,
    },
    templateEmoji: {
        fontSize: 24,
        marginRight: 14,
    },
    templateContent: {
        flex: 1,
    },
    templateName: {
        fontSize: 16,
        fontWeight: '500',
        marginBottom: 2,
    },
    templateReminder: {
        fontSize: 12,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 10,
        marginTop: 20,
    },
    input: {
        height: 48,
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        borderWidth: 1,
    },
    emojiGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    emojiButton: {
        width: 48,
        height: 48,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
    },
    emojiText: {
        fontSize: 24,
    },
    categoryGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    categoryButton: {
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 20,
    },
    categoryText: {
        fontSize: 14,
        fontWeight: '500',
    },
    reminderGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    reminderButton: {
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 20,
    },
    reminderText: {
        fontSize: 14,
        fontWeight: '500',
    },
    customReminderContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 12,
        marginTop: 12,
        gap: 8,
    },
    customReminderInput: {
        width: 60,
        height: 40,
        borderRadius: 8,
        textAlign: 'center',
        fontSize: 16,
        borderWidth: 1,
    },
    unitButtons: {
        flexDirection: 'row',
        gap: 6,
    },
    unitButton: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
    },
    unitText: {
        fontSize: 14,
        fontWeight: '500',
    },
    actions: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 32,
        marginBottom: 40,
    },
    backButton: {
        flex: 1,
        height: 50,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
    },
    backButtonText: {
        fontSize: 16,
        fontWeight: '600',
    },
    addButton: {
        flex: 1,
        height: 50,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    addButtonText: {
        fontSize: 16,
        fontWeight: '600',
    },
});
