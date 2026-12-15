import {
  CORE_FUNCTION_GROUPS,
  FUNCTIONS,
  Lang,
  MbtiCode,
  TYPES,
  UI_COPY,
} from '../data/mbtiData';
import { deriveStack } from '../utils/scoring';
import { MbtiEmblem } from './MbtiEmblem';

interface FunctionsViewProps {
  lang: Lang;
  onSelectType: (code: MbtiCode) => void;
}

const ALL_CODES = Object.keys(TYPES) as MbtiCode[];

export function FunctionsView({ lang, onSelectType }: FunctionsViewProps) {
  const copy = UI_COPY[lang];

  return (
    <section className="space-y-12">
      <header className="pb-6 border-b border-ivory/12 space-y-2">
        <h1 className="font-serif text-[clamp(1.85rem,3.6vw,2.5rem)] font-medium text-ivory leading-tight">
          {copy.functions.title}
        </h1>
        <p className="text-[15px] sm:text-base text-stone max-w-2xl leading-relaxed">
          {copy.functions.subtitle}
        </p>
      </header>

      <div className="space-y-12">
        {CORE_FUNCTION_GROUPS.map((group) => {
          const parentCategoryLabel =
            group.category === 'Perceiving'
              ? copy.functions.parentPerceiving
              : copy.functions.parentJudging;

          return (
            <section key={group.id} className="space-y-5">
              <div className="pb-3 border-b border-ivory/12 space-y-1">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-amber-gold/90">
                  {parentCategoryLabel}
                </p>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ivory leading-tight">
                    {group.title[lang]}
                  </h2>
                  <p className="font-serif text-lg sm:text-xl text-stone tracking-wide">
                    {group.pair[0]} <span className="text-amber-gold/75">|</span> {group.pair[1]}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.pair.map((fnCode) => {
                  const fn = FUNCTIONS[fnCode];
                  const domTypes = ALL_CODES.filter((c) => deriveStack(c)[0] === fnCode);
                  const auxTypes = ALL_CODES.filter((c) => deriveStack(c)[1] === fnCode);
                  const directionLabel =
                    fn.attitude === 'Introverted'
                      ? copy.functions.introvertedTag
                      : copy.functions.extravertedTag;

                  return (
                    <div
                      key={fnCode}
                      className="p-5 rounded-xl border border-ivory/12 bg-gradient-to-b from-vellum-elevated/75 to-vellum/90 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3.5">
                        <div className="space-y-2">
                          <span className="inline-block text-[11px] font-medium tracking-[0.18em] uppercase text-amber-gold">
                            {directionLabel}
                          </span>

                          <div className="flex items-baseline gap-3.5">
                            <span className="font-serif text-4xl font-medium text-amber-gold leading-none">
                              {fnCode}
                            </span>
                            <div className="min-w-0">
                              <h3 className="font-serif text-[22px] font-medium text-ivory leading-snug">
                                {fn.name[lang]}
                              </h3>
                              <p className="text-[15px] text-ivory/90 leading-snug">
                                {fn.short[lang]}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-ivory/10 text-sm leading-relaxed">
                          <p className="text-stone">
                            <span className="text-ivory/85 font-medium">
                              {copy.functions.asksLabel}:
                            </span>{' '}
                            {fn.asks[lang]}
                          </p>
                          <p className="text-stone">
                            <span className="text-ivory/85 font-medium">
                              {copy.functions.looksLikeLabel}:
                            </span>{' '}
                            {fn.looksLike[lang]}
                          </p>
                        </div>

                        <p className="text-sm text-stone/90 leading-relaxed pt-1">
                          {fn.studyNote[lang]}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-ivory/10 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-stone">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span>{copy.functions.domIn}:</span>
                          {domTypes.map((typeCode) => (
                            <button
                              key={typeCode}
                              type="button"
                              onClick={() => onSelectType(typeCode)}
                              className="min-h-[44px] px-1.5 inline-flex items-center gap-1 font-serif text-[15px] font-semibold text-ivory hover:text-amber-gold underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
                            >
                              <MbtiEmblem
                                code={typeCode}
                                className="w-4 h-4 text-amber-gold/85 shrink-0"
                              />
                              <span>{typeCode}</span>
                            </button>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span>{copy.functions.auxIn}:</span>
                          {auxTypes.map((typeCode) => (
                            <button
                              key={typeCode}
                              type="button"
                              onClick={() => onSelectType(typeCode)}
                              className="min-h-[44px] px-1.5 inline-flex items-center gap-1 font-serif text-[15px] font-semibold text-ivory hover:text-amber-gold underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
                            >
                              <MbtiEmblem
                                code={typeCode}
                                className="w-4 h-4 text-amber-gold/85 shrink-0"
                              />
                              <span>{typeCode}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="rounded-lg border border-ivory/10 bg-vellum/70 px-4 py-3 text-sm text-stone leading-relaxed">
                <span className="text-amber-gold font-medium">
                  {copy.functions.keyDifferenceLabel}:
                </span>{' '}
                {group.keyDifference[lang]}
              </p>
            </section>
          );
        })}
      </div>
    </section>
  );
}
