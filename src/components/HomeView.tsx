import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { Lang, UI_COPY } from '../data/mbtiData';
import { Button } from './ui';

interface HomeViewProps {
  lang: Lang;
  hasResult: boolean;
  hasProgress: boolean;
  answeredCount: number;
  totalPlanned: number;
  onStartQuiz: () => void;
  onResumeQuiz: () => void;
  onSeeResult: () => void;
  onBrowseTypes: () => void;
}

export function HomeView({
  lang,
  hasResult,
  hasProgress,
  answeredCount,
  totalPlanned,
  onStartQuiz,
  onResumeQuiz,
  onSeeResult,
  onBrowseTypes,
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
    <div className="space-y-16 sm:space-y-20">
      <section className="yz-home-spread relative pt-5 sm:pt-10 pb-4 space-y-8 sm:space-y-10">
        <div className="yz-home-hero relative grid lg:grid-cols-[minmax(0,1.12fr)_minmax(280px,.88fr)] gap-8 lg:gap-10 items-center">
        <div className="relative max-w-4xl space-y-5 sm:space-y-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-4 -inset-y-3 -z-10 rounded-3xl bg-[radial-gradient(ellipse_90%_85%_at_30%_45%,color-mix(in_srgb,var(--color-ink)_72%,transparent),transparent_78%)]"
          />
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-amber-gold/90">{copy.home.eyebrow}</p>
          <h1
            tabIndex={-1}
            className="font-serif text-[clamp(2.75rem,7.2vw,5.6rem)] font-medium leading-[1.08] tracking-[-0.015em] text-ivory max-w-[15ch] focus:outline-none"
          >
            {copy.home.title}
          </h1>
          <p className="text-base sm:text-lg text-stone leading-[1.8] max-w-[58ch]">
            {copy.home.lead}
          </p>
        </div>
        <div className="yz-home-art relative hidden lg:flex items-center justify-center min-h-[330px]" aria-hidden="true">
          <div className="yz-home-art__orbit yz-home-art__orbit--outer" />
          <div className="yz-home-art__orbit yz-home-art__orbit--inner" />
          <div className="yz-home-art__core"><span>YZ</span><small>HUMAN<br />PATTERNS</small></div>
          <span className="yz-home-art__axis yz-home-art__axis--top">INTROVERSION</span>
          <span className="yz-home-art__axis yz-home-art__axis--right">INTUITION</span>
          <span className="yz-home-art__axis yz-home-art__axis--bottom">PERCEPTION</span>
          <span className="yz-home-art__axis yz-home-art__axis--left">THINKING</span>
          <span className="yz-home-art__index">01 — 16 / THE TYPE ARCHIVE</span>
        </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
          {hasResult ? (
            <Button variant="primary" className="min-h-[48px] px-6" onClick={onSeeResult}>
              <span>{copy.home.seeResult}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          ) : hasProgress ? (
            <Button
              variant="primary"
              className="min-h-[48px] px-6 tabular-nums"
              onClick={onResumeQuiz}
            >
              <span>{copy.home.resume}</span>
              <span className="opacity-75">
                ({answeredCount}/{totalPlanned})
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button variant="primary" className="min-h-[48px] px-6" onClick={onStartQuiz}>
              <span>{copy.home.start}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          )}

          <Button variant="secondary" className="min-h-[48px] px-6" onClick={onBrowseTypes}>
            {copy.home.browse}
          </Button>
        </div>

        {/* Quiet translucent glass ribbon for 3 user-perspective benefits */}
        <div className="relative border-y border-ivory/15 py-5 sm:py-6">
          <ul
            aria-label={copy.home.benefitsAria}
            className="relative grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 text-[14px] sm:text-[15px] text-stone"
          >
            {copy.home.benefits.map((benefit) => (
              <li key={benefit} className="leading-relaxed sm:pr-5 sm:border-r sm:last:border-r-0 sm:border-ivory/10">
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative pt-8 pb-2 space-y-6 border-t border-ivory/15">
        <h2 className="font-serif text-2xl sm:text-[28px] font-medium text-ivory pb-3 border-b border-ivory/12 leading-tight">
          {copy.about.heading}
        </h2>

        <div className="space-y-4 max-w-[62ch]">
          <p className="text-base text-stone leading-[1.72]">
            {copy.about.p1.startsWith('YZ ') ? (
              <>
                <span className="float-left mr-3 mt-0.5 font-serif text-[2.35rem] sm:text-[2.85rem] font-semibold leading-[0.84] tracking-[-0.02em] text-amber-gold">
                  YZ
                </span>
                {copy.about.p1.slice(3)}
              </>
            ) : (
              copy.about.p1
            )}
          </p>
          <p className="clear-both text-base text-stone leading-[1.72]">{copy.about.p2}</p>
        </div>

        <div className="pt-1 space-y-2 text-[15px] text-stone leading-relaxed">
          <p>
            <span>{copy.about.igPrefix}</span>
            <a
              href="https://instagram.com/yuqazette"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ivory underline underline-offset-4 hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-3"
            >
              {copy.about.igLabel}
            </a>
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${copy.about.email}`}
              className="min-h-[44px] inline-flex items-center text-ivory underline underline-offset-4 hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-3"
            >
              {copy.about.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={emailCopied ? copy.about.emailCopied : copy.about.copyEmail}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 text-[13px] text-stone hover:text-ivory transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-3"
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
