import { useMemo, useState } from 'react';
import {
  Grid3X3,
  Info,
  Sparkles,
} from 'lucide-react';
import {
  COMPAT_MATRIX,
  COMPAT_ORDER,
  COMPATIBILITY_DIMENSIONS,
  COMPATIBILITY_INSIGHT_CARDS,
  COMPATIBILITY_LEVELS,
  DESIGN_PRINCIPLES,
  DichotomyLetter,
  FunctionCode,
  FUNCTIONS,
  getCompatibility,
  getCompatibilityLevel,
  getRankedMatches,
  getSpecialPairing,
  Lang,
  LETTER_INFO,
  MbtiCode,
  PAIRS,
  SCORING_MODEL,
  SPECIAL_PAIRINGS,
  TYPES,
  UI_COPY,
} from '../data/mbtiData';
import { deriveStack } from '../utils/scoring';
import { MbtiEmblem } from './MbtiEmblem';
import { EditorialIcon, MirrorText } from './shared/EditorialIcon';
import { BottomSheet, Chip, SectionHeader } from './ui';

interface CompatibilityViewProps {
  lang: Lang;
  typeA: MbtiCode;
  typeB: MbtiCode;
  userResultCode?: MbtiCode | null;
  onChangeTypeA: (code: MbtiCode) => void;
  onChangeTypeB: (code: MbtiCode) => void;
  onSelectType: (code: MbtiCode) => void;
  onOpenFunction?: (fnCode: FunctionCode) => void;
}

type ViewMode = 'studio' | 'matrix';
type RangeFilter = 'all' | 'top' | 'mid' | 'dev';
type SortOrder = 'high' | 'low' | 'alpha';

const ALL_CODES_ALPHA = [...COMPAT_ORDER].sort() as MbtiCode[];

function isMirrorFunction(fnA: FunctionCode, fnB: FunctionCode): boolean {
  return fnA[0] === fnB[0] && fnA[1] !== fnB[1];
}

function mirrorOf(fn: FunctionCode): FunctionCode {
  return `${fn[0]}${fn[1] === 'e' ? 'i' : 'e'}` as FunctionCode;
}

function getMatrixCellStyle(pct: number, isSelected: boolean, isCrosshair: boolean) {
  if (isSelected) {
    return {
      backgroundColor: 'var(--color-amber-gold)',
      color: 'var(--color-ink)',
    };
  }
  if (pct >= 90) {
    return {
      backgroundColor: `color-mix(in srgb, var(--color-amber-gold) ${
        isCrosshair ? 26 : 16
      }%, var(--color-vellum))`,
      color: 'var(--color-amber-gold)',
    };
  }
  const normalized = Math.max(0, Math.min(1, (pct - 58) / 40));
  const shadeMix = Math.round(normalized * 34);
  const crosshairBump = isCrosshair ? 10 : 0;
  return {
    backgroundColor: `color-mix(in srgb, var(--color-ivory) ${
      shadeMix + crosshairBump
    }%, var(--color-vellum))`,
    color: pct >= 88 ? 'var(--color-ivory)' : 'var(--color-stone)',
  };
}

