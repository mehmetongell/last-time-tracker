# Last Time Tracker ⏱️

A beautiful React Native mobile application to track when you last did recurring activities. Never forget when you watered your plants, changed your water filter, or had your last dentist appointment!


## ✨ Features

- **Activity Tracking** - Track when you last did any recurring activity
- **Smart Reminders** - Get push notifications before activities are due
- **Visual Status Indicators** - Green (fresh), yellow (approaching), red (overdue)
- **Pre-built Templates** - Quick-add common activities like watering plants, car maintenance, etc.
- **Custom Activities** - Create your own activities with custom names, emojis, and reminder intervals
- **Activity History** - View the last 50 times you completed each activity
- **Dark/Light Mode** - Beautiful themes that follow system preferences
- **Multi-language Support** - Turkish and English
- **Offline-First** - All data stored locally with AsyncStorage
- **Data Export** - Export your data as JSON for backup

## 🛠️ Tech Stack

- **Framework**: [Expo](https://expo.dev/) SDK 54
- **Language**: TypeScript
- **UI**: React Native (no external UI libraries)
- **Storage**: @react-native-async-storage/async-storage
- **Notifications**: expo-notifications
- **Date Handling**: date-fns
- **Architecture**: React Context + Custom Hooks

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ActivityCard.tsx
│   ├── AddActivityModal.tsx
│   ├── DoneButton.tsx
│   └── EmptyState.tsx
├── contexts/            # React Context providers
│   ├── LanguageContext.tsx
│   ├── NotificationContext.tsx
│   └── ThemeContext.tsx
├── hooks/               # Custom React hooks
│   └── useActivities.ts
├── i18n/                # Internationalization
│   └── translations.ts
├── screens/             # Main app screens
│   ├── ActivityDetailScreen.tsx
│   ├── HomeScreen.tsx
│   └── SettingsScreen.tsx
├── types/               # TypeScript type definitions
│   └── activity.ts
└── utils/               # Utility functions
    ├── notificationService.ts
    └── timeHelpers.ts
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator or Android Emulator (or Expo Go app on physical device)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/last-time-tracker.git
   cd last-time-tracker
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Run on your device:
   - **iOS Simulator**: Press `i`
   - **Android Emulator**: Press `a`
   - **Expo Go**: Scan the QR code with Expo Go app

### Building for Production

```bash
# Build for iOS
npx expo build:ios

# Build for Android
npx expo build:android

# Or use EAS Build (recommended)
npx eas build --platform all
```

## 📋 Activity Templates

The app includes pre-built templates for common activities:

| Template | Category | Default Reminder |
|----------|----------|------------------|
| 🌿 Water Plants | Plants | 7 days |
| 💧 Replace Water Filter | Home | 30 days |
| 🚗 Car Maintenance | Car | 90 days |
| 🦷 Dentist | Health | 180 days |
| 💇 Haircut | Personal | 30 days |
| ❄️ AC Filter | Home | 90 days |
| 💊 Take Vitamins | Health | 1 day |
| 🐕 Pet Vaccine | Pet | 365 days |
| 🛏️ Bed Sheets | Home | 14 days |
| 🧊 Clean Fridge | Home | 30 days |

## 🎨 Customization

### Adding New Languages

1. Open `src/i18n/translations.ts`
2. Add a new key to the `Language` type
3. Add translations to the `translations` object

### Modifying Theme Colors

Edit the color values in `src/contexts/ThemeContext.tsx`:
- `lightColors` for light mode
- `darkColors` for dark mode

### Adding New Activity Templates

Add new templates in `src/types/activity.ts` under `ACTIVITY_TEMPLATES`:

```typescript
{
  nameKey: 'tplYourTemplate',
  emoji: '🎯',
  category: 'personal',
  reminderDays: 7,
}
```

## 🔔 Notifications

The app schedules two types of notifications for each activity:
- **Tomorrow reminder**: 10:00 AM the day before the activity is due
- **Today reminder**: 9:00 AM on the day the activity is due

> **Note**: Push notifications require a development build. They won't work in Expo Go.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 👤 Author

**Mehmet Öngel**

- GitHub: [@mehmetongell](https://github.com/mehmetongell)

## 🙏 Acknowledgments

- [Expo](https://expo.dev/) for the amazing development platform
- [date-fns](https://date-fns.org/) for date manipulation utilities
- All contributors who help improve this project
