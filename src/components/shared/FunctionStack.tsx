import { FunctionCode, FUNCTIONS, Lang, UI_COPY } from '../../data/mbtiData';

interface FunctionStackProps {
  lang: Lang;
  stack: readonly [FunctionCode, FunctionCode, FunctionCode, FunctionCode];
  onSelectFunction?: (fnCode: FunctionCode) => void;
}

export function FunctionStack({ lang, stack, onSelectFunction }: FunctionStackProps) {
  const copy = UI_COPY[lang];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
      {stack.map((fnCode, idx) => {
        const fn = FUNCTIONS[fnCode];
        const tileContent = (
          <>
            <p className="font-serif text-3xl sm:text-4xl font-medium text-ivory leading-none">
              {fnCode}
            </p>
            <p className="text-[13px] sm:text-sm font-medium text-stone">
              {copy.profile.roles[idx]}
            </p>
          </>
        );

        if (onSelectFunction) {
          return (
            <button
              key={fnCode}
              type="button"
              onClick={() => onSelectFunction(fnCode)}
              aria-label={`${fnCode} · ${fn.name[lang]} (${copy.profile.roles[idx]})`}
              className="min-h-[44px] rounded-xl border border-ivory/15 bg-vellum-elevated p-6 text-center space-y-1.5 hover:border-ivory/35 hover:bg-vellum transition-colors duration-150 motion-reduce:transition-none cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
            >
              {tileContent}
            </button>
          );
        }

        return (
          <div
            key={fnCode}
            className="rounded-xl border border-ivory/15 bg-vellum-elevated p-6 text-center space-y-1.5"
          >
            {tileContent}
          </div>
        );
      })}
    </div>
  );
}
