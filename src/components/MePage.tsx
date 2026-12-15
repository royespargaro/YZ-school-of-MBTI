import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Link2, RotateCcw, Share2 } from 'lucide-react';
import {
  DichotomyLetter,
  FunctionCode,
  FUNCTIONS,
  getCompatibilityLevel,
  getRankedMatches,
  Lang,
  LETTER_INFO,
  MbtiCode,
  PAIRS,
  TYPE_POPULATION,
  TYPES,
  UI_COPY,
} from '../data/mbtiData';
import {
  deriveStack,
  getCloseCallAxes,
  getLeanLevel,
  PairScore,
} from '../utils/scoring';
import { shareOrDownloadTypeCard } from '../utils/exportCard';
import { MbtiEmblem } from './MbtiEmblem';
import { LetterStrip } from './shared/LetterStrip';
import { FunctionStack } from './shared/FunctionStack';
import { MBTI_ARCANA_NUMERAL, TarotFrame } from './shared/TarotFrame';
import { Button, Chip, SectionHeader, Tile } from './ui';

interface MePageProps {
  lang: Lang;
  code: MbtiCode;
  scores: PairScore[];
  onSelectType: (code: MbtiCode) => void;
  onOpenMatchPair: (typeCode: MbtiCode, partnerCode: MbtiCode) => void;
  onCheckCompatibility: (typeCode: MbtiCode) => void;
  onOpenFunction: (fnCode: FunctionCode) => void;
  onRetake: () => void;
}

