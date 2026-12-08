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
    <div className="space-y-12 sm:space-y-16">
      <section className="pt-8 sm:pt-14 pb-2 space-y-7">
        <div className="space-y-4">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D99B43]">
            {copy.home.eyebrow}
          </p>
          <h1 className="font-serif text-[2.5rem] sm:text-5xl md:text-[3.5rem] font-medium leading-[1.03] tracking-[-0.015em] text-[#F3EFE6] max-w-[17ch]">
            {copy.home.title}
          </h1>
          <p className="text-[15px] sm:text-base text-[#A8A298] leading-relaxed max-w-[52ch]">
            {copy.home.lead}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
          {hasProgress ? (
            <>
              <button
                type="button"
                onClick={onResumeQuiz}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#D99B43] text-[#12110F] font-semibold text-sm rounded-md shadow-[0_8px_28px_rgba(217,155,67,0.18)] hover:bg-[#E4A852] active:translate-y-px transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-3 tabular-nums"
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
                className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 border border-[#F3EFE6]/14 bg-[#191714]/65 backdrop-blur-sm text-[#F3EFE6] text-sm font-medium rounded-md hover:border-[#D99B43]/70 hover:bg-[#D99B43]/10 active:translate-y-px transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-3"
              >
                {copy.profile.retake}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onStartQuiz}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#D99B43] text-[#12110F] font-semibold text-sm rounded-md shadow-[0_8px_28px_rgba(217,155,67,0.18)] hover:bg-[#E4A852] active:translate-y-px transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-3"
            >
              <span>{copy.home.start}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigate('browse')}
            className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 border border-[#F3EFE6]/14 bg-[#191714]/65 backdrop-blur-sm text-[#F3EFE6] text-sm font-medium rounded-md hover:border-[#D99B43]/70 hover:bg-[#D99B43]/10 active:translate-y-px transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-3"
          >
            {copy.home.browse}
          </button>
        </div>
      </section>

      <section className="pt-8 border-t border-[#F3EFE6]/10 grid grid-cols-1 sm:grid-cols-3 gap-7">
        <div className="space-y-1.5">
          <p className="text-xs tracking-[0.2em] uppercase text-[#A8A298] tabular-nums">
            01 · {lang === 'id' ? '16–20 Pertanyaan' : '16–20 Questions'}
          </p>
          <h2 className="font-serif text-xl font-medium text-[#F3EFE6]">
            {lang === 'id' ? 'Penentu seri adaptif' : 'Adaptive tiebreaking'}
          </h2>
          <p className="text-sm text-[#A8A298] leading-relaxed">
            {lang === 'id'
              ? 'Pertanyaan penentu tanpa opsi tengah hanya muncul bila skor tepat 50 / 50.'
              : 'A tiebreaker without a neutral midpoint appears only when a pair lands at 50 / 50.'}
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs tracking-[0.2em] uppercase text-[#A8A298] tabular-nums">
            02 · {lang === 'id' ? 'Kurikulum Fungsi' : 'Function Notes'}
          </p>
          <h2 className="font-serif text-xl font-medium text-[#F3EFE6]">
            {copy.functions.title}
          </h2>
          <p className="text-sm text-[#A8A298] leading-relaxed">
            {lang === 'id'
              ? 'Pelajari Ni, Ne, Si, Se, Ti, Te, Fi, dan Fe dari dominan hingga inferior.'
              : 'Explore Ni, Ne, Si, Se, Ti, Te, Fi, and Fe from dominant to inferior.'}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('functions')}
            className="pt-1 text-sm text-[#D99B43] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-3"
          >
            {lang === 'id' ? 'Buka catatan fungsi →' : 'Open function notes →'}
          </button>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs tracking-[0.2em] uppercase text-[#A8A298] tabular-nums">
            03 · {lang === 'id' ? 'Kecocokan' : 'Compatibility'}
          </p>
          <h2 className="font-serif text-xl font-medium text-[#F3EFE6]">
            {copy.compatibility.title}
          </h2>
          <p className="text-sm text-[#A8A298] leading-relaxed">{copy.home.studyNote}</p>
          <button
            type="button"
            onClick={() => onNavigate('compatibility')}
            className="pt-1 text-sm text-[#D99B43] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-3"
          >
            {lang === 'id' ? 'Jelajahi kecocokan →' : 'Explore compatibility →'}
          </button>
        </div>
      </section>

      <section className="pt-10 pb-2 border-t border-[#F3EFE6]/10 space-y-5">
        <h2 className="font-serif text-2xl font-medium text-[#F3EFE6] pb-3 border-b border-[#F3EFE6]/10">
          {copy.about.heading}
        </h2>

        <div className="space-y-4 max-w-[60ch]">
          <p className="text-[14.5px] text-[#A8A298] leading-[1.7]">
            {copy.about.p1.startsWith('YZ ') ? (
              <>
                <span className="float-left mr-2.5 mt-0.5 font-serif text-[2.75rem] font-semibold leading-[0.82] tracking-[-0.02em] text-[#D99B43]">
                  YZ
                </span>
                {copy.about.p1.slice(3)}
              </>
            ) : (
              copy.about.p1
            )}
          </p>
          <p className="clear-both text-[14.5px] text-[#A8A298] leading-[1.7]">{copy.about.p2}</p>
        </div>

        <div className="pt-1 space-y-2 text-[13.5px] text-[#A8A298] leading-relaxed">
          <p>
            <span>{copy.about.igPrefix}</span>
            <a
              href="https://instagram.com/yuqazette"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D99B43] underline underline-offset-4 hover:text-[#E4A852] transition-colors focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-3"
            >
              {copy.about.igLabel}
            </a>
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${copy.about.email}`}
              className="text-[#D99B43] underline underline-offset-4 hover:text-[#E4A852] transition-colors focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-3"
            >
              {copy.about.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={emailCopied ? copy.about.emailCopied : copy.about.copyEmail}
              className="inline-flex items-center gap-1 min-h-[32px] px-1.5 text-xs text-[#A8A298] hover:text-[#F3EFE6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D99B43] focus-visible:outline-offset-3"
            >
              {emailCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#D99B43]" aria-hidden="true" />
                  <span className="text-[#D99B43]">{copy.about.emailCopied}</span>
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
