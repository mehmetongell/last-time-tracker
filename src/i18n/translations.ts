export type Language = 'tr' | 'en';

export interface Translations {
    appName: string;
    appTagline: string;

    cancel: string;
    delete: string;
    back: string;
    add: string;
    save: string;
    done: string;

    whenDidYouDoIt: string;
    noActivitiesYet: string;
    addFirstActivity: string;

    justNow: string;
    minutesAgo: string;
    hoursAgo: string;
    yesterday: string;
    daysAgo: string;
    weekAgo: string;
    weeksAgo: string;
    monthAgo: string;
    monthsAgo: string;
    yearAgo: string;
    yearsAgo: string;
    neverDone: string;
    doneToday: string;
    daysHavePassed: string;

    deleteActivity: string;
    deleteActivityConfirm: string;
    records: string;
    lastRecords: string;
    noReminder: string;
    everyDay: string;
    everyWeek: string;
    every2Weeks: string;
    everyMonth: string;
    every3Months: string;
    every6Months: string;
    everyYear: string;
    everyNDays: string;

    addActivity: string;
    customActivity: string;
    createCustomActivity: string;
    addYourOwn: string;
    readyTemplates: string;
    activityName: string;
    activityNamePlaceholder: string;
    emoji: string;
    category: string;
    reminder: string;
    none: string;
    day1: string;
    week1: string;
    month1: string;
    custom: string;
    day: string;
    week: string;
    month: string;

    catHome: string;
    catHealth: string;
    catCar: string;
    catPet: string;
    catPersonal: string;
    catPlants: string;
    catOther: string;

    tplWaterPlants: string;
    tplWaterFilter: string;
    tplCarMaintenance: string;
    tplDentist: string;
    tplHaircut: string;
    tplACFilter: string;
    tplVitamins: string;
    tplPetVaccine: string;
    tplBedSheets: string;
    tplFridgeClean: string;

    settings: string;
    appearance: string;
    darkMode: string;
    notifications: string;
    reminders: string;
    pushNotifications: string;
    notificationsEnabled: string;
    notificationsDisabled: string;
    enableNotifications: string;
    reminderBodyToday: string;
    reminderBodyTomorrow: string;
    data: string;
    exportData: string;
    downloadAsJson: string;
    about: string;
    version: string;
    tagline: string;
    language: string;
    turkish: string;
    english: string;
}