export function MePage({
  lang,
  code,
  scores,
  onSelectType,
  onOpenMatchPair,
  onCheckCompatibility,
  onOpenFunction,
  onRetake,
}: MePageProps) {
  const copy = UI_COPY[lang];
  const info = TYPES[code];
  const pop = TYPE_POPULATION[code];
  const domFn = FUNCTIONS[pop.dominant];
  const fnStack = deriveStack(code);
  const closeCallAxes = getCloseCallAxes(code, scores);
  const topMatches = getRankedMatches(code).slice(0, 3);

  const [statusMsg, setStatusMsg] = useState<string>('');
  const [confirmingRetake, setConfirmingRetake] = useState<boolean>(false);
  const retakeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (retakeTimerRef.current !== null) {
        window.clearTimeout(retakeTimerRef.current);
      }
    };
  }, []);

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

  const handleRetakeClick = () => {
    if (!confirmingRetake) {
      setConfirmingRetake(true);
      if (retakeTimerRef.current !== null) {
        window.clearTimeout(retakeTimerRef.current);
      }
      retakeTimerRef.current = window.setTimeout(() => {
        setConfirmingRetake(false);
        retakeTimerRef.current = null;
      }, 4000);
      return;
    }

    if (retakeTimerRef.current !== null) {
      window.clearTimeout(retakeTimerRef.current);
      retakeTimerRef.current = null;
    }
    setConfirmingRetake(false);
    onRetake();
  };

  return (
    <article className="space-y-10 pb-8">
      {/* Hero Result Strip */}
      <header
        data-mbti={code}
        className="relative overflow-hidden rounded-2xl border border-[color-mix(in_srgb,var(--type-accent)_22%,transparent)] bg-gradient-to-br from-vellum-elevated/90 via-vellum/76 to-ink/86 backdrop-blur-md shadow-[0_18px_44px_-24px_color-mix(in_srgb,var(--color-ink)_85%,transparent)] px-5 py-7 sm:p-10 text-center space-y-5 sm:space-y-6"
      >
        <TarotFrame tone="accent" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color-mix(in_srgb,var(--type-accent)_48%,transparent)] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[380px] h-[220px] rounded-full bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--type-accent)_9%,transparent),transparent_72%)]"
        />

        <div className="relative flex flex-col items-center gap-2.5 sm:gap-3">
          <span className="font-serif text-[13px] tracking-[0.26em] text-[color-mix(in_srgb,var(--type-accent)_75%,var(--color-ivory))] leading-none">
            {MBTI_ARCANA_NUMERAL[code]}
          </span>
          <div className="relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1 rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--type-accent)_12%,transparent),transparent_70%)]"
            />
            <MbtiEmblem
              code={code}
              strokeWidth={2.35}
              className="relative w-16 h-16 sm:w-20 sm:h-20 text-[color-mix(in_srgb,var(--type-accent)_76%,var(--color-ivory))]"
            />
          </div>
          <p className="text-[13px] font-medium text-stone">
            {copy.profile.res}
          </p>
        </div>

        <LetterStrip lang={lang} code={code} scores={scores} />

        <div className="relative pt-4 space-y-2.5 border-t border-ivory/12">
          <h1
            tabIndex={-1}
            className="font-serif italic text-[clamp(1.625rem,4.5vw,2.625rem)] font-medium text-ivory leading-tight focus:outline-none"
          >
            {info.title[lang]}
          </h1>
          <p className="max-w-xl mx-auto text-[15px] sm:text-base text-stone leading-relaxed">
            {info.summary[lang]}
          </p>
          <p className="text-[13px] sm:text-sm text-ivory/85 tabular-nums">
            <span>
              {pop.pct} {copy.profile.populationLabel}
            </span>
            <span className="text-stone mx-2" aria-hidden="true">
              ·
            </span>
            <span className="text-stone">
              {copy.profile.dominantLabel}:{' '}
              <span className="text-ivory/90">
                {domFn.name[lang]} ({pop.dominant})
              </span>
            </span>
          </p>
        </div>
      </header>

      {/* 1. Strengths & Growth edge cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <Tile className="space-y-2">
          <h2 className="font-serif text-2xl sm:text-[28px] font-medium text-ivory">
            {copy.profile.strengths}
          </h2>
          <p className="text-[15px] sm:text-base text-stone leading-relaxed">{info.strengths[lang]}</p>
        </Tile>

        <Tile className="space-y-2">
          <h2 className="font-serif text-2xl sm:text-[28px] font-medium text-ivory">
            {copy.profile.growthEdge}
          </h2>
          <p className="text-[15px] sm:text-base text-stone leading-relaxed">{info.growthEdge[lang]}</p>
        </Tile>
      </section>

      {/* 2. Your four letters (compact list with lean label + 1-line description) */}
      <section className="space-y-4">
        <SectionHeader title={copy.profile.letters} />

        <ul className="divide-y divide-ivory/12 border-b border-ivory/12">
          {code.split('').map((rawLetter, idx) => {
            const letter = rawLetter as DichotomyLetter;
            const pairScore = scores[idx];
            const leanLabel = copy.profile.lean[getLeanLevel(pairScore.d)];
            const letterInfo = LETTER_INFO[letter];

            return (
              <li
                key={PAIRS[idx]}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4"
              >
                <div className="flex items-baseline gap-3 min-w-0">
                  <span className="font-serif text-3xl font-medium text-ivory leading-none w-7 shrink-0">
                    {letter}
                  </span>
                  <div className="min-w-0">
                    <span className="font-semibold text-[15px] text-ivory">
                      {letterInfo.name[lang]}
                    </span>
                    <span className="text-stone mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[15px] text-stone">{letterInfo.desc[lang]}</span>
                  </div>
                </div>
                <span className="text-[13px] font-medium text-stone sm:shrink-0 pl-10 sm:pl-0">
                  {leanLabel}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 3. Your function stack (tappable tiles opening FunctionSheet) */}
      <section className="space-y-4">
        <SectionHeader
          title={copy.profile.funcs}
          subtitle={copy.profile.stackHint}
        />

        <FunctionStack
          lang={lang}
          stack={fnStack}
          onSelectFunction={onOpenFunction}
        />

        <p className="text-[15px] text-stone leading-relaxed">{copy.profile.fnote}</p>
      </section>

      {/* 4. Close call neighbours (only if any axis is Close call) */}
      {closeCallAxes.length > 0 && (
        <section className="rounded-xl border border-ivory/15 bg-gradient-to-b from-vellum-elevated/72 to-vellum/55 backdrop-blur-sm p-6 space-y-4">
          <p className="text-[15px] sm:text-base text-ivory/90">{copy.profile.near}</p>
          <div className="flex flex-wrap gap-2">
            {closeCallAxes.map(({ pair, flippedLetter, neighbourCode }) => (
              <button
                key={neighbourCode}
                type="button"
                onClick={() => onSelectType(neighbourCode)}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-ivory/15 bg-vellum/80 hover:border-ivory/35 hover:bg-ink/80 transition-colors duration-150 cursor-pointer text-sm focus-visible:outline-2 focus-visible:outline-amber-gold"
              >
                <span className="font-serif text-base font-semibold text-ivory">
                  {neighbourCode}
                </span>
                <span className="text-stone">·</span>
                <span className="font-serif italic text-ivory/90">
                  {TYPES[neighbourCode].title[lang]}
                </span>
                <span className="text-[13px] text-stone">
                  ({pair[0]}/{pair[1]} → {flippedLetter})
                </span>
                <ArrowUpRight className="w-4 h-4 text-stone" aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 5. Your best matches: top 3 linking directly to pair view */}
      <section className="space-y-4">
        <SectionHeader
          title={copy.profile.bestMatches}
          subtitle={copy.profile.bestMatchesHint}
          action={
            <a
              href="#matrix"
              onClick={(e) => {
                e.preventDefault();
                onCheckCompatibility(code);
              }}
              className="min-h-[44px] inline-flex items-center gap-1 text-[13px] font-medium text-ivory hover:underline underline-offset-4 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-amber-gold"
            >
              <span>{copy.profile.checkCompatibility}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {topMatches.map(({ code: matchCode, pct }) => {
            const matchInfo = TYPES[matchCode];
            const tier = getCompatibilityLevel(pct);
            return (
              <a
                key={matchCode}
                data-mbti={matchCode}
                href={`#type-${code.toLowerCase()}-compat-${matchCode.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenMatchPair(code, matchCode);
                }}
                className="tarot-card relative overflow-hidden min-h-[44px] rounded-xl border border-[color-mix(in_srgb,var(--type-accent)_22%,transparent)] bg-gradient-to-b from-vellum-elevated/78 to-vellum/58 backdrop-blur-sm p-6 flex flex-col justify-between gap-4 hover:border-[color-mix(in_srgb,var(--type-accent)_50%,transparent)] focus-visible:outline-2 focus-visible:outline-amber-gold"
              >
                <TarotFrame tone="accent" insetClassName="inset-[6px] rounded-[8px]" />
                <div className="relative flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <MbtiEmblem
                      code={matchCode}
                      strokeWidth={2.5}
                      className="w-8 h-8 text-[color-mix(in_srgb,var(--type-accent)_76%,var(--color-ivory))] shrink-0"
                    />
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-serif text-xs tracking-[0.16em] text-[color-mix(in_srgb,var(--type-accent)_75%,var(--color-ivory))]">
                        {MBTI_ARCANA_NUMERAL[matchCode]}
                      </span>
                      <span className="font-serif text-2xl font-medium text-ivory leading-none">
                        {matchCode}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-stone shrink-0" aria-hidden="true" />
                </div>

                <div className="relative space-y-2">
                  <p className="font-serif italic text-lg text-ivory/95 leading-snug">
                    {matchInfo.title[lang]}
                  </p>
                  <Chip>{tier.label[lang]}</Chip>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* 6. Link to read full type profile */}
      <div className="pt-1">
        <Button
          as="a"
          href={`#type-${code.toLowerCase()}`}
          variant="secondary"
          className="w-full sm:w-auto"
          onClick={(e) => {
            e.preventDefault();
            onSelectType(code);
          }}
        >
          <span>{copy.profile.readFullProfile}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      </div>

      {/* 7. Two-step quiet Retake text button & assessment disclaimer */}
      <section className="pt-6 border-t border-ivory/12 flex flex-col items-center text-center gap-3">
        <button
          type="button"
          onClick={handleRetakeClick}
          className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 rounded-lg text-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold ${
            confirmingRetake
              ? 'text-ink border border-amber-gold bg-amber-gold font-semibold'
              : 'text-stone hover:text-ivory underline underline-offset-4'
          }`}
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{confirmingRetake ? copy.profile.retakeConfirm : copy.profile.retake}</span>
        </button>

        <p className="text-[13px] sm:text-sm text-stone max-w-lg leading-relaxed">
          {copy.profile.disclaimer}
        </p>
      </section>

      {/* 8. Sticky action bar: Share card + Copy link */}
      <div className="no-print sticky bottom-[calc(12px+env(safe-area-inset-bottom))] md:bottom-4 z-30">
        <div className="rounded-xl border border-ivory/18 bg-vellum-elevated/82 backdrop-blur-xl p-2.5 shadow-[0_-8px_32px_color-mix(in_srgb,var(--color-ink)_75%,transparent)] space-y-1.5">
          <div className="flex items-center gap-2">
            <Button variant="primary" className="flex-1" onClick={handleShareCard}>
              <Share2 className="w-4 h-4" aria-hidden="true" />
              <span>{copy.profile.shareCard}</span>
            </Button>

            <Button variant="secondary" className="flex-1" onClick={handleCopyLink}>
              <Link2 className="w-4 h-4" aria-hidden="true" />
              <span>{copy.profile.copyLink}</span>
            </Button>
          </div>

          {statusMsg && (
            <p
              aria-live="polite"
              className="text-[13px] text-ivory/90 text-center flex items-center justify-center gap-1.5 pt-0.5"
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
