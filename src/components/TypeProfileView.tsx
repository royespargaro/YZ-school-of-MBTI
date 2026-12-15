import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Download,
  HeartHandshake,
  Link2,
  Printer,
  RotateCcw,
  Share2,
} from 'lucide-react';
import {
  DichotomyLetter,
  FUNCTIONS,
  Lang,
  LETTER_INFO,
  MbtiCode,
  PAIRS,
  Temperament,
  TEMPERAMENT_SLUGS,
  TEMPERAMENTS,
  TYPES,
  UI_COPY,
} from '../data/mbtiData';
import {
  deriveStack,
  getCloseCallAxes,
  getLeanLevel,
  PairScore,
} from '../utils/scoring';
import {
  downloadTypeCardPng,
  shareOrDownloadTypeCard,
} from '../utils/exportCard';
import { MbtiEmblem } from './MbtiEmblem';

interface TypeProfileViewProps {
  lang: Lang;
  code: MbtiCode;
  scores?: PairScore[];
  userResultCode?: MbtiCode | null;
  onSelectType: (code: MbtiCode) => void;
  onBrowseAll: () => void;
  onSelectTemperamentGroup?: (group: Temperament) => void;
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
  onSelectTemperamentGroup,
  onCompareType,
  onComparePair,
  onRetake,
  onReturnToResult,
}: TypeProfileViewProps) {
  const copy = UI_COPY[lang];
  const info = TYPES[code];
  const temperament = TEMPERAMENTS[info.temperament];
  const temperamentSlug = TEMPERAMENT_SLUGS[info.temperament];
  const fnStack = deriveStack(code);
  const closeCallAxes = scores ? getCloseCallAxes(code, scores) : [];

  const [statusMsg, setStatusMsg] = useState<string>('');

  const handleCopyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#type-${code.toLowerCase()}`;
    try {
      await navigator.clipboard.writeText(url);
      setStatusMsg(copy.profile.linkCopied);
    } catch {
      setStatusMsg(url);
    }
  };

  const handleShareCard = async () => {
    const outcome = await shareOrDownloadTypeCard(code, lang, scores);
    setStatusMsg(outcome === 'shared' ? copy.profile.cardShared : copy.profile.cardDownloaded);
  };

  const handleDownloadCard = () => {
    downloadTypeCardPng(code, lang, scores);
    setStatusMsg(copy.profile.cardDownloaded);
  };

  /* -------------------------------------------------------------------------- */
  /* Redesigned Result Screen (when test scores are present)                    */
  /* -------------------------------------------------------------------------- */
  if (scores) {
    return (
      <article className="space-y-10 pb-8">
        {/* Hero Result Strip */}
        <header className="relative overflow-hidden rounded-xl border border-ivory/12 bg-gradient-to-b from-vellum-elevated/90 via-vellum/85 to-ink/90 px-3 sm:px-7 py-8 sm:py-11 text-center space-y-7">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-gold/60 to-transparent" />

          <div className="flex flex-col items-center gap-3">
            <MbtiEmblem
              code={code}
              className="w-12 h-12 sm:w-14 sm:h-14 text-amber-gold"
            />
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-stone">
              {copy.profile.res}
            </p>
          </div>

          {/* 4-column strip: huge serif letter, 6px center-anchored balance bar, bold name, lean label */}
          <div className="grid grid-cols-4 gap-2 sm:gap-6 items-start">
            {code.split('').map((rawLetter, idx) => {
              const letter = rawLetter as DichotomyLetter;
              const pair = PAIRS[idx];
              const pairScore = scores[idx];
              const isFirst = pairScore.letter === pair[0];
              const fillWidth = Math.max(4, (Math.abs(pairScore.d) / 2) * 50);
              const leanLabel = copy.profile.lean[getLeanLevel(pairScore.d)];

              return (
                <div
                  key={pair}
                  className="flex flex-col items-center gap-2.5 min-w-0"
                >
                  <div className="font-serif font-medium leading-none text-[clamp(64px,19vw,112px)] text-ivory select-none">
                    {letter}
                  </div>

                  {/* Thin center-anchored balance bar: 6px track, 1px center tick, amber fill left or right */}
                  <div
                    className="relative h-[6px] w-full max-w-[132px] bg-ink/85 border border-ivory/15 rounded-full"
                    role="img"
                    aria-label={`${LETTER_INFO[letter].name[lang]}: ${leanLabel}`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -top-0.5 -bottom-0.5 left-1/2 -translate-x-1/2 w-px bg-ivory/50 z-10"
                    />
                    <div
                      className={`absolute top-0 bottom-0 bg-gradient-to-r ${
                        isFirst
                          ? 'from-amber-gold/75 to-amber-gold rounded-l-full'
                          : 'from-amber-gold to-amber-gold/75 rounded-r-full'
                      }`}
                      style={
                        isFirst
                          ? { right: '50%', width: `${fillWidth}%` }
                          : { left: '50%', width: `${fillWidth}%` }
                      }
                    />
                  </div>

                  <div className="space-y-0.5 px-0.5">
                    <p className="font-bold text-xs sm:text-sm text-ivory leading-snug break-words">
                      {LETTER_INFO[letter].name[lang]}
                    </p>
                    <p className="text-xs text-stone leading-snug">{leanLabel}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 space-y-2 border-t border-ivory/10">
            <h1 className="font-serif italic text-[clamp(1.75rem,4.5vw,2.75rem)] font-medium text-amber-gold leading-tight">
              {info.title[lang]}
            </h1>
            <p className="max-w-xl mx-auto text-base sm:text-lg text-ivory/90 leading-relaxed">
              {info.summary[lang]}
            </p>
          </div>
        </header>

        {/* Cognitive function stack: 4 equal tiles */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ivory pb-3 border-b border-ivory/12">
            {copy.profile.funcs}
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {fnStack.map((fnCode, idx) => (
              <div
                key={fnCode}
                className="rounded-lg border border-ivory/14 bg-gradient-to-b from-vellum-elevated/85 to-vellum/90 p-4 sm:p-5 text-center space-y-1.5"
              >
                <p className="font-serif text-3xl sm:text-4xl font-medium text-amber-gold leading-none">
                  {fnCode}
                </p>
                <p className="text-xs sm:text-sm font-medium text-ivory/85">
                  {copy.profile.roles[idx]}
                </p>
              </div>
            ))}
          </div>

          <p className="text-sm text-stone leading-relaxed">{copy.profile.fnote}</p>
        </section>

        {/* Close call neighbouring types */}
        {closeCallAxes.length > 0 && (
          <section className="rounded-xl border border-amber-gold/30 bg-gradient-to-r from-amber-gold/10 via-vellum-elevated/70 to-vellum/90 p-5 space-y-3.5">
            <p className="text-sm sm:text-base text-ivory/90">{copy.profile.near}</p>
            <div className="flex flex-wrap gap-2.5">
              {closeCallAxes.map(({ pair, flippedLetter, neighbourCode }) => (
                <button
                  key={neighbourCode}
                  type="button"
                  onClick={() => onSelectType(neighbourCode)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-md border border-ivory/18 bg-ink/70 hover:border-amber-gold hover:bg-amber-gold/10 transition-colors duration-150 cursor-pointer text-sm focus-visible:outline-2 focus-visible:outline-amber-gold"
                >
                  <span className="font-serif text-base font-semibold tracking-wider text-ivory">
                    {neighbourCode}
                  </span>
                  <span className="text-stone">·</span>
                  <span className="font-serif italic text-amber-gold">
                    {TYPES[neighbourCode].title[lang]}
                  </span>
                  <span className="text-xs text-stone">
                    ({pair[0]}/{pair[1]} → {flippedLetter})
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-stone" aria-hidden="true" />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Quiet Retake text button & assessment disclaimer */}
        <section className="pt-4 border-t border-ivory/10 flex flex-col items-center text-center gap-3">
          <button
            type="button"
            onClick={onRetake}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 text-sm font-medium text-stone hover:text-ivory underline underline-offset-4 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{copy.profile.retake}</span>
          </button>

          <p className="text-xs sm:text-sm text-stone max-w-lg leading-relaxed">
            {copy.profile.disclaimer}
          </p>
        </section>

        {/* Single sticky action bar: primary "Share card", secondary "Copy link" */}
        <div className="no-print sticky bottom-[calc(88px+env(safe-area-inset-bottom))] md:bottom-4 z-30">
          <div className="rounded-xl border border-ivory/15 bg-gradient-to-r from-vellum-elevated/95 via-vellum/95 to-vellum-elevated/95 backdrop-blur-md p-2.5 shadow-2xl space-y-1.5">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleShareCard}
                className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-gradient-to-r from-amber-gold to-amber-gold/85 text-ink font-semibold text-sm hover:opacity-95 transition-opacity duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-amber-gold"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span>{copy.profile.shareCard}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-ivory/20 bg-ink/70 text-ivory font-medium text-sm hover:border-amber-gold hover:bg-amber-gold/10 transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-amber-gold"
              >
                <Link2 className="w-4 h-4" aria-hidden="true" />
                <span>{copy.profile.copyLink}</span>
              </button>
            </div>

            {statusMsg && (
              <p
                aria-live="polite"
                className="text-xs text-amber-gold text-center flex items-center justify-center gap-1.5 pt-0.5"
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{statusMsg}</span>
              </p>
            )}
          </div>
        </div>
      </article>
    );
  }

  /* -------------------------------------------------------------------------- */
  /* 16-Types Browse Profile Screen (when viewing a type without test scores)   */
  /* -------------------------------------------------------------------------- */
  return (
    <article className="space-y-12">
      <header className="relative overflow-hidden rounded-xl border border-ivory/12 bg-gradient-to-b from-vellum-elevated/85 via-vellum/75 to-ink/85 text-center py-9 sm:py-12 px-4">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-gold/55 to-transparent" />

        <div className="flex justify-center">
          <a
            href={`#types-${temperamentSlug}`}
            onClick={(e) => {
              e.preventDefault();
              if (onSelectTemperamentGroup) {
                onSelectTemperamentGroup(info.temperament);
              } else {
                onBrowseAll();
              }
            }}
            className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-ivory/15 bg-ink/55 text-xs tracking-[0.18em] uppercase text-stone hover:text-amber-gold hover:border-amber-gold/60 transition-colors focus-visible:outline-2 focus-visible:outline-amber-gold"
          >
            <span className="text-ivory/90">{temperament.name[lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-gold">{temperament.letters[lang]}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-4 flex justify-center">
          <MbtiEmblem
            code={code}
            className="w-16 h-16 sm:w-20 sm:h-20 text-amber-gold"
          />
        </div>

        <div className="font-serif text-[clamp(3.75rem,11vw,6.5rem)] font-medium tracking-[0.08em] text-ivory leading-none my-3">
          {code}
        </div>

        <h1 className="font-serif italic text-[clamp(1.65rem,4vw,2.5rem)] font-medium text-amber-gold">
          {info.title[lang]}
        </h1>

        <p className="mt-4 max-w-xl mx-auto text-base sm:text-lg text-stone leading-relaxed">
          {info.summary[lang]}
        </p>

        <p className="mt-5 text-xs tracking-[0.22em] uppercase text-stone tabular-nums">
          {fnStack.join(' → ')}
        </p>
      </header>

      <section className="space-y-5">
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ivory pb-3 border-b border-ivory/12">
          {copy.profile.letters}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {code.split('').map((rawLetter, idx) => {
            const letter = rawLetter as DichotomyLetter;
            const pair = PAIRS[idx];
            return (
              <div
                key={pair}
                className="p-5 rounded-lg border border-ivory/12 bg-gradient-to-b from-vellum-elevated/70 to-vellum/90 space-y-2"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-serif text-4xl font-medium text-amber-gold">
                    {letter}
                  </span>
                  <span className="text-xs tracking-[0.16em] uppercase text-stone tabular-nums">
                    {pair[0]} / {pair[1]}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-medium text-ivory">
                  {LETTER_INFO[letter].name[lang]}
                </h3>
                <p className="text-[15px] text-stone leading-relaxed">
                  {LETTER_INFO[letter].desc[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ivory pb-3 border-b border-ivory/12">
          {copy.profile.funcs}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fnStack.map((fnCode, idx) => {
            const fn = FUNCTIONS[fnCode];
            const axisLabel =
              idx === 0 || idx === 3
                ? copy.profile.dominantVsInferior
                : copy.profile.auxiliaryVsTertiary;

            return (
              <div
                key={fnCode}
                className="p-5 rounded-lg border border-ivory/12 bg-gradient-to-b from-vellum-elevated/70 to-vellum/90 space-y-2.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-xs tracking-[0.16em] uppercase text-stone tabular-nums">
                  <span>
                    {idx + 1}. {copy.profile.roles[idx]}
                  </span>
                  <span>{axisLabel}</span>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-4xl font-medium text-amber-gold">
                    {fnCode}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-ivory">
                    {fn.name[lang]}
                  </h3>
                </div>

                <p className="text-[15px] text-ivory/90">{fn.short[lang]}</p>
                <p className="text-sm text-stone leading-relaxed">{fn.studyNote[lang]}</p>
              </div>
            );
          })}
        </div>

        <p className="text-sm text-stone">{copy.profile.fnote}</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-lg border border-ivory/12 bg-gradient-to-b from-vellum-elevated/65 to-vellum/85 space-y-2">
          <h3 className="font-serif text-2xl font-medium text-ivory">
            {copy.profile.strengths}
          </h3>
          <p className="text-[15px] text-stone leading-relaxed">{info.strengths[lang]}</p>
        </div>

        <div className="p-5 rounded-lg border border-ivory/12 bg-gradient-to-b from-vellum-elevated/65 to-vellum/85 space-y-2">
          <h3 className="font-serif text-2xl font-medium text-ivory">
            {copy.profile.growthEdge}
          </h3>
          <p className="text-[15px] text-stone leading-relaxed">{info.growthEdge[lang]}</p>
        </div>
      </section>

      <section>
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ivory pb-3 border-b border-ivory/12">
          {copy.profile.famous}
        </h2>
        <ul className="divide-y divide-ivory/12">
          {info.famous.map((person) => (
            <li key={person} className="py-3.5 font-serif text-xl sm:text-2xl text-ivory">
              {person}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs sm:text-sm text-stone">{copy.profile.pnote}</p>
      </section>

      <footer className="no-print pt-2 space-y-4">
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
          {userResultCode && onReturnToResult && (
            <button
              type="button"
              onClick={onReturnToResult}
              className="min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 bg-gradient-to-r from-amber-gold to-amber-gold/85 text-ink font-semibold text-sm rounded-md hover:opacity-95 transition-opacity duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              {copy.profile.backResult} ({userResultCode})
            </button>
          )}

          <button
            type="button"
            onClick={handleDownloadCard}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-amber-gold/60 text-amber-gold text-sm font-medium rounded-md hover:bg-amber-gold/10 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{copy.profile.downloadCard}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              userResultCode && onComparePair
                ? onComparePair(userResultCode, code)
                : onCompareType(code)
            }
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-ivory/15 text-ivory text-sm font-medium rounded-md hover:border-amber-gold hover:bg-amber-gold/10 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <HeartHandshake className="w-4 h-4" aria-hidden="true" />
            <span>{copy.profile.checkCompatibility}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-ivory/15 text-ivory text-sm font-medium rounded-md hover:border-amber-gold hover:bg-amber-gold/10 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Link2 className="w-4 h-4" aria-hidden="true" />
            <span>{copy.profile.copyLink}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-ivory/15 text-ivory text-sm font-medium rounded-md hover:border-amber-gold hover:bg-amber-gold/10 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>{copy.profile.print}</span>
          </button>

          <button
            type="button"
            onClick={onBrowseAll}
            className="min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 border border-ivory/15 text-stone text-sm font-medium rounded-md hover:text-ivory hover:border-amber-gold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            {copy.home.browse}
          </button>
        </div>

        <p aria-live="polite" className="text-xs text-amber-gold min-h-[1.25rem]">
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
