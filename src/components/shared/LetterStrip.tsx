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
    <div className="grid grid-cols-4 gap-1.5 sm:gap-4 items-start">
      {code.split('').map((rawLetter, idx) => {
        const letter = rawLetter as DichotomyLetter;
        const pair = PAIRS[idx];
        const pairScore = scores[idx];
        const isFirst = pairScore.letter === pair[0];
        const fillWidth = Math.max(4, (Math.abs(pairScore.d) / 2) * 50);
        const leanLabel = copy.profile.lean[getLeanLevel(pairScore.d)];

        return (
          <div key={pair} className="flex min-w-0 flex-col items-center gap-1.5 sm:gap-2.5 text-center">
            <div className="font-serif font-medium leading-none text-2xl sm:text-4xl text-ivory select-none">
              {letter}
            </div>

            <div
              className="relative h-[5px] w-full max-w-[132px] bg-ink/85 border border-ivory/15 rounded-full"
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

            <div className="w-full min-w-0 space-y-0.5 px-0 sm:px-0.5">
              <p className="font-bold text-[11px] sm:text-sm text-ivory leading-tight break-words">
                {LETTER_INFO[letter].name[lang]}
              </p>
              <p className="text-[10px] sm:text-xs text-stone leading-tight">{leanLabel}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
