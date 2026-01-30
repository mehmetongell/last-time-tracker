import { Clock } from 'lucide-react';

interface EmptyStateProps {
  onAddFirst: () => void;
}

export function EmptyState({ onAddFirst }: EmptyStateProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 py-16 text-center animate-fade-in-up">
      <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-6">
        <Clock className="w-10 h-10 text-accent" />
      </div>
      <h2 className="text-xl font-semibold mb-2">Henüz aktivite yok</h2>
      <p className="text-muted-foreground mb-8 max-w-xs">
        "En son ne zaman yaptım?" diye merak ettiğin şeyleri ekle ve takip et.
      </p>
      <button
        onClick={onAddFirst}
        className="px-6 py-3 rounded-xl bg-accent text-accent-foreground font-semibold shadow-md hover:shadow-lg transition-shadow"
      >
        İlk Aktiviteyi Ekle
      </button>
    </div>
  );
}
