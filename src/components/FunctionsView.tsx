import {
  FunctionCode,
  FUNCTIONS,
  Lang,
  MbtiCode,
  TYPES,
  UI_COPY,
} from '../data/mbtiData';
import { deriveStack } from '../utils/scoring';

interface FunctionsViewProps {
  lang: Lang;
  onSelectType: (code: MbtiCode) => void;
}

const JUDGING_FNS: FunctionCode[] = ['Te', 'Ti', 'Fe', 'Fi'];
const PERCEIVING_FNS: FunctionCode[] = ['Ne', 'Ni', 'Se', 'Si'];

const AXIS_PAIRS: [FunctionCode, FunctionCode][] = [
  ['Ni', 'Se'],
  ['Ne', 'Si'],
  ['Ti', 'Fe'],
  ['Te', 'Fi'],
];

const ALL_CODES = Object.keys(TYPES) as MbtiCode[];

export function FunctionsView({ lang, onSelectType }: FunctionsViewProps) {
  const copy = UI_COPY[lang];

  const renderGroup = (title: string, codes: FunctionCode[]) => (
    <div className="space-y-4">
      <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#F3EFE6] pb-3 border-b border-[#F3EFE6]/12">
        {title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
        {codes.map((fnCode) => {
          const fn = FUNCTIONS[fnCode];
          const domTypes = ALL_CODES.filter((c) => deriveStack(c)[0] === fnCode);
          const auxTypes = ALL_CODES.filter((c) => deriveStack(c)[1] === fnCode);

          return (
            <div key={fnCode} className="py-6 border-b border-[#F3EFE6]/12 space-y-3">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-4xl font-medium text-[#D99B43]">
                  {fnCode}
                </span>
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#F3EFE6]">
                    {fn.name[lang]}
                  </h3>
                  <p className="text-sm text-[#F3EFE6]/90">{fn.short[lang]}</p>
                </div>
              </div>

              <p className="text-sm text-[#A8A298] leading-relaxed">
                {fn.studyNote[lang]}
              </p>

              <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#A8A298]">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span>{copy.functions.domIn}:</span>
                  {domTypes.map((typeCode) => (
                    <button
                      key={typeCode}
                      type="button"
                      onClick={() => onSelectType(typeCode)}
                      className="min-h-[36px] inline-flex items-center font-serif text-sm font-semibold text-[#F3EFE6] hover:text-[#D99B43] underline underline-offset-4 cursor-pointer"
                    >
                      {typeCode}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span>{copy.functions.auxIn}:</span>
                  {auxTypes.map((typeCode) => (
                    <button
                      key={typeCode}
                      type="button"
                      onClick={() => onSelectType(typeCode)}
                      className="min-h-[36px] inline-flex items-center font-serif text-sm font-semibold text-[#F3EFE6] hover:text-[#D99B43] underline underline-offset-4 cursor-pointer"
                    >
                      {typeCode}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section className="space-y-12">
      <header className="pb-6 border-b border-[#F3EFE6]/12 space-y-2">
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#F3EFE6]">
          {copy.functions.title}
        </h1>
        <p className="text-sm sm:text-base text-[#A8A298] max-w-2xl">
          {copy.functions.subtitle}
        </p>
      </header>

      <div className="space-y-4">
        <div className="pb-3 border-b border-[#F3EFE6]/12 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#F3EFE6]">
            {copy.functions.axisPairs}
          </h2>
          <p className="text-xs text-[#A8A298]">{copy.functions.axisPairsNote}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {AXIS_PAIRS.map(([a, b]) => (
            <div
              key={`${a}-${b}`}
              className="p-4 bg-[#191714] border border-[#F3EFE6]/12 space-y-2"
            >
              <p className="font-serif text-2xl font-medium text-[#D99B43]">
                {a} ↔ {b}
              </p>
              <p className="text-xs text-[#F3EFE6]">
                {FUNCTIONS[a].name[lang]} · {FUNCTIONS[b].name[lang]}
              </p>
              <p className="text-xs text-[#A8A298] leading-relaxed">
                {FUNCTIONS[a].short[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {renderGroup(copy.functions.perceiving, PERCEIVING_FNS)}
      {renderGroup(copy.functions.judging, JUDGING_FNS)}
    </section>
  );
}
