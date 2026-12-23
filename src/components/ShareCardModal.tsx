import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Download, Share2, X } from 'lucide-react';
import { Lang, MbtiCode, UI_COPY } from '../data/mbtiData';
import { PairScore } from '../utils/scoring';
import {
  downloadCardAsset,
  GeneratedCardAsset,
  generateTypeCardAsset,
  shareCardAsset,
} from '../utils/exportCard';
import { Button } from './ui';

interface ShareCardModalProps {
  open: boolean;
  onClose: () => void;
  code: MbtiCode;
  lang: Lang;
  scores?: PairScore[];
}

export function ShareCardModal({
  open,
  onClose,
  code,
  lang,
  scores,
}: ShareCardModalProps) {
  const copy = UI_COPY[lang];
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [asset, setAsset] = useState<GeneratedCardAsset | null>(null);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setAsset(null);
    setStatusMsg('');

    generateTypeCardAsset(code, lang, scores).then((generated) => {
      if (!cancelled) setAsset(generated);
    });

    return () => {
      cancelled = true;
    };
  }, [open, code, lang, scores]);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarW = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarW > 0) {
      document.body.style.paddingRight = `${scrollbarW}px`;
    }

    dialogRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      previousFocusRef.current?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  const handleShare = async () => {
    if (!asset) return;
    const outcome = await shareCardAsset(asset, code, lang);
    setStatusMsg(outcome === 'shared' ? copy.profile.cardShared : copy.profile.cardDownloaded);
  };

  const handleDownload = () => {
    if (!asset) return;
    downloadCardAsset(asset);
    setStatusMsg(copy.profile.cardDownloaded);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6"
      role="presentation"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/90"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative z-10 w-full max-w-md max-h-[92dvh] overflow-y-auto border border-silver/18 bg-black p-4 sm:p-6 space-y-4 focus:outline-none"
      >
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-silver/12">
          <div className="space-y-1 min-w-0">
            <h2
              id={titleId}
              className="font-sans text-lg sm:text-xl font-medium text-silver leading-snug"
            >
              {copy.profile.shareModalTitle}
            </h2>
            <p className="text-[13px] text-stone leading-relaxed">
              {copy.profile.shareModalHint}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.sheet.close}
            className="min-w-[44px] min-h-[44px] -mr-2 -mt-2 flex items-center justify-center text-stone hover:text-silver transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-silver"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Vertical 9:16 card preview */}
        <div className="flex items-center justify-center py-1">
          <div className="w-full max-w-[270px] sm:max-w-[292px] aspect-[9/16] border border-silver/15 bg-black flex items-center justify-center overflow-hidden">
            {asset ? (
              <img
                src={asset.dataUrl}
                alt={`${code} vertical share card`}
                className="w-full h-full object-contain block"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-stone text-[13px]">
                <span className="font-medium tracking-[0.14em] uppercase text-silver/80">
                  {code}
                </span>
                <span>{copy.profile.sharePreparing}</span>
              </div>
            )}
          </div>
        </div>

        {/* Action controls */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <Button
            variant="primary"
            disabled={!asset}
            onClick={handleShare}
            className="w-full justify-center"
          >
            <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.profile.shareAction}</span>
          </Button>

          <Button
            variant="secondary"
            disabled={!asset}
            onClick={handleDownload}
            className="w-full justify-center"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.profile.downloadAction}</span>
          </Button>
        </div>

        {statusMsg && (
          <p
            aria-live="polite"
            className="text-[13px] text-silver/90 text-center flex items-center justify-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{statusMsg}</span>
          </p>
        )}
      </div>
    </div>,
    document.body
  );
}
