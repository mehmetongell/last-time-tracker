import { ArrowLeft, Moon, Sun, Bell, Download, Github } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Switch } from '@/components/ui/switch';
import { useState, useEffect } from 'react';

const Settings = () => {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);
  }, []);

  const toggleTheme = () => {
    const newValue = !isDark;
    setIsDark(newValue);
    if (newValue) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleExport = () => {
    const data = localStorage.getItem('lasttime_activities');
    if (!data) return;

    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lasttime-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="flex items-center gap-4 p-6 pt-14">
        <button
          onClick={() => navigate('/')}
          className="w-10 h-10 rounded-full bg-card flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold">Ayarlar</h1>
      </header>

      {/* Settings List */}
      <div className="px-6 space-y-4">
        {/* Appearance */}
        <div className="space-y-2">
          <h2 className="text-sm font-medium text-muted-foreground px-1">Görünüm</h2>
          <div className="bg-card rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                {isDark ? (
                  <Moon className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <Sun className="w-5 h-5 text-muted-foreground" />
                )}
                <span className="font-medium">Karanlık Mod</span>
              </div>
              <Switch checked={isDark} onCheckedChange={toggleTheme} />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="space-y-2">
          <h2 className="text-sm font-medium text-muted-foreground px-1">Bildirimler</h2>
          <div className="bg-card rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <div>
                  <span className="font-medium">Hatırlatmalar</span>
                  <p className="text-xs text-muted-foreground">Push bildirimleri</p>
                </div>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>
          </div>
        </div>

        {/* Data */}
        <div className="space-y-2">
          <h2 className="text-sm font-medium text-muted-foreground px-1">Veri</h2>
          <div className="bg-card rounded-2xl overflow-hidden">
            <button
              onClick={handleExport}
              className="w-full flex items-center gap-3 p-4 text-left hover:bg-muted/50 transition-colors"
            >
              <Download className="w-5 h-5 text-muted-foreground" />
              <div>
                <span className="font-medium">Veriyi Dışa Aktar</span>
                <p className="text-xs text-muted-foreground">JSON formatında indir</p>
              </div>
            </button>
          </div>
        </div>

        {/* About */}
        <div className="space-y-2">
          <h2 className="text-sm font-medium text-muted-foreground px-1">Hakkında</h2>
          <div className="bg-card rounded-2xl overflow-hidden">
            <div className="p-4 text-center">
              <p className="text-3xl mb-2">⏱️</p>
              <p className="font-semibold text-lg">Last Time</p>
              <p className="text-sm text-muted-foreground">Versiyon 1.0.0</p>
              <p className="text-xs text-muted-foreground mt-2">
                "Hatırlamak zorunda kalmayın"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
