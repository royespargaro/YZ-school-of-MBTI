import {
  CORE_FUNCTION_GROUPS,
  FunctionCode,
  FUNCTIONS,
  Lang,
  MbtiCode,
  STACK_ROLE_GUIDES,
  TYPES,
  UI_COPY,
} from '../data/mbtiData';
import { deriveStack } from '../utils/scoring';
import { MbtiEmblem } from './MbtiEmblem';

interface FunctionsViewProps {
  lang: Lang;
  highlightedFn?: FunctionCode;
  onSelectType: (code: MbtiCode) => void;
}

const ALL_CODES = Object.keys(TYPES) as MbtiCode[];

export function FunctionsView({ lang, highlightedFn, onSelectType }: FunctionsViewProps) {
  const copy = UI_COPY[lang];

  return (
    <section className="space-y-14 sm:space-y-16">
      <header className="relative pb-6 space-y-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-amber-gold/50 via-ivory/15 to-transparent"
        />
        <h1
          tabIndex={-1}
          className="font-serif text-[clamp(1.75rem,4.5vw,2.5rem)] font-medium text-ivory leading-tight focus:outline-none"
        >
          {copy.functions.title}
        </h1>
        <p className="text-[15px] sm:text-base text-stone max-w-2xl leading-relaxed">
          {copy.functions.subtitle}
        </p>
      </header>

      <section className="space-y-4">
        <div className="pb-3 border-b border-ivory/12 space-y-1">
          <h2 className="font-serif text-2xl sm:text-[28px] font-medium text-ivory leading-tight">
            {copy.functions.stackRolesHeading}
          </h2>
          <p className="text-[15px] text-stone max-w-2xl leading-relaxed">
            {copy.functions.stackRolesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STACK_ROLE_GUIDES.map((item) => (
            <article
              key={item.position}
              className="p-5 sm:p-6 rounded-md border border-ivory/14 bg-gradient-to-b from-vellum-elevated/72 to-vellum/55 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-3">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-serif text-2xl text-amber-gold tabular-nums leading-none">
                      {item.position}
                    </span>
                    <h3 className="font-serif text-[22px] font-medium text-ivory leading-snug">
                      {item.role[lang]}
                    </h3>
                  </div>
                  <span className="text-[13px] font-medium text-ivory/75">
                    {item.everydayTag[lang]}
                  </span>
                </div>

                <p className="text-[15px] text-stone leading-relaxed">
                  {item.everyday[lang]}
                </p>
              </div>

              <p className="pt-2.5 border-t border-ivory/10 text-[13px] text-stone/90 leading-relaxed">
                {item.balanceNote[lang]}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="space-y-10">
        {CORE_FUNCTION_GROUPS.map((group) => {
          const parentCategoryLabel =
            group.category === 'Perceiving'
              ? copy.functions.parentPerceiving
              : copy.functions.parentJudging;

          return (
            <section key={group.id} className="space-y-4">
              <div className="pb-3 border-b border-ivory/12 space-y-1">
                <p className="text-[13px] font-medium text-stone">
                  {parentCategoryLabel}
                </p>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-serif text-2xl sm:text-[28px] font-medium text-ivory leading-tight">
                    {group.title[lang]}
                  </h2>
                  <p className="font-serif text-lg sm:text-xl text-stone">
                    {group.pair[0]} <span className="text-stone/60">|</span> {group.pair[1]}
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
                  const isHighlighted = highlightedFn === fnCode;

                  return (
                    <div
                      key={fnCode}
                      id={`learn-${fnCode.toLowerCase()}`}
                      className={`scroll-mt-20 p-5 sm:p-6 rounded-md border flex flex-col justify-between gap-4 transition-colors duration-150 ${
                        isHighlighted
                          ? 'border-amber-gold bg-gradient-to-b from-amber-gold/16 via-vellum-elevated/82 to-vellum/65'
                          : 'border-ivory/14 bg-gradient-to-b from-vellum-elevated/72 to-vellum/55'
                      }`}
                    >
                      <div className="space-y-3.5">
                        <div className="space-y-2">
                          <span className="inline-block text-[13px] font-medium text-stone">
                            {directionLabel}
                          </span>

                          <div className="flex items-baseline gap-3.5">
                            <span
                              className={`font-serif text-4xl font-medium leading-none ${
                                isHighlighted ? 'text-amber-gold' : 'text-ivory'
                              }`}
                            >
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

                        <div className="space-y-2 pt-2 border-t border-ivory/10 text-[15px] leading-relaxed">
                          <p className="text-stone">
                            <span className="text-ivory/90 font-medium">
                              {copy.functions.asksLabel}:
                            </span>{' '}
                            {fn.asks[lang]}
                          </p>
                          <p className="text-stone">
                            <span className="text-ivory/90 font-medium">
                              {copy.functions.looksLikeLabel}:
                            </span>{' '}
                            {fn.looksLike[lang]}
                          </p>
                        </div>

                        <p className="text-[15px] text-stone leading-relaxed pt-1">
                          {fn.studyNote[lang]}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-ivory/10 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-stone">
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
                                className="w-4 h-4 text-ivory/80 shrink-0"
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
                                className="w-4 h-4 text-ivory/80 shrink-0"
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

              <p className="rounded-xl border border-ivory/12 bg-gradient-to-b from-vellum-elevated/60 to-vellum/45 backdrop-blur-sm px-5 py-4 text-[15px] text-stone leading-relaxed">
                <span className="text-ivory font-medium">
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
