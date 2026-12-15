import { useEffect, useState } from 'react';
import { Download, MoreVertical, Share, Smartphone, X } from 'lucide-react';
import { Lang } from '../data/mbtiData';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  lang: Lang;
  compact?: boolean;
}

export function PWAInstallButton({ lang, compact = false }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [guideMode, setGuideMode] = useState<'ios' | 'android' | null>(null);

  useEffect(() => {
    if (!guideMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setGuideMode(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guideMode]);

  if (isInstalled) {
    return null;
  }

  const label = lang === 'id' ? 'Pasang Aplikasi' : 'Install App';
  const shortLabel = lang === 'id' ? 'Pasang' : 'Install';

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    if (isIOS) {
      setGuideMode('ios');
      return;
    }
    if (isAndroid) {
      setGuideMode('android');
    }
  };

  if (!isInstallable && !isIOS && !isAndroid) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label={label}
        title={label}
        className={
          compact
            ? 'min-h-[38px] min-w-[38px] sm:min-w-0 inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 border border-[#D99B43]/45 bg-[#191714]/80 text-[#D99B43] text-xs font-medium rounded-md hover:bg-[#D99B43] hover:text-[#12110F] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D99B43]'
            : 'min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#D99B43]/45 bg-[#191714]/65 backdrop-blur-sm text-[#D99B43] text-sm font-medium rounded-md hover:bg-[#D99B43]/14 hover:border-[#D99B43] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-3'
        }
      >
        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className={compact ? 'hidden sm:inline' : 'inline'}>
          {compact ? shortLabel : label}
        </span>
      </button>

      {guideMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setGuideMode(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-guide-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm border border-[#F3EFE6]/14 rounded-lg bg-[#12110F] p-5 space-y-4 shadow-[0_24px_60px_rgba(0,0,0,0.8)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2 text-[#D99B43]">
                <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <h2
                  id="pwa-install-guide-title"
                  className="font-serif text-xl font-medium text-[#F3EFE6]"
                >
                  {guideMode === 'ios'
                    ? lang === 'id'
                      ? 'Pasang di iPhone / iPad'
                      : 'Install on iPhone / iPad'
                    : lang === 'id'
                    ? 'Pasang di Android'
                    : 'Install on Android'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setGuideMode(null)}
                aria-label={lang === 'id' ? 'Tutup' : 'Close'}
                className="min-w-[40px] min-h-[40px] -mr-2 -mt-2 flex items-center justify-center text-[#A8A298] hover:text-[#F3EFE6] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {guideMode === 'ios' ? (
              <ol className="space-y-2.5 text-sm text-[#A8A298] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#D99B43] font-semibold tabular-nums">1.</span>
                  <span>
                    {lang === 'id' ? (
                      <>
                        Ketuk tombol <strong className="text-[#F3EFE6]">Bagikan</strong>{' '}
                        <Share className="inline w-3.5 h-3.5 text-[#D99B43]" aria-hidden="true" /> di
                        bilah Safari.
                      </>
                    ) : (
                      <>
                        Tap the <strong className="text-[#F3EFE6]">Share</strong> button{' '}
                        <Share className="inline w-3.5 h-3.5 text-[#D99B43]" aria-hidden="true" /> in
                        Safari.
                      </>
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#D99B43] font-semibold tabular-nums">2.</span>
                  <span>
                    {lang === 'id' ? (
                      <>
                        Gulir ke bawah lalu pilih{' '}
                        <strong className="text-[#F3EFE6]">Tambahkan ke Layar Utama</strong>.
                      </>
                    ) : (
                      <>
                        Scroll down and tap{' '}
                        <strong className="text-[#F3EFE6]">Add to Home Screen</strong>.
                      </>
                    )}
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="space-y-2.5 text-sm text-[#A8A298] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#D99B43] font-semibold tabular-nums">1.</span>
                  <span>
                    {lang === 'id' ? (
                      <>
                        Jika link dibuka dari browser dalam WhatsApp/Instagram, ketuk{' '}
                        <MoreVertical
                          className="inline w-3.5 h-3.5 text-[#D99B43]"
                          aria-hidden="true"
                        />{' '}
                        lalu pilih <strong className="text-[#F3EFE6]">Buka di Chrome</strong>.
                      </>
                    ) : (
                      <>
                        If opened inside WhatsApp/Instagram browser, tap{' '}
                        <MoreVertical
                          className="inline w-3.5 h-3.5 text-[#D99B43]"
                          aria-hidden="true"
                        />{' '}
                        and choose <strong className="text-[#F3EFE6]">Open in Chrome</strong> first.
                      </>
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#D99B43] font-semibold tabular-nums">2.</span>
                  <span>
                    {lang === 'id' ? (
                      <>
                        Di Chrome, ketuk menu <strong className="text-[#F3EFE6]">⋮</strong> lalu pilih{' '}
                        <strong className="text-[#F3EFE6]">Instal aplikasi</strong> atau{' '}
                        <strong className="text-[#F3EFE6]">Tambahkan ke layar utama</strong>.
                      </>
                    ) : (
                      <>
                        In Chrome, tap <strong className="text-[#F3EFE6]">⋮</strong> and select{' '}
                        <strong className="text-[#F3EFE6]">Install app</strong> or{' '}
                        <strong className="text-[#F3EFE6]">Add to Home screen</strong>.
                      </>
                    )}
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setGuideMode(null)}
              className="min-h-[44px] w-full rounded-md bg-[#D99B43] text-[#12110F] text-sm font-semibold hover:bg-[#E4A852] transition-colors cursor-pointer"
            >
              {lang === 'id' ? 'Mengerti' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
