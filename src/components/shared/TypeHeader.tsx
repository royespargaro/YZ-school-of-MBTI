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
import { ArchetypeCardArt } from './ArchetypeCardArt';
import { EditorialIcon } from './EditorialIcon';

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

  return (
    <header
      data-mbti={code}
      className="yz-type-plate relative overflow-hidden border border-[color-mix(in_srgb,var(--type-accent)_32%,transparent)] bg-transparent px-4 sm:px-7 py-7 sm:py-10 md:py-12"
    >
      <div className="yz-type-plate__index">
        <span>THE TYPE ARCHIVE</span>
        <span>{pop.roman} / 16</span>
      </div>
      <div className="relative grid grid-cols-[100px_minmax(0,1fr)] sm:grid-cols-[156px_minmax(0,1fr)] md:grid-cols-[184px_minmax(0,1fr)] gap-x-4 gap-y-4 sm:gap-x-9 sm:gap-y-3 items-center text-left">
        {/* Collector Card Artwork */}
        <div className="sm:row-span-2 relative flex items-center justify-center self-center">
          <ArchetypeCardArt
            code={code}
            size="hero"
            priority
            className="w-[100px] sm:w-[156px] md:w-[184px]"
          />
        </div>

        {/* Primary Identity Beside Collector Card */}
        <div className="min-w-0 flex flex-col items-start">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-mono text-xs sm:text-sm tracking-[0.18em] text-teal-text">
              {pop.roman}
            </span>
            <div className="font-serif text-[clamp(2.35rem,7.5vw,5.25rem)] font-medium text-ivory leading-none">
              {code}
            </div>
          </div>

          <h1
            tabIndex={-1}
            className="font-serif italic text-[clamp(1.25rem,4vw,2.25rem)] font-medium text-[color-mix(in_srgb,var(--type-accent)_42%,var(--color-ivory))] leading-snug mt-1 break-words max-w-full focus:outline-none"
          >
            {info.title[lang]}
          </h1>

          <div className="mt-3 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] uppercase tracking-[0.14em] text-stone">
            <span>{temperament.name[lang]}</span>
            <span aria-hidden="true">/</span>
            <span>{temperament.letters[lang]}</span>
          </div>
        </div>

        {/* Explanation Details (full width below on phones, column 2 on desktop) */}
        <div className="col-span-2 sm:col-span-1 sm:col-start-2 min-w-0 space-y-3 pt-3 sm:pt-1 border-t border-ivory/10 sm:border-t-0">
          <p className="max-w-xl text-[15px] sm:text-base text-stone leading-relaxed">
            {info.summary[lang]}
          </p>

          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 text-[13px] sm:text-sm">
            <span className="text-ivory/90">
              <span className="text-stone">{copy.profile.dominantLabel}:</span>{' '}
              {dominantFn.name[lang]} ({pop.dominant})
            </span>
            <span className="text-stone/70" aria-hidden="true">·</span>
            <span className="text-stone tabular-nums">{fnStack.join(' → ')}</span>
            <span className="text-stone/70" aria-hidden="true">·</span>
            <span className="yz-type-population inline-flex items-baseline gap-1.5 border border-ivory/12 rounded-[4px] bg-ivory/[0.03] px-2.5 py-0.5">
              <strong className="font-serif text-base sm:text-lg font-medium text-ivory tabular-nums">{pop.pct}</strong>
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
              className="min-h-[44px] inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5 px-3.5 py-1.5 rounded-[4px] border border-ivory/15 bg-ink/55 text-[12px] sm:text-[13px] font-medium text-stone hover:text-ivory hover:border-teal-text/55 transition-colors focus-visible:outline-2 focus-visible:outline-teal-text"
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
