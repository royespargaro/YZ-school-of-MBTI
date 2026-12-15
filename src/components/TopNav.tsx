import { Lang, UI_COPY } from '../data/mbtiData';
import { Route } from '../hooks/useHashRoute';

interface TopNavProps {
  lang: Lang;
  route: Route;
  hasResult: boolean;
  onNavigate: (route: Route) => void;
  onOpenTestOrResult: () => void;
  onSetLang: (lang: Lang) => void;
}

export function TopNav({
  lang,
  route,
  hasResult,
  onNavigate,
  onOpenTestOrResult,
  onSetLang,
}: TopNavProps) {
  const copy = UI_COPY[lang];

  const isTestOrMeActive = hasResult ? route.page === 'me' : route.page === 'quiz';
  const isTypesActive = route.page === 'types' || route.page === 'type';
  const isMatchesActive = route.page === 'matrix';
  const isLearnActive = route.page === 'learn';

  const navItems = [
    {
      id: hasResult ? 'me' : 'quiz',
      label: hasResult ? copy.nav.me : copy.nav.test,
      active: isTestOrMeActive,
      onClick: onOpenTestOrResult,
    },
    {
      id: 'types',
      label: copy.nav.types,
      active: isTypesActive,
      onClick: () => onNavigate({ page: 'types', group: 'ALL' }),
    },
    {
      id: 'matrix',
      label: copy.nav.matches,
      active: isMatchesActive,
      onClick: () => onNavigate({ page: 'matrix' }),
    },
    {
      id: 'learn',
      label: copy.nav.learn,
      active: isLearnActive,
      onClick: () => onNavigate({ page: 'learn' }),
    },
  ];

  return (
    <header className="no-print relative border-b border-ivory/15 pt-2 pb-3 md:py-4">
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 md:flex-nowrap md:gap-10">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="order-1 font-serif text-xl sm:text-[26px] font-semibold tracking-tight text-ivory hover:text-ivory/80 transition-colors duration-150 motion-reduce:transition-none whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] flex items-center focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-4"
        >
          {copy.brandName}
        </button>

        <nav
          aria-label={copy.nav.primaryAria}
          className="order-3 md:order-2 w-full md:w-auto flex items-center justify-between md:justify-start gap-3 sm:gap-7 border-t border-ivory/10 md:border-t-0 pt-2 md:pt-0"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={item.active ? 'page' : undefined}
              onClick={item.onClick}
              className={`min-h-[44px] px-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 motion-reduce:transition-none border-b-2 md:border-b focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-4 ${
                item.active
                  ? 'text-amber-gold border-amber-gold'
                  : 'text-ivory/80 border-transparent hover:text-ivory'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div
          role="group"
          aria-label={copy.nav.languageAria}
          className="order-2 md:order-3 inline-flex items-center border border-ivory/15 rounded-md bg-transparent p-0.5 shrink-0"
        >
          {(['en', 'id'] as const).map((code) => {
            const active = lang === code;
            return (
              <button
                key={code}
                type="button"
                aria-pressed={active}
                onClick={() => onSetLang(code)}
                className={`min-h-[44px] min-w-[44px] px-2.5 py-1 text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 motion-reduce:transition-none rounded-[5px] focus-visible:outline-2 focus-visible:outline-amber-gold ${
                  active ? 'bg-ivory/10 text-ivory' : 'text-stone hover:text-ivory'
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
