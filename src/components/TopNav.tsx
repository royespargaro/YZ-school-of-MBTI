import { Lang, UI_COPY } from '../data/mbtiData';

export type Screen = 'home' | 'quiz' | 'result' | 'browse' | 'type' | 'functions' | 'compatibility';

interface TopNavProps {
  lang: Lang;
  screen: Screen;
  hasResult: boolean;
  onNavigate: (screen: Screen) => void;
  onStartQuiz: () => void;
  onSetLang: (lang: Lang) => void;
}

export function TopNav({
  lang,
  screen,
  hasResult,
  onNavigate,
  onStartQuiz,
  onSetLang,
}: TopNavProps) {
  const copy = UI_COPY[lang];

  const navItems: { id: Screen; label: string }[] = [
    { id: 'browse', label: copy.nav.browse },
    { id: 'functions', label: copy.nav.functions },
    { id: 'compatibility', label: copy.nav.compatibility },
    ...(hasResult ? [{ id: 'result' as Screen, label: copy.nav.result }] : []),
  ];

  return (
    <header className="no-print border-b border-[#F3EFE6]/8 pt-3 pb-3 sm:py-4">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#F3EFE6] hover:text-[#D99B43] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] flex items-center focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-4"
        >
          YZ school of MBTI
        </button>

        <nav
          aria-label="Primary"
          className="order-3 md:order-2 w-full md:w-auto flex items-center gap-5 overflow-x-auto py-0.5"
        >
          <button
            type="button"
            onClick={onStartQuiz}
            className={`min-h-[36px] text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 border-b focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-4 ${
              screen === 'quiz'
                ? 'text-[#D99B43] border-[#D99B43]'
                : 'text-[#F3EFE6]/75 border-transparent hover:text-[#F3EFE6]'
            }`}
          >
            {copy.nav.quiz}
          </button>

          {navItems.map((item) => {
            const active =
              screen === item.id || (item.id === 'browse' && screen === 'type');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`min-h-[36px] text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 border-b focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-4 ${
                  active
                    ? 'text-[#D99B43] border-[#D99B43]'
                    : 'text-[#F3EFE6]/75 border-transparent hover:text-[#F3EFE6]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div
          role="group"
          aria-label="Language"
          className="order-2 md:order-3 inline-flex items-center border border-[#F3EFE6]/14 rounded-md bg-[#191714]/75 backdrop-blur-sm p-0.5 shrink-0"
        >
          {(['en', 'id'] as const).map((code) => {
            const active = lang === code;
            return (
              <button
                key={code}
                type="button"
                aria-pressed={active}
                onClick={() => onSetLang(code)}
                className={`min-h-[34px] min-w-[36px] px-2.5 py-1 text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 rounded-[5px] focus-visible:outline-2 focus-visible:outline-[#D99B43] ${
                  active
                    ? 'bg-[#D99B43] text-[#12110F]'
                    : 'text-[#A8A298] hover:text-[#F3EFE6]'
                }`}
              >
                {code.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
