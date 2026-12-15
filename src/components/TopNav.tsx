import {
  Award,
  ClipboardCheck,
  Grid2X2,
  HeartHandshake,
  Layers,
} from 'lucide-react';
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

  const mobileTabs = [
    hasResult
      ? {
          id: 'result' as Screen,
          label: lang === 'id' ? 'Hasil' : 'Result',
          icon: Award,
          active: screen === 'result',
          onClick: () => onNavigate('result'),
        }
      : {
          id: 'quiz' as Screen,
          label: lang === 'id' ? 'Tes' : 'Test',
          icon: ClipboardCheck,
          active: screen === 'quiz',
          onClick: onStartQuiz,
        },
    {
      id: 'browse' as Screen,
      label: lang === 'id' ? 'Tipe' : 'Types',
      icon: Grid2X2,
      active: screen === 'browse' || screen === 'type',
      onClick: () => onNavigate('browse'),
    },
    {
      id: 'functions' as Screen,
      label: lang === 'id' ? 'Fungsi' : 'Functions',
      icon: Layers,
      active: screen === 'functions',
      onClick: () => onNavigate('functions'),
    },
    {
      id: 'compatibility' as Screen,
      label: lang === 'id' ? 'Cocok' : 'Matches',
      icon: HeartHandshake,
      active: screen === 'compatibility',
      onClick: () => onNavigate('compatibility'),
    },
  ];

  return (
    <>
      <header className="no-print relative border-b border-ivory/10 py-3 sm:py-4">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-gold/30 to-transparent" />
        <div className="flex items-center justify-between gap-4 md:gap-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-ivory hover:text-amber-gold transition-colors duration-150 motion-reduce:transition-none whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] flex items-center focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-4"
          >
            YZ school of MBTI
          </button>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-6 py-0.5">
            <button
              type="button"
              onClick={onStartQuiz}
              className={`min-h-[44px] text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 motion-reduce:transition-none border-b focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-4 ${
                screen === 'quiz'
                  ? 'text-amber-gold border-amber-gold'
                  : 'text-ivory/80 border-transparent hover:text-ivory'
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
                  className={`min-h-[44px] text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 motion-reduce:transition-none border-b focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-4 ${
                    active
                      ? 'text-amber-gold border-amber-gold'
                      : 'text-ivory/80 border-transparent hover:text-ivory'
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
            className="inline-flex items-center border border-ivory/15 rounded-md bg-vellum/80 backdrop-blur-sm p-0.5 shrink-0"
          >
            {(['en', 'id'] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSetLang(code)}
                  className={`min-h-[40px] min-w-[42px] px-2.5 py-1 text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 motion-reduce:transition-none rounded-[5px] focus-visible:outline-2 focus-visible:outline-amber-gold ${
                    active
                      ? 'bg-gradient-to-r from-amber-gold to-amber-gold/85 text-ink'
                      : 'text-stone hover:text-ivory'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Mobile floating pill navigation (hidden during active quiz) */}
      {screen !== 'quiz' && (
        <nav
          aria-label="Mobile navigation"
          className="no-print md:hidden fixed left-3 right-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-40 h-16 rounded-2xl bg-vellum border border-ivory/20 [box-shadow:0_-10px_28px_-4px_color-mix(in_srgb,var(--color-ink)_85%,transparent),0_8px_24px_color-mix(in_srgb,var(--color-ink)_70%,transparent)] px-2"
        >
          <div className="grid grid-cols-4 items-center h-full">
            {mobileTabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={tab.active ? 'page' : undefined}
                  onClick={tab.onClick}
                  className={`min-w-[44px] min-h-[44px] h-full flex flex-col items-center justify-center gap-1 px-1 cursor-pointer transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:rounded-xl ${
                    tab.active ? 'text-amber-gold' : 'text-ivory/75 hover:text-ivory'
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center rounded-full px-3.5 py-0.5 transition-colors duration-150 motion-reduce:transition-none ${
                      tab.active ? 'bg-amber-gold/15' : 'bg-transparent'
                    }`}
                  >
                    <Icon className="w-[22px] h-[22px] shrink-0" aria-hidden="true" />
                  </span>
                  <span
                    className={`text-xs leading-none whitespace-nowrap ${
                      tab.active ? 'font-semibold' : 'font-medium'
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </>
  );
}
