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
    {
      id: 'quiz' as Screen,
      label: lang === 'id' ? 'Tes' : 'Test',
      icon: ClipboardCheck,
      active: screen === 'quiz',
      onClick: onStartQuiz,
    },
    {
      id: 'browse' as Screen,
      label: copy.nav.browse,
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
    ...(hasResult
      ? [
          {
            id: 'result' as Screen,
            label: lang === 'id' ? 'Hasil' : 'Result',
            icon: Award,
            active: screen === 'result',
            onClick: () => onNavigate('result'),
          },
        ]
      : []),
  ];

  return (
    <>
      <header className="no-print border-b border-[#F3EFE6]/8 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-4 md:gap-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#F3EFE6] hover:text-[#D99B43] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] flex items-center focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-4"
          >
            YZ school of MBTI
          </button>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 py-0.5"
          >
            <button
              type="button"
              onClick={onStartQuiz}
              className={`min-h-[40px] text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 border-b focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-4 ${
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
                  className={`min-h-[40px] text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 border-b focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-4 ${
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
            className="inline-flex items-center border border-[#F3EFE6]/14 rounded-md bg-[#191714]/75 backdrop-blur-sm p-0.5 shrink-0"
          >
            {(['en', 'id'] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSetLang(code)}
                  className={`min-h-[38px] min-w-[40px] px-2.5 py-1 text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 rounded-[5px] focus-visible:outline-2 focus-visible:outline-[#D99B43] ${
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

      {/* Mobile thumb-zone bottom navigation */}
      <nav
        aria-label="Mobile navigation"
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#141310]/95 backdrop-blur-md border-t border-[#F3EFE6]/12 pb-[env(safe-area-inset-bottom)]"
      >
        <div
          className={`grid items-center h-14 ${
            mobileTabs.length === 5 ? 'grid-cols-5' : 'grid-cols-4'
          }`}
        >
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={tab.active ? 'page' : undefined}
                onClick={tab.onClick}
                className={`h-full min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#D99B43] ${
                  tab.active
                    ? 'text-[#D99B43]'
                    : 'text-[#A8A298] hover:text-[#F3EFE6]'
                }`}
              >
                <Icon className="w-[19px] h-[19px] shrink-0" aria-hidden="true" />
                <span className="text-[10px] font-medium tracking-tight leading-none whitespace-nowrap truncate max-w-full">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
