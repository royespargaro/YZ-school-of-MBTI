import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, X } from 'lucide-react';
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
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const navItems = [
    {
      id: 'home',
      label: copy.nav.home,
      active: route.page === 'home',
      onClick: () => onNavigate({ page: 'home' }),
    },
    {
      id: 'assessment',
      label: hasResult ? copy.nav.me : copy.nav.test,
      active: hasResult ? route.page === 'me' : route.page === 'quiz',
      onClick: onOpenTestOrResult,
    },
    {
      id: 'types',
      label: copy.nav.types,
      active: route.page === 'types' || route.page === 'type',
      onClick: () => onNavigate({ page: 'types', group: 'ALL' }),
    },
    {
      id: 'matrix',
      label: copy.nav.matches,
      active: route.page === 'matrix',
      onClick: () => onNavigate({ page: 'matrix' }),
    },
    {
      id: 'learn',
      label: copy.nav.learn,
      active: route.page === 'learn',
      onClick: () => onNavigate({ page: 'learn' }),
    },
  ];

  // Lock body scroll without shifting page width, and listen for Escape while open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    dialogRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleClose = () => {
    setMenuOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const handleItemClick = (action: () => void) => {
    setMenuOpen(false);
    action();
  };

  const menuLabel = lang === 'id' ? 'Menu' : 'Menu';
  const closeLabel = lang === 'id' ? 'Tutup' : 'Close';

  const langToggle = (
    <div
      role="group"
      aria-label={copy.nav.languageAria}
      className="yz-lang-switch inline-flex items-center gap-0.5 shrink-0"
    >
      {(['en', 'id'] as const).map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={lang === code}
          onClick={() => onSetLang(code)}
          className={`yz-lang-switch__btn min-h-[44px] sm:min-h-[36px] min-w-[40px] sm:min-w-[34px] px-1.5 text-[10px] font-mono tracking-wider cursor-pointer border-b-2 border-transparent transition-colors duration-150 ${
            lang === code
              ? 'yz-lang-switch__btn--active text-ivory font-medium'
              : 'text-stone hover:text-ivory'
          }`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );

  const drawer = menuOpen ? (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={copy.nav.primaryAria}
      className="yz-menu-overlay no-print outline-none"
    >
      <div className="yz-menu-overlay__inner">
        <div className="yz-menu-overlay__top">
          <button
            type="button"
            onClick={() => handleItemClick(() => onNavigate({ page: 'home' }))}
            aria-label={copy.brandName}
            className="flex items-center whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text"
          >
            <span className="yz-topbar__brand">{copy.brandName}</span>
          </button>

          <div className="flex items-center gap-3 shrink-0">
            {langToggle}
            <button
              ref={closeRef}
              type="button"
              onClick={handleClose}
              aria-label={closeLabel}
              className="yz-menu-trigger yz-menu-trigger--open whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{closeLabel}</span>
              <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav aria-label={copy.nav.primaryAria} className="yz-menu-overlay__nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={item.active ? 'page' : undefined}
              onClick={() => handleItemClick(item.onClick)}
              className={`yz-menu-overlay__link ${item.active ? 'yz-menu-overlay__link--active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="yz-menu-overlay__foot">
          <p className="yz-menu-overlay__credit">
            {copy.brandName} · {copy.brandSub}
          </p>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <header className="yz-topbar no-print relative z-10">
        <div className="yz-topbar__row flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            aria-label={copy.brandName}
            className="flex items-center whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text"
          >
            <span className="yz-topbar__brand">{copy.brandName}</span>
          </button>

          <div className="yz-topbar__actions flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            {langToggle}
            <button
              ref={triggerRef}
              type="button"
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="yz-menu-trigger whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{menuLabel}</span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                  menuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </header>

      {typeof document !== 'undefined' ? createPortal(drawer, document.body) : null}
    </>
  );
}
