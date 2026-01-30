import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DEFAULT_CATEGORIES, ACTIVITY_TEMPLATES } from '@/types/activity';
import { cn } from '@/lib/utils';
import { Plus } from 'lucide-react';

interface AddActivitySheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (activity: { name: string; emoji: string; category: string; reminderDays: number | null }) => void;
}

const EMOJI_OPTIONS = ['🌿', '💧', '🚗', '🦷', '💊', '💇', '🏠', '🛏️', '🧊', '❄️', '🐕', '🐈', '✨', '🎯', '📱', '💪', '🧹', '🌸', '☕', '📌'];

const REMINDER_OPTIONS = [
  { value: null, label: 'Yok' },
  { value: 1, label: '1 gün' },
  { value: 7, label: '1 hafta' },
  { value: 14, label: '2 hafta' },
  { value: 30, label: '1 ay' },
  { value: 90, label: '3 ay' },
  { value: 180, label: '6 ay' },
  { value: 365, label: '1 yıl' },
];

export function AddActivitySheet({ open, onOpenChange, onAdd }: AddActivitySheetProps) {
  const [step, setStep] = useState<'templates' | 'custom'>('templates');
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('📌');
  const [category, setCategory] = useState('other');
  const [reminderDays, setReminderDays] = useState<number | null>(null);

  const resetForm = () => {
    setStep('templates');
    setName('');
    setEmoji('📌');
    setCategory('other');
    setReminderDays(null);
  };

  const handleAdd = () => {
    if (!name.trim()) return;
    onAdd({ name: name.trim(), emoji, category, reminderDays });
    resetForm();
    onOpenChange(false);
  };

  const handleTemplateSelect = (template: typeof ACTIVITY_TEMPLATES[0]) => {
    onAdd({
      name: template.name,
      emoji: template.emoji,
      category: template.category,
      reminderDays: template.reminderDays,
    });
    resetForm();
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={(value) => {
      if (!value) resetForm();
      onOpenChange(value);
    }}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl">
        <SheetHeader className="pb-4">
          <SheetTitle className="text-xl">
            {step === 'templates' ? 'Aktivite Ekle' : 'Özel Aktivite'}
          </SheetTitle>
        </SheetHeader>

        {step === 'templates' ? (
          <div className="space-y-6 overflow-y-auto max-h-[calc(85vh-8rem)]">
            {/* Custom Activity Button */}
            <button
              onClick={() => setStep('custom')}
              className="w-full flex items-center gap-4 p-4 rounded-xl bg-accent/10 border-2 border-dashed border-accent/30 hover:border-accent/50 transition-colors"
            >
              <span className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <Plus className="w-6 h-6 text-accent" />
              </span>
              <div className="text-left">
                <p className="font-semibold text-foreground">Özel Aktivite Oluştur</p>
                <p className="text-sm text-muted-foreground">Kendi aktiviteni ekle</p>
              </div>
            </button>

            {/* Template Suggestions */}
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-3">Hazır Şablonlar</h3>
              <div className="grid gap-2">
                {ACTIVITY_TEMPLATES.map((template) => (
                  <button
                    key={template.name}
                    onClick={() => handleTemplateSelect(template)}
                    className="flex items-center gap-3 p-3 rounded-xl bg-card hover:bg-muted/50 transition-colors text-left"
                  >
                    <span className="text-2xl">{template.emoji}</span>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{template.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {template.reminderDays ? `Her ${template.reminderDays} gün` : 'Hatırlatma yok'}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 overflow-y-auto max-h-[calc(85vh-8rem)]">
            {/* Name Input */}
            <div className="space-y-2">
              <Label htmlFor="name">Aktivite Adı</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Örn: Bitkileri Sula"
                className="text-lg h-12"
                autoFocus
              />
            </div>

            {/* Emoji Picker */}
            <div className="space-y-2">
              <Label>Emoji</Label>
              <div className="flex flex-wrap gap-2">
                {EMOJI_OPTIONS.map((e) => (
                  <button
                    key={e}
                    onClick={() => setEmoji(e)}
                    className={cn(
                      'w-12 h-12 rounded-xl text-2xl transition-all',
                      emoji === e
                        ? 'bg-accent/20 ring-2 ring-accent scale-110'
                        : 'bg-muted/50 hover:bg-muted'
                    )}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label>Kategori</Label>
              <div className="flex flex-wrap gap-2">
                {DEFAULT_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={cn(
                      'px-3 py-2 rounded-full text-sm font-medium transition-all',
                      category === cat.id
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                    )}
                  >
                    {cat.emoji} {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Reminder */}
            <div className="space-y-2">
              <Label>Hatırlatma</Label>
              <div className="flex flex-wrap gap-2">
                {REMINDER_OPTIONS.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => setReminderDays(opt.value)}
                    className={cn(
                      'px-3 py-2 rounded-full text-sm font-medium transition-all',
                      reminderDays === opt.value
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setStep('templates')}
                className="flex-1 h-12"
              >
                Geri
              </Button>
              <Button
                onClick={handleAdd}
                disabled={!name.trim()}
                className="flex-1 h-12 bg-accent text-accent-foreground hover:bg-accent/90"
              >
                Ekle
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
