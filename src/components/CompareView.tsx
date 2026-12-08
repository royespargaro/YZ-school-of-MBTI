import { ArrowLeftRight } from 'lucide-react';
import {
  DichotomyLetter,
  FUNCTIONS,
  Lang,
  LETTER_INFO,
  MbtiCode,
  PAIRS,
  TYPES,
  UI_COPY,
} from '../data/mbtiData';
import { deriveStack } from '../utils/scoring';

interface CompareViewProps {
  lang: Lang;
  typeA: MbtiCode;
  typeB: MbtiCode;
  onChangeTypeA: (code: MbtiCode) => void;
  onChangeTypeB: (code: MbtiCode) => void;
  onSelectType: (code: MbtiCode) => void;
}

const ALL_CODES = Object.keys(TYPES) as MbtiCode[];

export function CompareView({
  lang,
  typeA,
  typeB,
  onChangeTypeA,
  onChangeTypeB,
  onSelectType,
}: CompareViewProps) {
  const copy = UI_COPY[lang];
  const infoA = TYPES[typeA];
  const infoB = TYPES[typeB];
  const stackA = deriveStack(typeA);
  const stackB = deriveStack(typeB);

  const sharedLetters = PAIRS.filter((_, idx) => typeA[idx] === typeB[idx]).length;
  const sharedFunctions = stackA.filter((fn) => stackB.includes(fn));

  const handleSwap = () => {
    onChangeTypeA(typeB);
    onChangeTypeB(typeA);
  };

  return (
    <section className="space-y-10">
      <header className="pb-6 border-b border-[#F3EFE6]/12 space-y-2">
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#F3EFE6]">
          {copy.compare.title}
        </h1>
        <p className="text-sm sm:text-base text-[#A8A298] max-w-2xl">
          {copy.compare.subtitle}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
        <label className="block space-y-2">
          <span className="block text-xs tracking-[0.18em] uppercase text-[#A8A298]">
            {copy.compare.firstType}
          </span>
          <select
            value={typeA}
            onChange={(e) => onChangeTypeA(e.target.value as MbtiCode)}
            className="w-full px-3.5 py-2.5 bg-[#191714] border border-[#F3EFE6]/15 text-[#F3EFE6] font-serif text-xl focus-visible:outline-2 focus-visible:outline-[#D99B43]"
          >
            {ALL_CODES.map((code) => (
              <option key={code} value={code}>
                {code} — {TYPES[code].title[lang]}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={handleSwap}
          aria-label={copy.compare.swap}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#F3EFE6]/15 bg-[#191714] text-xs font-medium tracking-wider uppercase text-[#A8A298] hover:text-[#D99B43] hover:border-[#D99B43] transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
          <span>{copy.compare.swap}</span>
        </button>

        <label className="block space-y-2">
          <span className="block text-xs tracking-[0.18em] uppercase text-[#A8A298]">
            {copy.compare.secondType}
          </span>
          <select
            value={typeB}
            onChange={(e) => onChangeTypeB(e.target.value as MbtiCode)}
            className="w-full px-3.5 py-2.5 bg-[#191714] border border-[#F3EFE6]/15 text-[#F3EFE6] font-serif text-xl focus-visible:outline-2 focus-visible:outline-[#D99B43]"
          >
            {ALL_CODES.map((code) => (
              <option key={code} value={code}>
                {code} — {TYPES[code].title[lang]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-y border-[#F3EFE6]/12">
        <div>
          <p className="text-xs tracking-[0.18em] uppercase text-[#A8A298]">
            {copy.compare.sharedLetters}
          </p>
          <p className="mt-1 font-serif text-3xl text-[#D99B43] tabular-nums">
            {sharedLetters} / 4
          </p>
        </div>

        <div>
          <p className="text-xs tracking-[0.18em] uppercase text-[#A8A298]">
            {copy.compare.sharedFuncs}
          </p>
          <p className="mt-1 font-serif text-3xl text-[#D99B43] tabular-nums">
            {sharedFunctions.length > 0 ? sharedFunctions.join(' · ') : '0 / 4'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          { code: typeA, info: infoA, stack: stackA, otherStack: stackB },
          { code: typeB, info: infoB, stack: stackB, otherStack: stackA },
        ].map((side) => (
          <div key={side.code} className="space-y-4">
            <div className="pb-3 border-b border-[#F3EFE6]/12 flex items-baseline justify-between gap-4">
              <div>
                <button
                  type="button"
                  onClick={() => onSelectType(side.code)}
                  className="font-serif text-4xl font-medium text-[#F3EFE6] hover:text-[#D99B43] transition-colors cursor-pointer"
                >
                  {side.code}
                </button>
                <p className="font-serif italic text-lg text-[#D99B43]">
                  {side.info.title[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectType(side.code)}
                className="text-xs text-[#A8A298] hover:text-[#D99B43] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                {copy.profile.view} →
              </button>
            </div>

            <p className="text-sm text-[#A8A298] leading-relaxed">
              {side.info.summary[lang]}
            </p>

            <div className="divide-y divide-[#F3EFE6]/12">
              {side.stack.map((fnCode, idx) => {
                const otherIdx = side.otherStack.indexOf(fnCode);
                const isShared = otherIdx >= 0;
                return (
                  <div
                    key={fnCode}
                    className="py-3 flex items-baseline justify-between gap-4"
                  >
                    <div>
                      <span className="text-xs uppercase tracking-[0.15em] text-[#A8A298] tabular-nums">
                        {idx + 1}. {copy.profile.roles[idx]}
                      </span>
                      <p className="font-serif text-lg text-[#F3EFE6]">
                        <span className={isShared ? 'text-[#D99B43] font-semibold' : ''}>
                          {fnCode}
                        </span>{' '}
                        — {FUNCTIONS[fnCode].name[lang]}
                      </p>
                    </div>
                    {isShared && (
                      <span className="text-xs text-[#D99B43] whitespace-nowrap tabular-nums">
                        #{otherIdx + 1}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#F3EFE6] pb-3 border-b border-[#F3EFE6]/12">
          {copy.compare.axisNotes}
        </h2>

        <div className="divide-y divide-[#F3EFE6]/12">
          {PAIRS.map((pair, idx) => {
            const letterA = typeA[idx] as DichotomyLetter;
            const letterB = typeB[idx] as DichotomyLetter;
            const same = letterA === letterB;

            return (
              <div
                key={pair}
                className="py-4 grid grid-cols-1 md:grid-cols-[140px_1fr_1fr] gap-4 items-baseline"
              >
                <div>
                  <span className="text-xs tracking-[0.18em] uppercase text-[#A8A298]">
                    {pair[0]} / {pair[1]}
                  </span>
                  <p
                    className={`text-xs font-medium mt-0.5 ${
                      same ? 'text-[#D99B43]' : 'text-[#A8A298]'
                    }`}
                  >
                    {same ? copy.compare.same : copy.compare.different}
                  </p>
                </div>

                <div>
                  <span className="font-serif text-xl text-[#F3EFE6]">{letterA}</span>{' '}
                  <span className="text-sm text-[#D99B43]">
                    {LETTER_INFO[letterA].name[lang]}
                  </span>
                  <p className="text-xs text-[#A8A298] mt-0.5">
                    {LETTER_INFO[letterA].desc[lang]}
                  </p>
                </div>

                <div>
                  <span className="font-serif text-xl text-[#F3EFE6]">{letterB}</span>{' '}
                  <span className="text-sm text-[#D99B43]">
                    {LETTER_INFO[letterB].name[lang]}
                  </span>
                  <p className="text-xs text-[#A8A298] mt-0.5">
                    {LETTER_INFO[letterB].desc[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
