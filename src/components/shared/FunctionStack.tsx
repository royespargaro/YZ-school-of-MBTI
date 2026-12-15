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
              className="min-h-[44px] rounded-md border border-ivory/12 bg-vellum p-5 sm:p-6 text-center space-y-1.5 hover:border-teal-text/50 hover:bg-vellum-elevated transition-colors duration-150 motion-reduce:transition-none cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text"
            >
              {tileContent}
            </button>
          );
        }

        return (
          <div
            key={fnCode}
            className="rounded-md border border-ivory/12 bg-vellum p-5 sm:p-6 text-center space-y-1.5"
          >
            {tileContent}
          </div>
        );
      })}
    </div>
  );
}
