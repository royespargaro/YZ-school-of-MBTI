import { ArrowUpRight } from 'lucide-react';
import { FunctionCode, FUNCTIONS, Lang, MbtiCode, UI_COPY } from '../data/mbtiData';
import { deriveStack } from '../utils/scoring';
import { SectionHeader, Tile } from './ui';

interface TypeFunctionsTabProps {
  lang: Lang;
  code: MbtiCode;
  onOpenFunction: (fnCode: FunctionCode) => void;
  onOpenLearnFn: (fnCode: FunctionCode) => void;
}

export function TypeFunctionsTab({
  lang,
  code,
  onOpenFunction,
  onOpenLearnFn,
}: TypeFunctionsTabProps) {
  const copy = UI_COPY[lang];
  const fnStack = deriveStack(code);

  return (
    <section className="space-y-4">
      <SectionHeader title={copy.profile.funcs} subtitle={copy.profile.stackHint} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {fnStack.map((fnCode, idx) => {
          const fn = FUNCTIONS[fnCode];
          const axisLabel =
            idx === 0 || idx === 3
              ? copy.profile.dominantVsInferior
              : copy.profile.auxiliaryVsTertiary;

          return (
            <Tile key={fnCode} className="flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-[13px] text-stone tabular-nums">
                  <span>
                    {idx + 1}. {copy.profile.roles[idx]}
                  </span>
                  <span>{axisLabel}</span>
                </div>

                <div className="flex items-baseline gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenFunction(fnCode)}
                    className="min-h-[44px] inline-flex items-baseline font-serif text-4xl font-medium text-ivory hover:underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
                  >
                    {fnCode}
                  </button>
                  <h3 className="font-serif text-xl font-medium text-ivory">{fn.name[lang]}</h3>
                </div>

                <p className="text-[15px] sm:text-base text-stone leading-relaxed">{fn.short[lang]}</p>
              </div>

              <div className="pt-2 border-t border-ivory/10">
                <a
                  href={`#learn-${fnCode.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenLearnFn(fnCode);
                  }}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-[13px] font-medium text-ivory hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-amber-gold"
                >
                  <span>{copy.profile.learnMore}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </Tile>
          );
        })}
      </div>

      <p className="text-[15px] text-stone">{copy.profile.fnote}</p>
    </section>
  );
}
