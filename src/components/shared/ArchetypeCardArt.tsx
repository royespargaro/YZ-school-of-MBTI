import { useState } from 'react';
import { MbtiCode, TYPE_POPULATION, TYPES } from '../../data/mbtiData';
import { MbtiEmblem } from '../MbtiEmblem';

type CardArtSize = 'compact' | 'card' | 'hero';

interface ArchetypeCardArtProps {
  code: MbtiCode;
  size?: CardArtSize;
  className?: string;
  priority?: boolean;
}

const NUMERAL_SIZE_CLASSES: Record<CardArtSize, string> = {
  compact: 'text-[9px] sm:text-[11px]',
  card: 'text-[9.5px] sm:text-[11px] lg:text-[11.5px]',
  hero: 'text-[10px] sm:text-[12px] md:text-[13px]',
};

export function ArchetypeCardArt({
  code,
  size = 'card',
  className = '',
  priority = false,
}: ArchetypeCardArtProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const pop = TYPE_POPULATION[code];
  const titleEn = TYPES[code].title.en;
  const src = `/assets/cards/${code.toLowerCase()}.png`;

  return (
    <div
      data-mbti={code}
      className={`yz-card-art relative aspect-[276/334] w-full overflow-hidden rounded-[6px] border border-silver/25 bg-[#000000] shadow-[0_14px_34px_#000000] select-none ${className}`}
    >
      {!imgFailed ? (
        <img
          src={src}
          alt={`${code} — ${titleEn} (${pop.roman}, ${pop.pct})`}
          width={276}
          height={334}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover block"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#000000] p-4">
          <MbtiEmblem
            code={code}
            strokeWidth={2}
            className="yz-type-emblem w-2/3 h-2/3 text-silver/80"
          />
        </div>
      )}

      {/* Subtle rustic grain + aged tarot edge vignette inside the card */}
      <div aria-hidden="true" className="yz-card-art__patina pointer-events-none absolute inset-0" />

      {/* Rarity-ranked Roman numeral engraved directly inside the top artwork — no solid box */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-[2.4%] left-1/2 -translate-x-1/2 font-serif font-semibold tracking-[0.14em] text-silver/95 leading-none whitespace-nowrap [text-shadow:0_1px_4px_#000000,0_0_12px_#000000] ${NUMERAL_SIZE_CLASSES[size]}`}
      >
        {pop.roman}
      </span>
    </div>
  );
}
