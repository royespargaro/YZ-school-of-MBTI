import { WifiOff } from 'lucide-react';
import { Lang } from '../data/mbtiData';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface OfflineIndicatorProps {
  lang: Lang;
}

export function OfflineIndicator({ lang }: OfflineIndicatorProps) {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-16 md:bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-md border border-[#D99B43]/50 bg-[#191714]/95 px-3 py-2 text-xs font-medium text-[#F3EFE6] shadow-lg backdrop-blur-sm"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#D99B43] shrink-0" aria-hidden="true" />
      <span>
        {lang === 'id'
          ? 'Mode Offline — konten tersimpan tersedia'
          : 'Offline mode — cached pages active'}
      </span>
    </div>
  );
}
