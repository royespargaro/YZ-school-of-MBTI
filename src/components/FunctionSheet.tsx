import { ArrowUpRight } from 'lucide-react';
import { FunctionCode, FUNCTIONS, Lang, UI_COPY } from '../data/mbtiData';
import { BottomSheet, Button } from './ui';

interface FunctionSheetProps {
  fnCode: FunctionCode | null;
  lang: Lang;
  onClose: () => void;
  onOpenInLearn: (fnCode: FunctionCode) => void;
}

export function FunctionSheet({ fnCode, lang, onClose, onOpenInLearn }: FunctionSheetProps) {
  const copy = UI_COPY[lang];
  const fn = fnCode ? FUNCTIONS[fnCode] : null;

  const attitudeLabel = fn
    ? fn.attitude === 'Introverted'
      ? copy.functions.introvertedTag
      : copy.functions.extravertedTag
    : '';
  const categoryLabel = fn
    ? fn.category === 'Perceiving'
      ? copy.functions.parentPerceiving
      : copy.functions.parentJudging
    : '';

  return (
    <BottomSheet
      open={Boolean(fn)}
      onClose={onClose}
      title={fn ? `${fn.code} · ${fn.name[lang]}` : ''}
      subtitle={fn ? `${categoryLabel} · ${attitudeLabel}` : undefined}
      closeLabel={copy.sheet.close}
    >
      {fn && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-teal-text">
            <span>{fn.code}</span>
            <span className="text-muted" aria-hidden="true">·</span>
            <span>{attitudeLabel}</span>
            <span className="text-muted" aria-hidden="true">·</span>
            <span>{categoryLabel}</span>
          </div>

          <p className="text-lg text-ivory/95 leading-relaxed max-w-[60ch]">{fn.short[lang]}</p>

          <div className="pt-2 flex flex-col sm:flex-row gap-2">
            <Button
              variant="primary"
              className="flex-1"
              onClick={() => {
                const target = fn.code;
                onClose();
                onOpenInLearn(target);
              }}
            >
              <span>{copy.sheet.openInLearn}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Button>

            <Button variant="secondary" onClick={onClose}>
              {copy.sheet.close}
            </Button>
          </div>
        </div>
      )}
    </BottomSheet>
  );
}
