import { ArrowUpRight } from 'lucide-react';
import {
  FUNCTIONS,
  Lang,
  MbtiCode,
  Temperament,
  TEMPERAMENT_SLUGS,
  TEMPERAMENTS,
  TYPE_POPULATION,
  TYPES,
  UI_COPY,
} from '../../data/mbtiData';
import { deriveStack } from '../../utils/scoring';
import { MbtiEmblem } from '../MbtiEmblem';
import { MBTI_ARCANA_NUMERAL, TarotFrame } from './TarotFrame';

interface TypeHeaderProps {
  lang: Lang;
  code: MbtiCode;
  onSelectTemperamentGroup: (group: Temperament) => void;
}

export function TypeHeader({ lang, code, onSelectTemperamentGroup }: TypeHeaderProps) {
  const copy = UI_COPY[lang];
  const info = TYPES[code];
  const pop = TYPE_POPULATION[code];
  const temperament = TEMPERAMENTS[info.temperament];
  const temperamentSlug = TEMPERAMENT_SLUGS[info.temperament];
  const fnStack = deriveStack(code);
  const dominantFn = FUNCTIONS[pop.dominant];
  const numeral = MBTI_ARCANA_NUMERAL[code];

  return (
    <header
      data-mbti={code}
      className="relative overflow-hidden rounded-2xl border border-[color-mix(in_srgb,var(--type-accent)_22%,transparent)] bg-gradient-to-br from-vellum-elevated/90 via-vellum/76 to-ink/86 backdrop-blur-md shadow-[0_18px_44px_-24px_color-mix(in_srgb,var(--color-ink)_85%,transparent)] px-5 py-6 sm:p-10 md:p-12"
    >
      <TarotFrame tone="accent" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color-mix(in_srgb,var(--type-accent)_48%,transparent)] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[color-mix(in_srgb,var(--type-accent)_18%,transparent)] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_58%_85%_at_18%_50%,color-mix(in_srgb,var(--type-accent)_9%,transparent),transparent_68%)]"
      />

      <div className="relative grid grid-cols-[84px_minmax(0,1fr)] sm:grid-cols-[156px_minmax(0,1fr)] md:grid-cols-[188px_minmax(0,1fr)] gap-x-4 gap-y-4 sm:gap-x-9 sm:gap-y-3 items-center text-left">
        {/* Large Unframed Standalone Emblem */}
        <div className="sm:row-span-2 relative flex flex-col items-center justify-center gap-2 self-center">
          <span className="font-serif text-[13px] sm:text-sm tracking-[0.26em] text-[color-mix(in_srgb,var(--type-accent)_75%,var(--color-ivory))] leading-none">
            {numeral}
          </span>
          <div className="relative flex items-center justify-center w-full aspect-square">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--type-accent)_12%,transparent),transparent_70%)]"
            />
            <MbtiEmblem
              code={code}
              strokeWidth={2.25}
              className="relative w-20 h-20 sm:w-32 sm:h-32 md:w-40 md:h-40 text-[color-mix(in_srgb,var(--type-accent)_76%,var(--color-ivory))]"
            />
          </div>
        </div>

        {/* Primary Identity Beside Emblem */}
        <div className="min-w-0 flex flex-col items-start">
          <div className="font-serif text-[clamp(2.25rem,8vw,4.75rem)] font-medium text-ivory leading-none">
            {code}
          </div>

          <h1
            tabIndex={-1}
            className="font-serif italic text-[clamp(1.25rem,4vw,2.25rem)] font-medium text-[color-mix(in_srgb,var(--type-accent)_42%,var(--color-ivory))] leading-snug mt-1 break-words max-w-full focus:outline-none"
          >
            {info.title[lang]}
          </h1>

          <div className="mt-2 inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] tabular-nums">
            <span className="font-medium text-stone">
              {pop.pct} {copy.profile.populationLabel}
            </span>
          </div>
        </div>

        {/* Explanation Details (full width below on phones, column 2 on desktop) */}
        <div className="col-span-2 sm:col-span-1 sm:col-start-2 min-w-0 space-y-3 pt-3 sm:pt-1 border-t border-ivory/10 sm:border-t-0">
          <p className="max-w-xl text-[15px] sm:text-base text-stone leading-relaxed">
            {info.summary[lang]}
          </p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] sm:text-sm">
            <span className="text-ivory/90">
              <span className="text-stone">{copy.profile.dominantLabel}:</span>{' '}
              {dominantFn.name[lang]} ({pop.dominant})
            </span>
            <span className="text-stone/70" aria-hidden="true">
              ·
            </span>
            <span className="text-stone tabular-nums">{fnStack.join(' → ')}</span>
          </div>

          <div>
            <a
              href={`#types-${temperamentSlug}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectTemperamentGroup(info.temperament);
              }}
              className="min-h-[44px] inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5 px-3.5 py-1.5 rounded-full border border-ivory/15 bg-ink/55 backdrop-blur-sm text-[12px] sm:text-[13px] font-medium text-stone hover:text-ivory hover:border-ivory/35 transition-colors focus-visible:outline-2 focus-visible:outline-amber-gold"
            >
              <span className="text-ivory/90">{temperament.name[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="text-stone">{temperament.letters[lang]}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
