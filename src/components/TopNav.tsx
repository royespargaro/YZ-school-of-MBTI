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

export function TopNav({ lang, route, hasResult, onNavigate, onOpenTestOrResult, onSetLang }: TopNavProps) {
  const copy = UI_COPY[lang];
  const navItems = [
    { id: 'assessment', label: copy.nav.test, active: hasResult ? route.page === 'me' : route.page === 'quiz', onClick: onOpenTestOrResult },
    { id: 'types', label: copy.nav.types, active: route.page === 'types' || route.page === 'type', onClick: () => onNavigate({ page: 'types', group: 'ALL' }) },
    { id: 'matrix', label: copy.nav.matches, active: route.page === 'matrix', onClick: () => onNavigate({ page: 'matrix' }) },
    { id: 'learn', label: copy.nav.learn, active: route.page === 'learn', onClick: () => onNavigate({ page: 'learn' }) },
  ];

  return (
    <header className="yz-topbar no-print relative z-10">
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 md:flex-nowrap md:gap-10">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          aria-label={copy.brandName}
          className="order-1 flex items-center gap-3 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text"
        >
          <span className="yz-topbar__brand">YZ school of MBTI</span>
        </button>

        <nav aria-label={copy.nav.primaryAria} className="order-3 md:order-2 w-full md:w-auto flex items-center justify-between md:justify-start border-t border-silver/[0.07] md:border-t-0 pt-2 md:pt-0">
          {navItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-current={item.active ? 'page' : undefined}
              onClick={item.onClick}
              className={`min-h-[44px] px-1 text-sm whitespace-nowrap shrink-0 cursor-pointer border-b-2 border-transparent focus-visible:outline-2 focus-visible:outline-teal-text ${item.active ? 'text-ivory font-medium' : 'text-stone hover:text-ivory'}`}
            >
              <span className="hidden lg:inline mr-2 text-[10px] text-muted font-mono tabular-nums">0{index + 1}</span>{item.label}
            </button>
          ))}
        </nav>

        <div role="group" aria-label={copy.nav.languageAria} className="yz-lang-switch order-2 md:order-3 inline-flex items-center gap-0.5 shrink-0">
          {(['en', 'id'] as const).map((code) => (
            <button
              key={code}
              type="button"
              aria-pressed={lang === code}
              onClick={() => onSetLang(code)}
              className={`yz-lang-switch__btn min-h-[44px] sm:min-h-[36px] min-w-[44px] sm:min-w-[36px] px-2 text-[10px] font-mono tracking-wider cursor-pointer border-b-2 border-transparent transition-colors duration-150 ${lang === code ? 'yz-lang-switch__btn--active text-ivory font-medium' : 'text-stone hover:text-ivory'}`}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
