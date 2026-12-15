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
import { EditorialIcon } from './EditorialIcon';
import { MBTI_ARCANA_NUMERAL } from './TarotFrame';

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
      className="yz-type-plate relative overflow-hidden border border-[color-mix(in_srgb,var(--type-accent)_32%,transparent)] bg-transparent px-4 sm:px-7 py-7 sm:py-10 md:py-12"
    >
      <div className="yz-type-plate__index"><span>THE TYPE ARCHIVE</span><span>{numeral} / 16</span></div>
      <div className="relative grid grid-cols-[84px_minmax(0,1fr)] sm:grid-cols-[156px_minmax(0,1fr)] md:grid-cols-[188px_minmax(0,1fr)] gap-x-4 gap-y-4 sm:gap-x-9 sm:gap-y-3 items-center text-left">
        {/* Large Unframed Standalone Emblem */}
        <div className="sm:row-span-2 relative flex flex-col items-center justify-center gap-2 self-center">
          <span className="font-serif text-[13px] sm:text-sm tracking-[0.26em] text-[color-mix(in_srgb,var(--type-accent)_75%,var(--color-ivory))] leading-none">
            {numeral}
          </span>
          <div className="relative flex items-center justify-center w-full aspect-square">
                  <MbtiEmblem
              code={code}
              strokeWidth={2.25}
              className="relative w-20 h-20 sm:w-32 sm:h-32 md:w-40 md:h-40 text-[color-mix(in_srgb,var(--type-accent)_76%,var(--color-ivory))]"
            />
          </div>
        </div>

        {/* Primary Identity Beside Emblem */}
        <div className="min-w-0 flex flex-col items-start">
          <div className="font-serif text-[clamp(2.5rem,8vw,5.5rem)] font-medium text-ivory leading-none">
            {code}
          </div>

          <h1
            tabIndex={-1}
            className="font-serif italic text-[clamp(1.25rem,4vw,2.25rem)] font-medium text-[color-mix(in_srgb,var(--type-accent)_42%,var(--color-ivory))] leading-snug mt-1 break-words max-w-full focus:outline-none"
          >
            {info.title[lang]}
          </h1>

          <div className="mt-3 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] uppercase tracking-[0.14em] text-stone">
            <span>{temperament.name[lang]}</span><span aria-hidden="true">/</span><span>{temperament.letters[lang]}</span>
          </div>
        </div>

        {/* Explanation Details (full width below on phones, column 2 on desktop) */}
        <div className="col-span-2 sm:col-span-1 sm:col-start-2 min-w-0 space-y-3 pt-3 sm:pt-1 border-t border-ivory/10 sm:border-t-0">
          <p className="max-w-xl text-[15px] sm:text-base text-stone leading-relaxed">
            {info.summary[lang]}
          </p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] sm:text-sm">
            <span className="text-ivory/90">
              <span className="text-stone">{copy.profile.dominantLabel}:</span>{' '}
              {dominantFn.name[lang]} ({pop.dominant})
            </span>
            <span className="text-stone/70" aria-hidden="true">·</span>
            <span className="text-stone tabular-nums">{fnStack.join(' → ')}</span>
            <span className="yz-type-population inline-flex items-baseline gap-1.5 rounded-full border border-ivory/12 bg-ivory/[0.035] px-3 py-1">
              <strong className="font-serif text-lg font-medium text-ivory tabular-nums">{pop.pct}</strong>
              <span className="text-[10px] uppercase tracking-[.1em] text-stone">{copy.profile.populationLabel}</span>
            </span>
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
              <EditorialIcon name="external" size={16} className="shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
