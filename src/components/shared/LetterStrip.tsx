import { DichotomyLetter, Lang, LETTER_INFO, MbtiCode, PAIRS, UI_COPY } from '../../data/mbtiData';
import { getLeanLevel, PairScore } from '../../utils/scoring';

interface LetterStripProps {
  lang: Lang;
  code: MbtiCode;
  scores: PairScore[];
}

export function LetterStrip({ lang, code, scores }: LetterStripProps) {
  const copy = UI_COPY[lang];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 items-start">
      {code.split('').map((rawLetter, idx) => {
        const letter = rawLetter as DichotomyLetter;
        const pair = PAIRS[idx];
        const pairScore = scores[idx];
        const isFirst = pairScore.letter === pair[0];
        const fillWidth = Math.max(4, (Math.abs(pairScore.d) / 2) * 50);
        const leanLabel = copy.profile.lean[getLeanLevel(pairScore.d)];

        return (
          <div key={pair} className="flex flex-col items-center gap-2 sm:gap-2.5 min-w-0">
            <div className="font-serif font-medium leading-none text-[clamp(44px,12.5vw,96px)] text-ivory select-none">
              {letter}
            </div>

            <div
              className="relative h-[6px] w-full max-w-[132px] bg-ink/85 border border-ivory/15 rounded-full"
              role="img"
              aria-label={`${LETTER_INFO[letter].name[lang]}: ${leanLabel}`}
            >
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -bottom-0.5 left-1/2 -translate-x-1/2 w-px bg-ivory/50 z-10"
              />
              <div
                className={`absolute top-0 bottom-0 bg-gradient-to-r ${
                  isFirst
                    ? 'from-amber-gold/75 to-amber-gold rounded-l-full'
                    : 'from-amber-gold to-amber-gold/75 rounded-r-full'
                }`}
                style={
                  isFirst
                    ? { right: '50%', width: `${fillWidth}%` }
                    : { left: '50%', width: `${fillWidth}%` }
                }
              />
            </div>

            <div className="space-y-0.5 px-0.5">
              <p className="font-bold text-xs sm:text-sm text-ivory leading-snug">
                {LETTER_INFO[letter].name[lang]}
              </p>
              <p className="text-xs sm:text-[13px] text-stone leading-snug">{leanLabel}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
