import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  HeartHandshake,
  Link2,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  DichotomyLetter,
  FUNCTIONS,
  Lang,
  LETTER_INFO,
  MbtiCode,
  PAIRS,
  TYPES,
  UI_COPY,
} from '../data/mbtiData';
import { deriveStack, getNearTypes, PairScore } from '../utils/scoring';
import { downloadTypeCardPng } from '../utils/exportCard';

interface TypeProfileViewProps {
  lang: Lang;
  code: MbtiCode;
  scores?: PairScore[];
  userResultCode?: MbtiCode | null;
  onSelectType: (code: MbtiCode) => void;
  onBrowseAll: () => void;
  onCompareType: (code: MbtiCode) => void;
  onComparePair?: (typeA: MbtiCode, typeB: MbtiCode) => void;
  onRetake: () => void;
  onReturnToResult?: () => void;
}

export function TypeProfileView({
  lang,
  code,
  scores,
  userResultCode,
  onSelectType,
  onBrowseAll,
  onCompareType,
  onComparePair,
  onRetake,
  onReturnToResult,
}: TypeProfileViewProps) {
  const copy = UI_COPY[lang];
  const info = TYPES[code];
  const fnStack = deriveStack(code);
  const nearTypes = scores ? getNearTypes(code, scores) : [];

  const [statusMsg, setStatusMsg] = useState<string>('');

  const handleCopyResult = async () => {
    if (!scores) return;
    const summary = `YZ school of MBTI: ${code} (${scores
      .map((s) => `${s.pair[0]} ${s.firstPct}% / ${s.pair[1]} ${s.secondPct}%`)
      .join(', ')})`;
    try {
      await navigator.clipboard.writeText(summary);
      setStatusMsg(copy.profile.copied);
    } catch {
      setStatusMsg(summary);
    }
  };

  const handleCopyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#type=${code}`;
    try {
      await navigator.clipboard.writeText(url);
      setStatusMsg(copy.profile.linkCopied);
    } catch {
      setStatusMsg(url);
    }
  };

  const handleDownloadCard = () => {
    downloadTypeCardPng(code, lang, scores);
    setStatusMsg(copy.profile.cardDownloaded);
  };

  return (
    <article className="space-y-12">
      <header className="text-center py-8 sm:py-12 border-b border-[#F3EFE6]/12">
        <p className="text-xs tracking-[0.24em] uppercase text-[#A8A298]">
          {scores ? copy.profile.res : copy.profile.view} · {info.temperament}
        </p>

        <div className="font-serif text-6xl sm:text-8xl md:text-[6.5rem] font-medium tracking-[0.08em] text-[#F3EFE6] leading-none my-4">
          {code}
        </div>

        <h1 className="font-serif italic text-2xl sm:text-4xl font-medium text-[#D99B43]">
          {info.title[lang]}
        </h1>

        <p className="mt-4 max-w-xl mx-auto text-base text-[#A8A298] leading-relaxed">
          {info.summary[lang]}
        </p>

        <p className="mt-5 text-xs tracking-[0.22em] uppercase text-[#A8A298] tabular-nums">
          {fnStack.join(' → ')}
        </p>
      </header>

      {nearTypes.length > 0 && (
        <section className="pb-6 border-b border-[#F3EFE6]/12 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#A8A298]">{copy.profile.near}</p>
          <div className="flex flex-wrap gap-2">
            {nearTypes.map((alt) => (
              <div key={alt} className="inline-flex items-stretch border border-[#F3EFE6]/15 rounded-md bg-[#191714]">
                <button
                  type="button"
                  onClick={() => onSelectType(alt)}
                  className="min-h-[42px] px-3.5 py-1.5 text-sm font-serif font-semibold tracking-wider text-[#F3EFE6] hover:text-[#D99B43] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  {alt} · {TYPES[alt].title[lang]}
                </button>
                {onComparePair && (
                  <button
                    type="button"
                    onClick={() => onComparePair(code, alt)}
                    title={`${code} × ${alt}`}
                    className="min-w-[40px] min-h-[42px] px-2.5 py-1.5 border-l border-[#F3EFE6]/12 text-xs text-[#A8A298] hover:text-[#D99B43] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#F3EFE6]/12">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#F3EFE6]">
            {copy.profile.letters}
          </h2>
          {scores && (
            <span className="text-xs text-[#A8A298]">{copy.profile.equilibrium}</span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {code.split('').map((rawLetter, idx) => {
            const letter = rawLetter as DichotomyLetter;
            const pair = PAIRS[idx];
            const pairScore = scores?.[idx];
            const firstLetter = pair[0] as DichotomyLetter;
            const secondLetter = pair[1] as DichotomyLetter;
            const firstPct = pairScore?.firstPct ?? 50;
            const secondPct = pairScore?.secondPct ?? 50;

            const isFirst = letter === firstLetter;
            const deltaPct = isFirst
              ? Math.max(2, firstPct - 50)
              : Math.max(2, secondPct - 50);

            return (
              <div
                key={pair}
                className="py-6 border-b border-[#F3EFE6]/12 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-4xl font-medium text-[#D99B43]">
                      {letter}
                    </span>
                    <span className="text-xs tracking-[0.16em] uppercase text-[#A8A298] tabular-nums">
                      {pair[0]} / {pair[1]}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#F3EFE6] mt-1">
                    {LETTER_INFO[letter].name[lang]}
                  </h3>
                  <p className="text-sm text-[#A8A298] mt-1">
                    {LETTER_INFO[letter].desc[lang]}
                  </p>
                </div>

                {pairScore && (
                  <div className="pt-1 space-y-2">
                    {/* Centered 50% equilibrium bipolar bar */}
                    <div className="relative h-2 bg-[#191714] border border-[#F3EFE6]/12">
                      <span
                        aria-hidden="true"
                        className="absolute -top-1 -bottom-1 left-1/2 w-px bg-[#F3EFE6]/45 z-10"
                      />
                      <div
                        className="absolute top-0 bottom-0 bg-[#D99B43]"
                        style={
                          isFirst
                            ? { right: '50%', width: `${deltaPct}%` }
                            : { left: '50%', width: `${deltaPct}%` }
                        }
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-[#A8A298] tabular-nums">
                      <span className={isFirst ? 'text-[#F3EFE6] font-semibold' : ''}>
                        {firstPct}% {firstLetter} · {LETTER_INFO[firstLetter].name[lang]}
                      </span>
                      <span className={!isFirst ? 'text-[#F3EFE6] font-semibold' : ''}>
                        {secondPct}% {secondLetter} · {LETTER_INFO[secondLetter].name[lang]}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#F3EFE6] pb-3 border-b border-[#F3EFE6]/12">
          {copy.profile.funcs}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {fnStack.map((fnCode, idx) => {
            const fn = FUNCTIONS[fnCode];
            const axisLabel =
              idx === 0 || idx === 3
                ? copy.profile.dominantVsInferior
                : copy.profile.auxiliaryVsTertiary;

            return (
              <div key={fnCode} className="py-6 border-b border-[#F3EFE6]/12 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-xs tracking-[0.16em] uppercase text-[#A8A298] tabular-nums">
                  <span>
                    {idx + 1}. {copy.profile.roles[idx]}
                  </span>
                  <span>{axisLabel}</span>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-4xl font-medium text-[#D99B43]">
                    {fnCode}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-[#F3EFE6]">
                    {fn.name[lang]}
                  </h3>
                </div>

                <p className="text-sm text-[#F3EFE6]/90">{fn.short[lang]}</p>
                <p className="text-xs text-[#A8A298] leading-relaxed">{fn.studyNote[lang]}</p>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-[#A8A298]">{copy.profile.fnote}</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="py-6 border-y border-[#F3EFE6]/12 space-y-2">
          <h3 className="font-serif text-2xl font-medium text-[#F3EFE6]">
            {copy.profile.strengths}
          </h3>
          <p className="text-sm text-[#A8A298] leading-relaxed">{info.strengths[lang]}</p>
        </div>

        <div className="py-6 border-y border-[#F3EFE6]/12 space-y-2">
          <h3 className="font-serif text-2xl font-medium text-[#F3EFE6]">
            {copy.profile.growthEdge}
          </h3>
          <p className="text-sm text-[#A8A298] leading-relaxed">{info.growthEdge[lang]}</p>
        </div>
      </section>

      <section>
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#F3EFE6] pb-3 border-b border-[#F3EFE6]/12">
          {copy.profile.famous}
        </h2>
        <ul className="divide-y divide-[#F3EFE6]/12">
          {info.famous.map((person) => (
            <li key={person} className="py-3.5 font-serif text-xl text-[#F3EFE6]">
              {person}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-[#A8A298]">{copy.profile.pnote}</p>
      </section>

      <footer className="no-print pt-2 space-y-4">
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
          {scores && (
            <button
              type="button"
              onClick={handleCopyResult}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#D99B43] text-[#12110F] font-semibold text-sm rounded-md hover:bg-[#E4A852] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Copy className="w-4 h-4" aria-hidden="true" />
              <span>{copy.profile.copy}</span>
            </button>
          )}

          {!scores && userResultCode && onReturnToResult && (
            <button
              type="button"
              onClick={onReturnToResult}
              className="min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 bg-[#D99B43] text-[#12110F] font-semibold text-sm rounded-md hover:bg-[#E4A852] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              {copy.profile.backResult} ({userResultCode})
            </button>
          )}

          <button
            type="button"
            onClick={handleDownloadCard}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#D99B43]/60 text-[#D99B43] text-sm font-medium rounded-md hover:bg-[#D99B43]/10 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{copy.profile.downloadCard}</span>
          </button>

          <button
            type="button"
            onClick={() => onCompareType(code)}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#F3EFE6]/15 text-[#F3EFE6] text-sm font-medium rounded-md hover:border-[#D99B43] hover:bg-[#D99B43]/10 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <HeartHandshake className="w-4 h-4" aria-hidden="true" />
            <span>{copy.profile.checkCompatibility}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#F3EFE6]/15 text-[#F3EFE6] text-sm font-medium rounded-md hover:border-[#D99B43] hover:bg-[#D99B43]/10 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Link2 className="w-4 h-4" aria-hidden="true" />
            <span>{copy.profile.copyLink}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#F3EFE6]/15 text-[#F3EFE6] text-sm font-medium rounded-md hover:border-[#D99B43] hover:bg-[#D99B43]/10 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>{copy.profile.print}</span>
          </button>

          <button
            type="button"
            onClick={onBrowseAll}
            className="min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 border border-[#F3EFE6]/15 text-[#A8A298] text-sm font-medium rounded-md hover:text-[#F3EFE6] hover:border-[#D99B43] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            {copy.home.browse}
          </button>

          <button
            type="button"
            onClick={onRetake}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-[#F3EFE6]/15 text-[#A8A298] text-sm font-medium rounded-md hover:text-[#F3EFE6] hover:border-[#D99B43] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.profile.retake}</span>
          </button>
        </div>

        <p aria-live="polite" className="text-xs text-[#D99B43] min-h-[1.25rem]">
          {statusMsg && (
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{statusMsg}</span>
            </span>
          )}
        </p>
      </footer>
    </article>
  );
}
