import {
  DichotomyLetter,
  Lang,
  LETTER_INFO,
  MbtiCode,
  PAIRS,
  TYPES,
  UI_COPY,
} from '../data/mbtiData';
import { SectionHeader, Tile } from './ui';

interface TypeOverviewTabProps {
  lang: Lang;
  code: MbtiCode;
}

export function TypeOverviewTab({ lang, code }: TypeOverviewTabProps) {
  const copy = UI_COPY[lang];
  const info = TYPES[code];

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <SectionHeader title={copy.profile.letters} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {code.split('').map((rawLetter, idx) => {
            const letter = rawLetter as DichotomyLetter;
            const pair = PAIRS[idx];
            return (
              <Tile key={pair} className="space-y-2">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-serif text-4xl font-medium text-ivory">
                    {letter}
                  </span>
                  <span className="text-[13px] text-stone tabular-nums">
                    {pair[0]} / {pair[1]}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-medium text-ivory">
                  {LETTER_INFO[letter].name[lang]}
                </h3>
                <p className="text-[15px] sm:text-base text-stone leading-relaxed">
                  {LETTER_INFO[letter].desc[lang]}
                </p>
              </Tile>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <Tile className="space-y-2">
          <h3 className="font-serif text-2xl sm:text-[28px] font-medium text-ivory">
            {copy.profile.strengths}
          </h3>
          <p className="text-[15px] sm:text-base text-stone leading-relaxed">{info.strengths[lang]}</p>
        </Tile>

        <Tile className="space-y-2">
          <h3 className="font-serif text-2xl sm:text-[28px] font-medium text-ivory">
            {copy.profile.growthEdge}
          </h3>
          <p className="text-[15px] sm:text-base text-stone leading-relaxed">{info.growthEdge[lang]}</p>
        </Tile>
      </section>

      <section className="space-y-4">
        <SectionHeader title={copy.profile.famous} />
        <ul className="divide-y divide-ivory/12">
          {info.famous.map((person) => (
            <li key={person} className="py-3.5 font-serif text-xl sm:text-2xl text-ivory">
              {person}
            </li>
          ))}
        </ul>
        <p className="text-[13px] sm:text-sm text-stone">{copy.profile.pnote}</p>
      </section>
    </div>
  );
}