export const translations: Record<Language, Translations> = {
    tr: {
        appName: 'En Son Ne Zaman',
        appTagline: 'Ne zaman yaptın?',

        cancel: 'İptal',
        delete: 'Sil',
        back: 'Geri',
        add: 'Ekle',
        save: 'Kaydet',
        done: 'Yaptım!',

        whenDidYouDoIt: 'Ne zaman yaptın?',
        noActivitiesYet: 'Henüz aktivite yok',
        addFirstActivity: 'İlk aktiviteni ekle',

        justNow: 'Az önce',
        minutesAgo: 'dakika önce',
        hoursAgo: 'saat önce',
        yesterday: 'Dün',
        daysAgo: 'gün önce',
        weekAgo: '1 hafta önce',
        weeksAgo: 'hafta önce',
        monthAgo: '1 ay önce',
        monthsAgo: 'ay önce',
        yearAgo: '1 yıl önce',
        yearsAgo: 'yıl önce',
        neverDone: 'Henüz yapılmadı',
        doneToday: 'Bugün yapıldı',
        daysHavePassed: 'gün oldu',

        deleteActivity: 'Aktiviteyi Sil?',
        deleteActivityConfirm: 'aktivitesi ve tüm geçmişi silinecek. Bu işlem geri alınamaz.',
        records: 'kayıt',
        lastRecords: 'Son Kayıtlar',
        noReminder: 'Hatırlatma yok',
        everyDay: 'Her gün',
        everyWeek: 'Her hafta',
        every2Weeks: 'Her 2 hafta',
        everyMonth: 'Her ay',
        every3Months: 'Her 3 ay',
        every6Months: 'Her 6 ay',
        everyYear: 'Her yıl',
        everyNDays: 'Her {n} gün',

        addActivity: 'Aktivite Ekle',
        customActivity: 'Özel Aktivite',
        createCustomActivity: 'Özel Aktivite Oluştur',
        addYourOwn: 'Kendi aktiviteni ekle',
        readyTemplates: 'Hazır Şablonlar',
        activityName: 'Aktivite Adı',
        activityNamePlaceholder: 'Örn: Bitkileri Sula',
        emoji: 'Emoji',
        category: 'Kategori',
        reminder: 'Hatırlatma',
        none: 'Yok',
        day1: '1 gün',
        week1: '1 hafta',
        month1: '1 ay',
        custom: 'Özel',
        day: 'Gün',
        week: 'Hafta',
        month: 'Ay',

        catHome: 'Ev İşleri',
        catHealth: 'Sağlık',
        catCar: 'Araba',
        catPet: 'Evcil Hayvan',
        catPersonal: 'Kişisel Bakım',
        catPlants: 'Bitkiler',
        catOther: 'Diğer',

        tplWaterPlants: 'Bitkileri Sula',
        tplWaterFilter: 'Su Filtresi Değiştir',
        tplCarMaintenance: 'Araba Bakımı',
        tplDentist: 'Diş Hekimi',
        tplHaircut: 'Saç Kesimi',
        tplACFilter: 'Klima Filtresi',
        tplVitamins: 'Vitamin Al',
        tplPetVaccine: 'Evcil Hayvan Aşısı',
        tplBedSheets: 'Yatak Çarşafları',
        tplFridgeClean: 'Buzdolabı Temizliği',

        settings: 'Ayarlar',
        appearance: 'Görünüm',
        darkMode: 'Karanlık Mod',
        notifications: 'Bildirimler',
        reminders: 'Hatırlatmalar',
        pushNotifications: 'Push bildirimleri',
        notificationsEnabled: 'Bildirimler açık',
        notificationsDisabled: 'Bildirimler kapalı',
        enableNotifications: 'Bildirimleri Aç',
        reminderBodyToday: 'Bugün yapma zamanı geldi! 🎯',
        reminderBodyTomorrow: 'Yarın yapma zamanı! Hatırlatma 📅',
        data: 'Veri',
        exportData: 'Veriyi Dışa Aktar',
        downloadAsJson: 'JSON formatında indir',
        about: 'Hakkında',
        version: 'Versiyon',
        tagline: 'Hatırlamak zorunda kalmayın',
        language: 'Dil',
        turkish: 'Türkçe',
        english: 'English',
    },
    en: {
        appName: 'Last Time',
        appTagline: 'When did you do it?',

        cancel: 'Cancel',
        delete: 'Delete',
        back: 'Back',
        add: 'Add',
        save: 'Save',
        done: 'Done!',

        whenDidYouDoIt: 'When did you do it?',
        noActivitiesYet: 'No activities yet',
        addFirstActivity: 'Add your first activity',

        justNow: 'Just now',
        minutesAgo: 'minutes ago',
        hoursAgo: 'hours ago',
        yesterday: 'Yesterday',
        daysAgo: 'days ago',
        weekAgo: '1 week ago',
        weeksAgo: 'weeks ago',
        monthAgo: '1 month ago',
        monthsAgo: 'months ago',
        yearAgo: '1 year ago',
        yearsAgo: 'years ago',
        neverDone: 'Never done',
        doneToday: 'Done today',
        daysHavePassed: 'days passed',

        deleteActivity: 'Delete Activity?',
        deleteActivityConfirm: 'activity and all its history will be deleted. This cannot be undone.',
        records: 'records',
        lastRecords: 'Recent Records',
        noReminder: 'No reminder',
        everyDay: 'Every day',
        everyWeek: 'Every week',
        every2Weeks: 'Every 2 weeks',
        everyMonth: 'Every month',
        every3Months: 'Every 3 months',
        every6Months: 'Every 6 months',
        everyYear: 'Every year',
        everyNDays: 'Every {n} days',

        addActivity: 'Add Activity',
        customActivity: 'Custom Activity',
        createCustomActivity: 'Create Custom Activity',
        addYourOwn: 'Add your own activity',
        readyTemplates: 'Ready Templates',
        activityName: 'Activity Name',
        activityNamePlaceholder: 'E.g., Water Plants',
        emoji: 'Emoji',
        category: 'Category',
        reminder: 'Reminder',
        none: 'None',
        day1: '1 day',
        week1: '1 week',
        month1: '1 month',
        custom: 'Custom',
        day: 'Day',
        week: 'Week',
        month: 'Month',

        catHome: 'Home',
        catHealth: 'Health',
        catCar: 'Car',
        catPet: 'Pet',
        catPersonal: 'Personal Care',
        catPlants: 'Plants',
        catOther: 'Other',

        tplWaterPlants: 'Water Plants',
        tplWaterFilter: 'Replace Water Filter',
        tplCarMaintenance: 'Car Maintenance',
        tplDentist: 'Dentist',
        tplHaircut: 'Haircut',
        tplACFilter: 'AC Filter',
        tplVitamins: 'Take Vitamins',
        tplPetVaccine: 'Pet Vaccine',
        tplBedSheets: 'Bed Sheets',
        tplFridgeClean: 'Clean Fridge',

        settings: 'Settings',
        appearance: 'Appearance',
        darkMode: 'Dark Mode',
        notifications: 'Notifications',
        reminders: 'Reminders',
        pushNotifications: 'Push notifications',
        notificationsEnabled: 'Notifications enabled',
        notificationsDisabled: 'Notifications disabled',
        enableNotifications: 'Enable Notifications',
        reminderBodyToday: "It's time to do this today! 🎯",
        reminderBodyTomorrow: 'Reminder: Due tomorrow! 📅',
        data: 'Data',
        exportData: 'Export Data',
        downloadAsJson: 'Download as JSON',
        about: 'About',
        version: 'Version',
        tagline: "Don't have to remember",
        language: 'Language',
        turkish: 'Türkçe',
        english: 'English',
    },
};
