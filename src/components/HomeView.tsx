import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { Lang, UI_COPY } from '../data/mbtiData';
import { Screen } from './TopNav';

interface HomeViewProps {
  lang: Lang;
  hasProgress: boolean;
  answeredCount: number;
  totalPlanned: number;
  onStartQuiz: () => void;
  onResumeQuiz: () => void;
  onNavigate: (screen: Screen) => void;
}

export function HomeView({
  lang,
  hasProgress,
  answeredCount,
  totalPlanned,
  onStartQuiz,
  onResumeQuiz,
  onNavigate,
}: HomeViewProps) {
  const copy = UI_COPY[lang];
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(copy.about.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  return (
    <div className="space-y-14 sm:space-y-16">
      <section className="relative pt-6 sm:pt-12 pb-4 space-y-7">
        <div className="space-y-4">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-amber-gold">
            {copy.home.eyebrow}
          </p>
          <h1 className="font-serif text-[clamp(2.35rem,5.4vw,3.75rem)] font-medium leading-[1.03] tracking-[-0.015em] text-ivory max-w-[17ch]">
            {copy.home.title}
          </h1>
          <p className="text-base sm:text-[17px] text-stone leading-relaxed max-w-[52ch]">
            {copy.home.lead}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
          {hasProgress ? (
            <>
              <button
                type="button"
                onClick={onResumeQuiz}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-gold to-amber-gold/85 text-ink font-semibold text-sm rounded-md shadow-lg hover:opacity-95 active:translate-y-px transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-3 tabular-nums"
              >
                <span>{copy.home.resume}</span>
                <span className="opacity-75">
                  ({answeredCount}/{totalPlanned})
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onStartQuiz}
                className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 border border-ivory/15 bg-gradient-to-b from-vellum-elevated/70 to-vellum/80 backdrop-blur-sm text-ivory text-sm font-medium rounded-md hover:border-amber-gold/70 hover:bg-amber-gold/10 active:translate-y-px transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-3"
              >
                {copy.profile.retake}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onStartQuiz}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-gold to-amber-gold/85 text-ink font-semibold text-sm rounded-md shadow-lg hover:opacity-95 active:translate-y-px transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-3"
            >
              <span>{copy.home.start}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigate('browse')}
            className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 border border-ivory/15 bg-gradient-to-b from-vellum-elevated/70 to-vellum/80 backdrop-blur-sm text-ivory text-sm font-medium rounded-md hover:border-amber-gold/70 hover:bg-amber-gold/10 active:translate-y-px transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-3"
          >
            {copy.home.browse}
          </button>
        </div>
      </section>

      <section className="pt-8 border-t border-ivory/10 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        <div className="p-5 rounded-lg border border-ivory/10 bg-gradient-to-b from-vellum-elevated/65 to-vellum/80 space-y-2">
          <p className="text-xs tracking-[0.2em] uppercase text-stone tabular-nums">
            01 · {lang === 'id' ? '16–20 Pertanyaan' : '16–20 Questions'}
          </p>
          <h2 className="font-serif text-[22px] font-medium text-ivory leading-snug">
            {lang === 'id' ? 'Penentu seri adaptif' : 'Adaptive tiebreaking'}
          </h2>
          <p className="text-[15px] text-stone leading-relaxed">
            {lang === 'id'
              ? 'Pertanyaan penentu tanpa opsi tengah hanya muncul bila skor tepat 50 / 50.'
              : 'A tiebreaker without a neutral midpoint appears only when a pair lands at 50 / 50.'}
          </p>
        </div>

        <div className="p-5 rounded-lg border border-ivory/10 bg-gradient-to-b from-vellum-elevated/65 to-vellum/80 space-y-2 flex flex-col justify-between">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.2em] uppercase text-stone tabular-nums">
              02 · {lang === 'id' ? 'Kurikulum Fungsi' : 'Function Notes'}
            </p>
            <h2 className="font-serif text-[22px] font-medium text-ivory leading-snug">
              {copy.functions.title}
            </h2>
            <p className="text-[15px] text-stone leading-relaxed">
              {lang === 'id'
                ? 'Pelajari Ni, Ne, Si, Se, Ti, Te, Fi, dan Fe dari dominan hingga inferior.'
                : 'Explore Ni, Ne, Si, Se, Ti, Te, Fi, and Fe from dominant to inferior.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('functions')}
            className="min-h-[44px] inline-flex items-center text-sm font-medium text-amber-gold hover:underline underline-offset-4 cursor-pointer whitespace-nowrap self-start focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-3"
          >
            {lang === 'id' ? 'Buka catatan fungsi →' : 'Open function notes →'}
          </button>
        </div>

        <div className="p-5 rounded-lg border border-ivory/10 bg-gradient-to-b from-vellum-elevated/65 to-vellum/80 space-y-2 flex flex-col justify-between">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.2em] uppercase text-stone tabular-nums">
              03 · {lang === 'id' ? 'Kecocokan' : 'Compatibility'}
            </p>
            <h2 className="font-serif text-[22px] font-medium text-ivory leading-snug">
              {copy.compatibility.title}
            </h2>
            <p className="text-[15px] text-stone leading-relaxed">{copy.home.studyNote}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('compatibility')}
            className="min-h-[44px] inline-flex items-center text-sm font-medium text-amber-gold hover:underline underline-offset-4 cursor-pointer whitespace-nowrap self-start focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-3"
          >
            {lang === 'id' ? 'Jelajahi kecocokan →' : 'Explore compatibility →'}
          </button>
        </div>
      </section>

      <section className="relative pt-10 pb-2 border-t border-ivory/10 space-y-5">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-amber-gold/45 via-ivory/15 to-transparent" />

        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ivory pb-3 border-b border-ivory/10">
          {copy.about.heading}
        </h2>

        <div className="space-y-4 max-w-[62ch]">
          <p className="text-[15.5px] text-stone leading-[1.72]">
            {copy.about.p1.startsWith('YZ ') ? (
              <>
                <span className="float-left mr-3 mt-0.5 font-serif text-[2.85rem] font-semibold leading-[0.82] tracking-[-0.02em] text-amber-gold">
                  YZ
                </span>
                {copy.about.p1.slice(3)}
              </>
            ) : (
              copy.about.p1
            )}
          </p>
          <p className="clear-both text-[15.5px] text-stone leading-[1.72]">{copy.about.p2}</p>
        </div>

        <div className="pt-1 space-y-2 text-sm text-stone leading-relaxed">
          <p>
            <span>{copy.about.igPrefix}</span>
            <a
              href="https://instagram.com/yuqazette"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-gold underline underline-offset-4 hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-3"
            >
              {copy.about.igLabel}
            </a>
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${copy.about.email}`}
              className="min-h-[44px] inline-flex items-center text-amber-gold underline underline-offset-4 hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-3"
            >
              {copy.about.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={emailCopied ? copy.about.emailCopied : copy.about.copyEmail}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 text-xs text-stone hover:text-ivory transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-3"
            >
              {emailCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-amber-gold" aria-hidden="true" />
                  <span className="text-amber-gold">{copy.about.emailCopied}</span>
                </>
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