export function CompatibilityView({
  lang,
  typeA,
  typeB,
  userResultCode,
  onChangeTypeA,
  onChangeTypeB,
  onSelectType,
  onOpenFunction,
}: CompatibilityViewProps) {
  const copy = UI_COPY[lang];
  const compatCopy = copy.compatibility;

  const [mode, setMode] = useState<ViewMode>('studio');
  const [rangeFilter, setRangeFilter] = useState<RangeFilter>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('high');
  const [hoveredCell, setHoveredCell] = useState<{ a: MbtiCode; b: MbtiCode; pct: number } | null>(
    null
  );
  const [activeAxisIdx, setActiveAxisIdx] = useState<number | null>(null);
  const [methodologyOpen, setMethodologyOpen] = useState(false);

  const infoA = TYPES[typeA];
  const infoB = TYPES[typeB];
  const scorePct = getCompatibility(typeA, typeB);
  const levelInfo = getCompatibilityLevel(scorePct);
  const specialPairing = getSpecialPairing(typeA, typeB);

  const stackA = useMemo(() => deriveStack(typeA), [typeA]);
  const stackB = useMemo(() => deriveStack(typeB), [typeB]);

  const sharedLetters = useMemo(() => {
    const matched: DichotomyLetter[] = [];
    for (let i = 0; i < 4; i += 1) {
      if (typeA[i] === typeB[i]) {
        matched.push(typeA[i] as DichotomyLetter);
      }
    }
    return matched;
  }, [typeA, typeB]);

  const stackMetrics = useMemo(() => {
    const sharedFunctions = stackA.filter((fn) => stackB.includes(fn));
    const sameSlotShared = stackA.filter((fn, idx) => stackB[idx] === fn);
    const mirrorPairs = stackA
      .filter((fn) => stackB.includes(mirrorOf(fn)))
      .map((fn) => `${fn}↔${mirrorOf(fn)}`);
    const alignedMirrorCount = stackA.filter((fn, idx) =>
      isMirrorFunction(fn, stackB[idx])
    ).length;

    return {
      sharedFunctions,
      sameSlotShared,
      mirrorPairs,
      alignedMirrorCount,
    };
  }, [stackA, stackB]);

  const pairReason = useMemo(() => {
    const { sharedFunctions, sameSlotShared, mirrorPairs, alignedMirrorCount } = stackMetrics;

    if (typeA === typeB) {
      return lang === 'id'
        ? `Keempat fungsi berada di posisi yang persis sama (${stackA.join(' → ')}). Awalnya terasa sangat nyambung, tetapi kekuatan serta titik buta Inferior ${stackA[3]} yang identik membuat penyeimbang alami lebih sedikit—itu sebabnya tipe identik bernilai 76%, bukan 100%.`
        : `All 4 functions sit in the exact same stack order (${stackA.join(' → ')}). That brings quick recognition, yet identical habits and the same Inferior ${stackA[3]} blind spot leave less counterweight under stress—why identical types score 76% rather than 100%.`;
    }

    if (alignedMirrorCount === 4) {
      return lang === 'id'
        ? `Keempat posisi fungsi saling mencerminkan secara sejajar (${mirrorPairs.join(', ')}) dengan ${sharedLetters.length}/4 huruf yang sama. Setiap pihak memimpin dengan arah berlawanan di ranah yang sepadan—memaksimalkan saling melengkapi tanpa menumpuk titik buta yang sama.`
        : `All 4 stack positions mirror each other side by side (${mirrorPairs.join(', ')}) alongside ${sharedLetters.length}/4 shared letters. Each partner brings the opposite orientation at matching priorities, maximizing balance without duplicating blind spots.`;
    }

    if (mirrorPairs.length === 4 && alignedMirrorCount === 0) {
      return lang === 'id'
        ? `Keempat keluarga fungsi saling mencerminkan lintas posisi (${mirrorPairs.join(', ')}) disertai ${sharedLetters.length}/4 huruf yang sama. Hubungan tetap saling menyeimbangkan secara alami, meski posisi Dominan dan Pendukungnya bergeser.`
        : `All 4 cognitive families mirror across shifted positions (${mirrorPairs.join(', ')}) alongside ${sharedLetters.length}/4 shared letters—creating strong mutual balance with slightly different priority pacing.`;
    }

    if (sameSlotShared.length > 0 && mirrorPairs.length > 0) {
      return lang === 'id'
        ? `Kalian berbagi ${sameSlotShared.join(', ')} di posisi yang sama—cepat terasa akrab namun berisiko berbagi titik buta serupa—sementara ${mirrorPairs.join(', ')} saling mencerminkan di ranah lainnya.`
        : `Both types share ${sameSlotShared.join(', ')} in the exact same position—bringing quick familiarity alongside similar blind spots—while ${mirrorPairs.join(', ')} mirror across the remaining axes.`;
    }

    if (sharedFunctions.length === 4 && sameSlotShared.length === 0) {
      return lang === 'id'
        ? `Kedua tipe memakai 4 fungsi yang sama (${sharedFunctions.join(', ')}) dalam urutan berbeda dengan 0/4 fungsi cermin—bahasa berpikir terasa akrab, tetapi urutan prioritasnya bertolak belakang.`
        : `Both types use the exact same 4 functions (${sharedFunctions.join(', ')}) in reordered slots with 0/4 mirror axes—familiar tools arranged in contrasting priorities.`;
    }

    return lang === 'id'
      ? `Berbagi ${sharedLetters.length}/4 huruf, ${sharedFunctions.length}/4 fungsi kognitif (${sharedFunctions.join(', ') || compatCopy.noneLabel.toLowerCase()}), dan ${mirrorPairs.length}/4 fungsi cermin pada posisi yang bergeser—membutuhkan komunikasi sadar untuk menjembatani perbedaan prioritas.`
      : `Shares ${sharedLetters.length}/4 letters, ${sharedFunctions.length}/4 cognitive functions (${sharedFunctions.join(', ') || 'none'}), and ${mirrorPairs.length}/4 mirror axes across shifted stack positions—rewarding conscious translation between priorities.`;
  }, [typeA, typeB, stackA, stackMetrics, sharedLetters.length, lang, compatCopy.noneLabel]);

  const rankedItems = useMemo(() => {
    const base = getRankedMatches(typeA, true);
    const filtered = base.filter((item) => {
      if (rangeFilter === 'top') return item.pct >= 85;
      if (rangeFilter === 'mid') return item.pct >= 75 && item.pct <= 84;
      if (rangeFilter === 'dev') return item.pct < 75;
      return true;
    });

    if (sortOrder === 'low') {
      return [...filtered].sort((a, b) => a.pct - b.pct || a.code.localeCompare(b.code));
    }
    if (sortOrder === 'alpha') {
      return [...filtered].sort((a, b) => a.code.localeCompare(b.code));
    }
    return filtered;
  }, [typeA, rangeFilter, sortOrder]);

  // Group ranked items visually by tier when sorted by score
  const tierGroups = useMemo(() => {
    if (sortOrder === 'alpha') {
      return [{ label: null as string | null, items: rankedItems }];
    }
    const groups: { label: string; items: typeof rankedItems }[] = [];
    for (const item of rankedItems) {
      const tierLabel = getCompatibilityLevel(item.pct).label[lang];
      const existing = groups.find((g) => g.label === tierLabel);
      if (existing) {
        existing.items.push(item);
      } else {
        groups.push({ label: tierLabel, items: [item] });
      }
    }
    return groups;
  }, [rankedItems, sortOrder, lang]);

  const handleSwap = () => {
    onChangeTypeA(typeB);
    onChangeTypeB(typeA);
  };

  const activePreview = hoveredCell ?? { a: typeA, b: typeB, pct: scorePct };
  const previewLevel = getCompatibilityLevel(activePreview.pct);

  return (
    <section className="yz-matches space-y-14 sm:space-y-16" data-editorial-page="matrix">
      {/* Header: Title + Info button for Methodology sheet, full-width segmented toggle below on mobile */}
      <header className="relative pb-6 space-y-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-amber-gold/50 via-ivory/15 to-transparent"
        />
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h1
              tabIndex={-1}
              className="font-serif text-[clamp(1.75rem,4.5vw,2.5rem)] font-medium text-ivory leading-tight focus:outline-none"
            >
              {compatCopy.title}
            </h1>
            <button
              type="button"
              onClick={() => setMethodologyOpen(true)}
              aria-label={compatCopy.modelDetailsToggle}
              title={compatCopy.modelDetailsToggle}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-stone hover:text-ivory hover:bg-vellum-elevated/80 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
            >
              <Info className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          <p className="text-[15px] sm:text-base text-stone max-w-xl leading-relaxed">
            {compatCopy.subtitle}
          </p>
        </div>

        <div
          role="group"
          aria-label={compatCopy.modeAria}
          className="grid grid-cols-2 sm:inline-flex items-center w-full sm:w-auto border border-ivory/15 rounded-lg bg-vellum/70 backdrop-blur-sm p-1 gap-1"
        >
          <button
            type="button"
            aria-pressed={mode === 'studio'}
            onClick={() => setMode('studio')}
            className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-[13px] font-medium whitespace-nowrap cursor-pointer rounded-md transition-colors duration-150 ${
              mode === 'studio'
                ? 'bg-amber-gold text-ink font-semibold'
                : 'text-stone hover:text-ivory'
            }`}
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>{compatCopy.modeStudio}</span>
          </button>
          <button
            type="button"
            aria-pressed={mode === 'matrix'}
            onClick={() => setMode('matrix')}
            className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-[13px] font-medium whitespace-nowrap cursor-pointer rounded-md transition-colors duration-150 ${
              mode === 'matrix'
                ? 'bg-amber-gold text-ink font-semibold'
                : 'text-stone hover:text-ivory'
            }`}
          >
            <Grid3X3 className="w-4 h-4" aria-hidden="true" />
            <span>{compatCopy.modeMatrix}</span>
          </button>
        </div>
      </header>

      {/* Unified Pair Selector Cards + Result Card */}
      <div className="yz-match-workspace space-y-3">
        {/* Two large selector cards side by side with Swap button between them */}
        <div className="yz-match-selectors grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-2 items-stretch">
          <div className="yz-match-selector min-w-0 p-6 rounded-xl border border-ivory/15 bg-gradient-to-b from-vellum-elevated/78 to-vellum/60 backdrop-blur-md flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="compat-type-a"
                className="text-[13px] font-medium text-stone"
              >
                {compatCopy.primaryType}
              </label>
              {userResultCode && userResultCode !== typeA && (
                <button
                  type="button"
                  onClick={() => onChangeTypeA(userResultCode)}
                  className="min-h-[44px] -my-2 inline-flex items-center text-[13px] font-medium text-amber-gold hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  {compatCopy.useMyResult} ({userResultCode})
                </button>
              )}
            </div>

            <div className="flex min-w-0 items-center gap-3" data-mbti={typeA}>
              <MbtiEmblem
                code={typeA}
                strokeWidth={2.4}
                className="w-9 h-9 text-[color-mix(in_srgb,var(--type-accent)_76%,var(--color-ivory))] shrink-0"
              />
              <select
                id="compat-type-a"
                value={typeA}
                onChange={(e) => onChangeTypeA(e.target.value as MbtiCode)}
                className="w-full min-w-0 min-h-[44px] px-3 py-2 bg-vellum border border-ivory/15 rounded-lg text-ivory font-serif text-lg sm:text-xl focus-visible:outline-2 focus-visible:outline-amber-gold"
              >
                {ALL_CODES_ALPHA.map((code) => (
                  <option key={code} value={code}>
                    {code} — {TYPES[code].title[lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={handleSwap}
              aria-label={compatCopy.swap}
              title={compatCopy.swap}
              className="yz-match-swap min-w-[44px] min-h-[44px] w-full sm:w-11 sm:h-11 inline-flex items-center justify-center gap-2 px-3 border border-ivory/15 rounded-xl bg-vellum-elevated/75 backdrop-blur-md text-stone hover:text-ivory hover:border-ivory/35 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
            >
              <EditorialIcon name="mirror" size={16} className="shrink-0" />
              <span className="sm:hidden text-[13px] font-medium">{compatCopy.swap}</span>
            </button>
          </div>

          <div className="yz-match-selector p-6 rounded-xl border border-ivory/15 bg-gradient-to-b from-vellum-elevated/78 to-vellum/60 backdrop-blur-md flex flex-col justify-between gap-3">
            <label
              htmlFor="compat-type-b"
              className="text-[13px] font-medium text-stone"
            >
              {compatCopy.partnerType}
            </label>

            <div className="flex min-w-0 items-center gap-3" data-mbti={typeB}>
              <MbtiEmblem
                code={typeB}
                strokeWidth={2.4}
                className="w-9 h-9 text-[color-mix(in_srgb,var(--type-accent)_76%,var(--color-ivory))] shrink-0"
              />
              <select
                id="compat-type-b"
                value={typeB}
                onChange={(e) => onChangeTypeB(e.target.value as MbtiCode)}
                className="w-full min-h-[44px] px-3 py-2 bg-vellum border border-ivory/15 rounded-lg text-ivory font-serif text-xl focus-visible:outline-2 focus-visible:outline-amber-gold"
              >
                {ALL_CODES_ALPHA.map((code) => (
                  <option key={code} value={code}>
                    {code} — {TYPES[code].title[lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {mode === 'studio' && (
          /* Result Card at same width directly below selectors */
          <div className="yz-match-result compatibility-hero relative isolate min-w-0 overflow-x-hidden overflow-y-hidden rounded-2xl border border-ivory/12 px-5 py-6 sm:px-8 sm:py-8 space-y-7">
            <div aria-hidden="true" className="compatibility-hero__grain absolute inset-0 -z-10" />
            <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-amber-gold/80 via-amber-gold/25 to-transparent" />
            <div className="flex items-center justify-between gap-3 border-b border-ivory/12 pb-4">
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] uppercase text-amber-gold">Compatibility study</span>
              <span className="text-[11px] tracking-[0.16em] uppercase text-stone">01 / 16 × 16</span>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_minmax(130px,auto)] items-center gap-4 sm:gap-8">
              <div className="min-w-0 space-y-5">
                <div className="flex min-w-0 flex-wrap items-center gap-3 sm:gap-5">
                  <div data-mbti={typeA} className="compatibility-hero__type-mark shrink-0">
                    <MbtiEmblem code={typeA} strokeWidth={1.7} className="w-8 h-8 sm:w-10 sm:h-10" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-serif text-[clamp(1.75rem,6vw,3.25rem)] leading-[0.92] tracking-tight text-ivory">{typeA}</div>
                    <div className="mt-1 text-xs sm:text-sm text-stone leading-snug break-words">{infoA.title[lang]}</div>
                  </div>
                  <span className="font-serif italic text-2xl sm:text-3xl text-stone/70 px-1">×</span>
                  <div data-mbti={typeB} className="compatibility-hero__type-mark shrink-0">
                    <MbtiEmblem code={typeB} strokeWidth={1.7} className="w-8 h-8 sm:w-10 sm:h-10" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-serif text-[clamp(1.75rem,6vw,3.25rem)] leading-[0.92] tracking-tight text-ivory">{typeB}</div>
                    <div className="mt-1 text-xs sm:text-sm text-stone truncate">{infoB.title[lang]}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Chip>{levelInfo.label[lang]}</Chip>
                    {specialPairing && <span className="text-xs sm:text-sm text-stone">{specialPairing.relationship[lang]}</span>}
                  </div>
                  <p className="max-w-2xl text-sm sm:text-[15px] leading-relaxed text-stone">{levelInfo.description[lang]}</p>
                </div>
              </div>

              <div className="compatibility-hero__score self-stretch flex flex-col justify-center text-right pl-4 sm:pl-7 border-l border-ivory/12">
                <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-stone">Match index</span>
                <span className="font-serif text-[clamp(2.5rem,8vw,4.75rem)] leading-[0.9] tracking-tight text-amber-gold tabular-nums">{scorePct}<span className="text-[0.52em]">%</span></span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-ivory/12 pt-3">
              <button type="button" onClick={() => onSelectType(typeA)} className="min-h-[40px] inline-flex items-center gap-1 text-[12px] font-medium text-stone hover:text-ivory underline underline-offset-4 cursor-pointer whitespace-nowrap">
                {typeA} · {compatCopy.openProfile}<EditorialIcon name="external" size={16} />
              </button>
              {typeB !== typeA && (
                <button type="button" onClick={() => onSelectType(typeB)} className="min-h-[40px] inline-flex items-center gap-1 text-[12px] font-medium text-stone hover:text-ivory underline underline-offset-4 cursor-pointer whitespace-nowrap">
                  {typeB} · {compatCopy.openProfile}<EditorialIcon name="external" size={16} />
                </button>
              )}
            </div>

            {/* 3 Key Pair Metrics: Shared letters, Shared functions, Mirror functions */}
            <div className="yz-match-metrics grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-ivory/12 pt-5 min-w-0">
              <div className="rounded-xl border border-ivory/12 bg-vellum/45 p-4 space-y-1.5">
                <div className="flex items-baseline justify-between gap-3 min-w-0">
                  <span className="text-[13px] font-medium text-stone whitespace-nowrap shrink-0">
                    {compatCopy.sharedLetters}
                  </span>
                  <span className="font-serif text-2xl font-medium text-ivory tabular-nums leading-none">
                    {sharedLetters.length} / 4
                  </span>
                </div>
                <p className="text-[13px] font-medium text-ivory/90">
                  {sharedLetters.length > 0 ? sharedLetters.join(' · ') : compatCopy.noneLabel}
                </p>
                <p className="text-[13px] text-stone leading-snug">
                  {compatCopy.sharedLettersHint}
                </p>
              </div>

              <div className="rounded-xl border border-ivory/12 bg-vellum/45 p-4 space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-medium text-stone">
                    {compatCopy.sharedFuncs}
                  </span>
                  <span className="font-serif text-2xl font-medium text-ivory tabular-nums leading-none">
                    {stackMetrics.sharedFunctions.length} / 4
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[13px]">
                  <span className="font-medium text-ivory/90">
                    {stackMetrics.sharedFunctions.length > 0
                      ? stackMetrics.sharedFunctions.join(' · ')
                      : compatCopy.noneLabel}
                  </span>
                  {stackMetrics.sameSlotShared.length > 0 && (
                    <span className="text-amber-gold">
                      ({stackMetrics.sameSlotShared.length}/4 {compatCopy.sameSlotNote})
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-stone leading-snug">
                  {compatCopy.sharedFuncsHint}
                </p>
              </div>

              <div className="yz-match-metric--mirror rounded-xl border p-4 space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-medium text-[var(--color-mirror)]">
                    {compatCopy.mirrorFuncsLabel}
                  </span>
                  <span className="yz-match-metric__value--mirror font-serif text-2xl font-medium tabular-nums leading-none">
                    {stackMetrics.mirrorPairs.length} / 4
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[13px]">
                  <span className="font-medium text-ivory/95">
                    {stackMetrics.mirrorPairs.length > 0
                      ? <MirrorText text={stackMetrics.mirrorPairs.join(' · ')} />
                      : compatCopy.noneLabel}
                  </span>
                  {stackMetrics.mirrorPairs.length > 0 && (
                    <span className="text-[var(--color-mirror)]">
                      (
                      {stackMetrics.alignedMirrorCount > 0
                        ? `${stackMetrics.alignedMirrorCount}/4 ${compatCopy.alignedSlotNote}`
                        : compatCopy.shiftedSlotNote}
                      )
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-stone leading-snug">
                  {compatCopy.mirrorFuncsHint}
                </p>
              </div>
            </div>

            {/* Aligned 4-row Cognitive Stack Table */}
            <div className="yz-match-stack-table border-t border-ivory/12 pt-4">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-ivory/12 text-[13px] font-medium text-stone">
                    <th className="py-2 pr-3 font-medium">{compatCopy.tableRole}</th>
                    <th className="py-2 px-3 font-medium">{typeA}</th>
                    <th className="py-2 px-3 font-medium">{compatCopy.tableRelation}</th>
                    <th className="py-2 pl-3 font-medium text-right">{typeB}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory/10 text-[15px]">
                  {stackA.map((fnA, idx) => {
                    const fnB = stackB[idx];
                    const identical = fnA === fnB;
                    const mirrored = isMirrorFunction(fnA, fnB);
                    const relationLabel = identical
                      ? `${compatCopy.relationShared} · ${compatCopy.sameSlotNote}`
                      : compatCopy.relationMirror;
                    const rowClass = mirrored
                      ? 'yz-stack-row--mirror'
                      : identical
                      ? 'yz-stack-row--shared'
                      : '';

                    return (
                      <tr key={idx} className={rowClass}>
                        <td className="py-2.5 pr-3 text-[13px] sm:text-sm text-stone whitespace-normal sm:whitespace-nowrap">
                          {copy.profile.roles[idx]}
                        </td>
                        <td className="py-2.5 px-3">
                          {onOpenFunction ? (
                            <button
                              type="button"
                              onClick={() => onOpenFunction(fnA)}
                              className="yz-stack-fn-code min-h-[44px] inline-flex items-baseline gap-2 text-left text-ivory hover:underline underline-offset-4 cursor-pointer"
                            >
                              <span className="font-serif text-lg font-medium">{fnA}</span>
                              <span className="hidden sm:inline text-[13px] text-stone">
                                {FUNCTIONS[fnA].name[lang]}
                              </span>
                            </button>
                          ) : (
                            <span className="yz-stack-fn-code font-serif text-lg font-medium text-ivory">{fnA}</span>
                          )}
                        </td>
                        <td className="yz-stack-relation py-2.5 px-3 text-[13px] font-medium text-stone whitespace-normal sm:whitespace-nowrap">
                          {mirrored ? (
                            <span className="yz-relation-badge yz-relation-badge--mirror h-7 px-3 inline-flex items-center justify-center gap-1.5 whitespace-nowrap">
                              <EditorialIcon name="mirror" size={14} />
                              {relationLabel}
                            </span>
                          ) : identical ? (
                            <span className="yz-relation-badge yz-relation-badge--shared">
                              {relationLabel}
                            </span>
                          ) : (
                            <span className="text-stone/80">{relationLabel}</span>
                          )}
                        </td>
                        <td className="py-2.5 pl-3 text-right">
                          {onOpenFunction ? (
                            <button
                              type="button"
                              onClick={() => onOpenFunction(fnB)}
                              className="yz-stack-fn-code min-h-[44px] inline-flex items-baseline justify-end gap-2 text-right text-ivory hover:underline underline-offset-4 cursor-pointer"
                            >
                              <span className="hidden sm:inline text-[13px] text-stone">
                                {FUNCTIONS[fnB].name[lang]}
                              </span>
                              <span className="font-serif text-lg font-medium">{fnB}</span>
                            </button>
                          ) : (
                            <span className="yz-stack-fn-code font-serif text-lg font-medium text-ivory">{fnB}</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Dynamic per-pair reasoning behind this score */}
            <div className="border-l-2 border-amber-gold/60 pl-4 py-1 space-y-1">
              <p className="text-[13px] font-medium text-amber-gold">
                {compatCopy.pairDynamicHeading} {scorePct}%
              </p>
              <p className="text-[14px] sm:text-[15px] text-stone leading-relaxed">
                <MirrorText text={pairReason} />
              </p>
            </div>

            {/* Four letters in one compact row */}
            <div className="space-y-2 border-t border-ivory/12 pt-4">
              <div className="yz-match-dimensions grid grid-cols-4 gap-2 min-w-0">
                {PAIRS.map((pair, idx) => {
                  const lA = typeA[idx] as DichotomyLetter;
                  const lB = typeB[idx] as DichotomyLetter;
                  const aligned = lA === lB;
                  const isFocused = activeAxisIdx === idx;
                  return (
                    <button
                      key={pair}
                      type="button"
                      aria-pressed={isFocused}
                      onClick={() => setActiveAxisIdx(isFocused ? null : idx)}
                      className={`min-h-[44px] px-1.5 sm:px-2.5 py-2 text-center border rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold ${
                        isFocused
                          ? 'border-amber-gold bg-amber-gold/12'
                          : 'border-ivory/12 bg-vellum-elevated/70 hover:border-ivory/35'
                      }`}
                    >
                      <div className="flex flex-col items-center justify-center gap-2 min-h-[84px]">
                        <div className="font-serif text-base sm:text-lg text-ivory leading-tight whitespace-nowrap">{lA} / {lB}</div>
                        <EditorialIcon name="axis" size={14} className="text-stone" />
                        <div className="text-xs text-stone leading-tight text-center">{aligned ? compatCopy.same : compatCopy.different}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeAxisIdx !== null && (
                <div className="p-4 border border-ivory/15 bg-vellum-elevated rounded-lg text-[15px] text-stone space-y-1">
                  {(() => {
                    const lA = typeA[activeAxisIdx] as DichotomyLetter;
                    const lB = typeB[activeAxisIdx] as DichotomyLetter;
                    return (
                      <>
                        <p>
                          <strong className="text-ivory font-medium">
                            {typeA} ({lA} · {LETTER_INFO[lA].name[lang]}):
                          </strong>{' '}
                          {LETTER_INFO[lA].desc[lang]}
                        </p>
                        <p>
                          <strong className="text-ivory font-medium">
                            {typeB} ({lB} · {LETTER_INFO[lB].name[lang]}):
                          </strong>{' '}
                          {LETTER_INFO[lB].desc[lang]}
                        </p>
                      </>
                    );
                  })()}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {mode === 'studio' ? (
        <>
          {/* 8 Golden Mirror Pairs: rich golden hero cards */}
          <section className="space-y-4">
            <SectionHeader
              title={compatCopy.mirrorPairsHeading}
              subtitle={compatCopy.mirrorPairsSubtitle}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {SPECIAL_PAIRINGS.map(({ pair, score, reason }) => {
                const isPairActive =
                  (pair[0] === typeA && pair[1] === typeB) ||
                  (pair[0] === typeB && pair[1] === typeA);
                return (
                  <button
                    key={`${pair[0]}-${pair[1]}`}
                    type="button"
                    aria-pressed={isPairActive}
                    onClick={() => {
                      onChangeTypeA(pair[0]);
                      onChangeTypeB(pair[1]);
                    }}
                    className="yz-golden-pair group p-5 text-left flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-amber-gold/90">
                        {compatCopy.goldenBadge}
                      </span>
                      <span className="font-serif text-xl font-medium text-amber-gold tabular-nums leading-none">
                        {score}%
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <MbtiEmblem
                            code={pair[0]}
                            strokeWidth={1.9}
                            className="w-7 h-7 text-amber-gold/90 shrink-0 transition-transform duration-300 group-hover:scale-105"
                          />
                          <span className="font-serif text-2xl font-medium text-ivory leading-none">
                            {pair[0]}
                          </span>
                        </div>

                        <span className="font-serif italic text-xl text-amber-gold/70 shrink-0" aria-hidden="true">
                          ×
                        </span>

                        <div className="flex items-center gap-2 min-w-0 justify-end">
                          <span className="font-serif text-2xl font-medium text-ivory leading-none">
                            {pair[1]}
                          </span>
                          <MbtiEmblem
                            code={pair[1]}
                            strokeWidth={1.9}
                            className="w-7 h-7 text-amber-gold/90 shrink-0 transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      </div>

                      <p className="text-[13px] text-stone leading-snug truncate">
                        {TYPES[pair[0]].title[lang]} · {TYPES[pair[1]].title[lang]}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-amber-gold/20 flex items-center justify-between gap-2 text-[12px] text-amber-gold/80 font-mono">
                      <span className="truncate">{reason.replace(/\.$/, '')}</span>
                      <EditorialIcon name="external" size={16} className="shrink-0 text-amber-gold/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Seamless hairline-divided explanation of percentages & 3 cognitive metrics */}
          <section className="space-y-4">
            <SectionHeader
              title={compatCopy.whyScoresHeading}
              subtitle={compatCopy.whyScoresSubtitle}
            />
            <div className="border-y border-ivory/12 divide-y divide-ivory/10">
              {COMPATIBILITY_INSIGHT_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] gap-1.5 md:gap-8 items-baseline"
                >
                  <div className="space-y-0.5">
                    <span className="text-[12px] font-medium text-amber-gold/90">
                      {card.tag[lang]}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-medium text-ivory leading-snug">
                      {card.title[lang]}
                    </h3>
                  </div>
                  <p className="text-[14px] sm:text-[15px] text-stone leading-relaxed">
                    {card.body[lang]}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Compatibility Rankings: 56px rows grouped under tier headings */}
          <section className="space-y-4">
            <SectionHeader
              title={`${compatCopy.spectrumTitle} (${typeA})`}
              subtitle={compatCopy.spectrumHint}
              action={
                <select
                  aria-label={compatCopy.sortHigh}
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                  className="min-h-[44px] px-3 py-1.5 bg-vellum-elevated border border-ivory/15 rounded-lg text-[13px] text-ivory focus-visible:outline-2 focus-visible:outline-amber-gold"
                >
                  <option value="high">{compatCopy.sortHigh}</option>
                  <option value="low">{compatCopy.sortLow}</option>
                  <option value="alpha">{compatCopy.sortGroup}</option>
                </select>
              }
            />

            <div
              role="group"
              aria-label={compatCopy.spectrumTitle}
              className="yz-match-filters inline-flex flex-wrap items-center w-full sm:w-auto gap-2"
            >
              {(
                [
                  ['all', compatCopy.filterAll],
                  ['top', compatCopy.filterTop],
                  ['mid', compatCopy.filterMid],
                  ['dev', compatCopy.filterDev],
                ] as const
              ).map(([key, label]) => {
                const active = rangeFilter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRangeFilter(key)}
                    className={`min-h-[44px] px-3 py-1.5 text-[13px] font-medium cursor-pointer rounded-md transition-colors duration-150 ${
                      active
                        ? 'bg-amber-gold text-ink font-semibold'
                        : 'text-stone hover:text-ivory'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {rankedItems.length === 0 ? (
              <p className="py-8 text-[15px] text-stone border-y border-ivory/12 text-center">
                {compatCopy.noMatches}
              </p>
            ) : (
              <div className="space-y-6">
                {tierGroups.map((group) => (
                  <div key={group.label ?? 'flat'} className="space-y-2">
                    {group.label && (
                      <h3 className="text-[13px] font-medium text-stone pt-2">
                        {group.label}
                      </h3>
                    )}
                    <div className="border-t border-ivory/12 divide-y divide-ivory/10">
                      {group.items.map(({ code, pct }) => {
                        const isSelected = code === typeB;
                        const isSelf = code === typeA;
                        const rowLevel = getCompatibilityLevel(pct);

                        return (
                          <div
                            key={code}
                            className={"yz-match-rank-row min-w-0 min-h-[64px] grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 sm:gap-3 transition-colors " + (isSelected ? "bg-amber-gold/10 border-l-2 border-l-amber-gold" : "hover:bg-vellum-elevated/60")}
                          >
                            <button
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => onChangeTypeB(code)}
                              className="min-w-0 min-h-[60px] flex items-center gap-2.5 sm:gap-3 w-full text-left py-2.5 px-2 sm:px-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
                            >
                              <MbtiEmblem code={code} className="w-5 h-5 text-ivory/80 shrink-0" />
                              <span className="min-w-0 flex-1 flex flex-col justify-center">
                                <span className="font-serif text-base font-medium leading-tight text-ivory">{code}</span>
                                <span className="min-w-0 text-xs text-stone leading-snug truncate">{TYPES[code].title[lang]}</span>
                              </span>
                            </button>
                            <span className="shrink-0 flex items-center justify-end gap-2 text-right whitespace-nowrap">
                              <span className="text-[10px] sm:text-xs text-ivory/75">{isSelf ? compatCopy.sameType : rowLevel.label[lang]}</span>
                              <span className="text-xs sm:text-sm font-semibold text-amber-gold tabular-nums">{pct}%</span>
                            </span>
                            <button type="button" onClick={() => onSelectType(code)} aria-label={`${code} ${compatCopy.openProfile}`} title={`${code} — ${compatCopy.openProfile}`} className="shrink-0 w-9 min-h-[44px] flex items-center justify-center text-stone hover:text-ivory cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold">
                              <span className="yz-text-arrow" aria-hidden="true">↗</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      ) : (
        /* Interactive 16x16 Matrix Mode */
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 py-3 px-4 border border-ivory/15 rounded-xl bg-vellum-elevated">
            <div className="text-[15px]">
              <span className="font-serif text-lg text-ivory">{activePreview.a}</span>
              <span className="mx-2 text-stone">×</span>
              <span className="font-serif text-lg text-ivory">{activePreview.b}</span>
              <span className="mx-2.5 text-amber-gold font-semibold tabular-nums [text-shadow:0_0_14px_color-mix(in_srgb,var(--color-amber-gold)_55%,transparent)]">
                {activePreview.pct}%
              </span>
              <span className="text-[13px] text-stone">— {previewLevel.label[lang]}</span>
            </div>
            <p className="text-[13px] text-stone">{compatCopy.matrixHint}</p>
          </div>

          <div className="yz-match-matrix overflow-x-auto border border-ivory/12 rounded-xl bg-vellum">
            <table className="w-full border-collapse text-xs tabular-nums">
              <thead>
                <tr>
                  <th className="sticky left-0 z-10 bg-vellum p-1.5 text-left text-xs text-stone border-b border-r border-ivory/12">
                    ×
                  </th>
                  {COMPAT_ORDER.map((colCode) => {
                    const isColActive = colCode === typeB;
                    return (
                      <th
                        key={colCode}
                        className={`p-1.5 font-serif text-xs font-semibold border-b border-ivory/12 min-w-[44px] sm:min-w-[38px] ${
                          isColActive ? 'text-amber-gold' : 'text-ivory/85'
                        }`}
                      >
                        {colCode}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {COMPAT_ORDER.map((rowCode, rIdx) => {
                  const isRowActive = rowCode === typeA;
                  return (
                    <tr key={rowCode}>
                      <th
                        className={`sticky left-0 z-10 bg-vellum p-1.5 font-serif text-xs font-semibold text-left border-r border-b border-ivory/12 ${
                          isRowActive ? 'text-amber-gold' : 'text-ivory/85'
                        }`}
                      >
                        {rowCode}
                      </th>
                      {COMPAT_ORDER.map((colCode, cIdx) => {
                        const pct = COMPAT_MATRIX[rIdx][cIdx];
                        const isSelected = rowCode === typeA && colCode === typeB;
                        const isCrosshair = rowCode === typeA || colCode === typeB;
                        return (
                          <td
                            key={`${rowCode}-${colCode}`}
                            className="p-0 border-b border-r border-ivory/10"
                          >
                            <button
                              type="button"
                              onMouseEnter={() =>
                                setHoveredCell({ a: rowCode, b: colCode, pct })
                              }
                              onMouseLeave={() => setHoveredCell(null)}
                              onClick={() => {
                                onChangeTypeA(rowCode);
                                onChangeTypeB(colCode);
                                setMode('studio');
                              }}
                              aria-label={`${rowCode} with ${colCode}: ${pct}%`}
                              style={getMatrixCellStyle(pct, isSelected, isCrosshair)}
                              className="w-full h-11 sm:h-9 flex items-center justify-center font-medium cursor-pointer hover:ring-1 hover:ring-ivory/60 focus-visible:outline-2 focus-visible:outline-amber-gold"
                            >
                              {pct}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Methodology Bottom Sheet triggered by Info icon beside title */}
      <BottomSheet
        open={methodologyOpen}
        onClose={() => setMethodologyOpen(false)}
        title={compatCopy.modelDetailsToggle}
        closeLabel={copy.sheet.close}
      >
        <div className="space-y-6">
          <div className="space-y-3">
            <h3 className="font-serif text-xl font-medium text-ivory">
              {compatCopy.dimensionsHeading}
            </h3>
            <div className="space-y-2">
              {COMPATIBILITY_DIMENSIONS.map((dim) => (
                <div
                  key={dim.key}
                  className="p-4 border border-ivory/12 bg-vellum rounded-lg space-y-1"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-serif text-lg font-medium text-ivory">
                      {dim.name[lang]}
                    </span>
                    <span className="text-[13px] font-medium text-stone tabular-nums">
                      {dim.weight}
                    </span>
                  </div>
                  <p className="text-sm text-stone leading-relaxed">{dim.description[lang]}</p>
                  <p className="text-[13px] text-ivory/80 leading-relaxed">
                    {dim.interpretation[lang]}
                  </p>
                </div>
              ))}
            </div>
            <div className="p-4 border border-ivory/12 bg-vellum rounded-lg space-y-1.5">
              <p className="text-xs font-mono text-ivory/90 break-words leading-relaxed">
                {SCORING_MODEL.formula}
              </p>
              <p className="text-[13px] text-stone leading-relaxed">
                {SCORING_MODEL.note[lang]}
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-serif text-xl font-medium text-ivory">
              {compatCopy.levelsHeading}
            </h3>
            <div className="border-t border-ivory/12 divide-y divide-ivory/10">
              {COMPATIBILITY_LEVELS.map((lvl) => (
                <div
                  key={lvl.label.en}
                  className="py-2.5 flex items-baseline justify-between gap-4"
                >
                  <div className="min-w-0">
                    <span className="text-sm font-medium text-ivory">{lvl.label[lang]}</span>
                    <p className="text-[13px] text-stone">{lvl.description[lang]}</p>
                  </div>
                  <span className="text-[13px] text-stone tabular-nums shrink-0">
                    {lvl.min}–{lvl.max}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-serif text-xl font-medium text-ivory">
              {compatCopy.principlesHeading}
            </h3>
            <ul className="border-t border-ivory/12 divide-y divide-ivory/10">
              {DESIGN_PRINCIPLES.map((principle, idx) => (
                <li key={idx} className="py-2.5 text-sm text-stone leading-relaxed">
                  {principle[lang]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </BottomSheet>
    </section>
  );
}
