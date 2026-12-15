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
    <header className="yz-topbar no-print relative">
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 md:flex-nowrap md:gap-10">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          aria-label="YZ Cognitive Institute — home"
          className="order-1 flex items-center gap-3 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-amber-gold/50 text-amber-gold font-serif text-lg">Y</span>
          <span className="flex flex-col items-start leading-none">
            <span className="font-serif text-xl sm:text-[25px] font-semibold tracking-tight text-ivory">YZ</span>
            <span className="mt-1 text-[7px] tracking-[.19em] uppercase text-stone">Cognitive Institute</span>
          </span>
        </button>

        <nav aria-label={copy.nav.primaryAria} className="order-3 md:order-2 w-full md:w-auto flex items-center justify-between md:justify-start border-t border-ivory/10 md:border-t-0 pt-2 md:pt-0">
          {navItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-current={item.active ? 'page' : undefined}
              onClick={item.onClick}
              className={`min-h-[44px] px-1 text-sm whitespace-nowrap shrink-0 cursor-pointer border-b-2 border-transparent focus-visible:outline-2 focus-visible:outline-amber-gold ${item.active ? 'text-amber-gold' : 'text-stone hover:text-ivory'}`}
            >
              <span className="hidden lg:inline mr-2 text-[8px] opacity-45 font-mono">0{index + 1}</span>{item.label}
            </button>
          ))}
        </nav>

        <div role="group" aria-label={copy.nav.languageAria} className="order-2 md:order-3 inline-flex items-center shrink-0">
          {(['en', 'id'] as const).map((code) => (
            <button
              key={code}
              type="button"
              aria-pressed={lang === code}
              onClick={() => onSetLang(code)}
              className={`min-h-[36px] min-w-[36px] px-2 text-[9px] font-mono tracking-wider cursor-pointer ${lang === code ? 'text-amber-gold' : 'text-stone hover:text-ivory'}`}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
