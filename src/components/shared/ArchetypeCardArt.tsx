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
      className={`yz-card-art relative aspect-[276/334] w-full overflow-hidden rounded-[6px] border border-ivory/25 bg-[#15191A] shadow-[0_14px_34px_rgba(0,0,0,0.48)] select-none ${className}`}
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
        <div className="flex h-full w-full items-center justify-center bg-[#15191A] p-4">
          <MbtiEmblem
            code={code}
            strokeWidth={2}
            className="w-2/3 h-2/3 text-ivory/80"
          />
        </div>
      )}

      {/* Subtle rustic grain + aged tarot edge vignette inside the card */}
      <div aria-hidden="true" className="yz-card-art__patina pointer-events-none absolute inset-0" />

      {/* Rarity-ranked Roman numeral engraved directly inside the top artwork — no solid box */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-[2.4%] left-1/2 -translate-x-1/2 font-serif font-semibold tracking-[0.14em] text-ivory/95 leading-none whitespace-nowrap [text-shadow:0_1px_4px_rgba(10,12,13,0.96),0_0_12px_rgba(10,12,13,0.9)] ${NUMERAL_SIZE_CLASSES[size]}`}
      >
        {pop.roman}
      </span>
    </div>
  );
}
