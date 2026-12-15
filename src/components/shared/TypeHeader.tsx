import { ArrowUpRight } from 'lucide-react';
import {
  Lang,
  MbtiCode,
  Temperament,
  TEMPERAMENT_SLUGS,
  TEMPERAMENTS,
  TYPES,
} from '../../data/mbtiData';
import { deriveStack } from '../../utils/scoring';
import { MbtiEmblem } from '../MbtiEmblem';

interface TypeHeaderProps {
  lang: Lang;
  code: MbtiCode;
  onSelectTemperamentGroup: (group: Temperament) => void;
}

export function TypeHeader({ lang, code, onSelectTemperamentGroup }: TypeHeaderProps) {
  const info = TYPES[code];
  const temperament = TEMPERAMENTS[info.temperament];
  const temperamentSlug = TEMPERAMENT_SLUGS[info.temperament];
  const fnStack = deriveStack(code);

  return (
    <header className="relative overflow-hidden rounded-2xl border border-ivory/16 bg-gradient-to-br from-vellum-elevated/78 via-vellum/58 to-ink/65 backdrop-blur-md text-center p-5 sm:py-10 sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-gold/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[380px] h-[220px] rounded-full bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-amber-gold)_12%,transparent),transparent_72%)]"
      />

      <div className="relative flex justify-center">
        <a
          href={`#types-${temperamentSlug}`}
          onClick={(e) => {
            e.preventDefault();
            onSelectTemperamentGroup(info.temperament);
          }}
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-ivory/15 bg-ink/45 backdrop-blur-sm text-[13px] font-medium text-stone hover:text-ivory hover:border-ivory/35 transition-colors focus-visible:outline-2 focus-visible:outline-amber-gold"
        >
          <span className="text-ivory/90">{temperament.name[lang]}</span>
          <span aria-hidden="true">·</span>
          <span className="text-stone">{temperament.letters[lang]}</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="relative mt-4 sm:mt-5 flex justify-center">
        <MbtiEmblem code={code} className="w-12 h-12 sm:w-18 sm:h-18 text-amber-gold/90" />
      </div>

      <div className="relative font-serif text-[clamp(2.75rem,10vw,5.75rem)] font-medium text-ivory leading-none my-2.5 sm:my-3">
        {code}
      </div>

      <h1
        tabIndex={-1}
        className="relative font-serif italic text-[clamp(1.5rem,4.2vw,2.5rem)] font-medium text-ivory/95 focus:outline-none"
      >
        {info.title[lang]}
      </h1>

      <p className="relative mt-3 sm:mt-4 max-w-xl mx-auto text-[15px] sm:text-base text-stone leading-relaxed">
        {info.summary[lang]}
      </p>

      <p className="relative mt-4 sm:mt-5 text-[13px] sm:text-sm text-stone tabular-nums">
        {fnStack.join(' → ')}
      </p>
    </header>
  );
}
