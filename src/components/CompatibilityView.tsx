import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowUpDown,
  Check,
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
      backgroundColor: '#0B6A89',
      color: '#D8E0DF',
      boxShadow: 'inset 0 0 0 1.5px #D8E0DF',
    };
  }
  if (pct >= 90) {
    return {
      backgroundColor: `color-mix(in srgb, var(--color-mirror) ${
        isCrosshair ? 24 : 14
      }%, var(--color-vellum))`,
      color: 'var(--color-mirror)',
    };
  }
  const normalized = Math.max(0, Math.min(1, (pct - 58) / 40));
  const shadeMix = Math.round(normalized * 26);
  const crosshairBump = isCrosshair ? 10 : 0;
  return {
    backgroundColor: `color-mix(in srgb, var(--color-silver) ${
      shadeMix + crosshairBump
    }%, var(--color-vellum))`,
    color: pct >= 84 ? 'var(--color-silver)' : 'var(--color-stone)',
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
    <section className="yz-matches space-y-12 sm:space-y-16" data-editorial-page="matrix">
      {/* Header: Title + Methodology sheet + mode toggle */}
      <header className="relative pb-6 space-y-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-teal-text/50 via-silver/15 to-transparent"
        />
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h1
              tabIndex={-1}
              className="font-serif text-[clamp(1.75rem,4.5vw,2.5rem)] font-medium text-silver leading-tight focus:outline-none"
            >
              {compatCopy.title}
            </h1>
            <button
              type="button"
              onClick={() => setMethodologyOpen(true)}
              aria-label={compatCopy.modelDetailsToggle}
              title={compatCopy.modelDetailsToggle}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md text-stone hover:text-silver hover:bg-vellum-elevated/80 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text"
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
          className="yz-compat-mode-switch grid grid-cols-2 sm:inline-flex items-center w-full sm:w-auto gap-3 sm:gap-5 pt-1"
        >
          <button
            type="button"
            aria-pressed={mode === 'studio'}
            onClick={() => setMode('studio')}
            className={`yz-mode-tab inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] px-1 py-2 text-[13px] font-medium whitespace-nowrap cursor-pointer border-b-2 transition-all duration-150 ${
              mode === 'studio'
                ? 'yz-mode-tab--active text-silver font-semibold border-silver'
                : 'text-stone hover:text-silver border-transparent hover:border-silver/25'
            }`}
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>{compatCopy.modeStudio}</span>
          </button>
          <button
            type="button"
            aria-pressed={mode === 'matrix'}
            onClick={() => setMode('matrix')}
            className={`yz-mode-tab inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] px-1 py-2 text-[13px] font-medium whitespace-nowrap cursor-pointer border-b-2 transition-all duration-150 ${
              mode === 'matrix'
                ? 'yz-mode-tab--active text-silver font-semibold border-silver'
                : 'text-stone hover:text-silver border-transparent hover:border-silver/25'
            }`}
          >
            <Grid3X3 className="w-4 h-4" aria-hidden="true" />
            <span>{compatCopy.modeMatrix}</span>
          </button>
        </div>
      </header>

      {/* Unified Pair Selector Bar + Seamless Study Readout */}
      <div className="yz-match-workspace space-y-6 sm:space-y-8">
        <div className="yz-match-selectors grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-2.5 items-stretch">
          <div
            data-mbti={typeA}
            className="yz-match-selector relative overflow-hidden min-w-0 p-4 sm:p-6 rounded-xl border border-silver/15 backdrop-blur-md flex flex-col justify-between gap-3"
          >
            <div className="relative flex items-center justify-between gap-2">
              <label
                htmlFor="compat-type-a"
                className="text-[12px] sm:text-[13px] font-medium text-stone uppercase tracking-[0.06em]"
              >
                {compatCopy.primaryType}
              </label>
              {userResultCode && userResultCode !== typeA && (
                <button
                  type="button"
                  onClick={() => onChangeTypeA(userResultCode)}
                  className="min-h-[44px] -my-2 inline-flex items-center text-[12px] sm:text-[13px] font-medium text-teal-text hover:text-silver hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  {compatCopy.useMyResult} ({userResultCode})
                </button>
              )}
            </div>

            <div className="relative flex min-w-0 items-center gap-3">
              <MbtiEmblem
                code={typeA}
                strokeWidth={2.2}
                className="w-9 h-9 text-[color-mix(in_srgb,var(--type-accent)_78%,var(--color-silver))] shrink-0"
              />
              <select
                id="compat-type-a"
                value={typeA}
                onChange={(e) => onChangeTypeA(e.target.value as MbtiCode)}
                className="w-full min-w-0 min-h-[44px] px-3 py-2 bg-vellum/90 border border-silver/15 rounded-lg text-silver font-serif text-lg sm:text-xl focus-visible:outline-2 focus-visible:outline-teal-text"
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
              className="yz-match-swap min-w-[44px] min-h-[44px] w-full sm:w-11 sm:h-11 inline-flex items-center justify-center gap-2 px-3 border border-silver/15 rounded-xl bg-ink/80 text-stone hover:text-silver hover:border-teal-text/50 hover:bg-teal/15 active:scale-95 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text"
            >
              <ArrowUpDown className="w-4 h-4 sm:hidden shrink-0" aria-hidden="true" />
              <ArrowLeftRight className="hidden sm:block w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="sm:hidden text-[13px] font-medium">{compatCopy.swap}</span>
            </button>
          </div>

          <div
            data-mbti={typeB}
            className="yz-match-selector relative overflow-hidden min-w-0 p-4 sm:p-6 rounded-xl border border-silver/15 backdrop-blur-md flex flex-col justify-between gap-3"
          >
            <label
              htmlFor="compat-type-b"
              className="relative text-[12px] sm:text-[13px] font-medium text-stone uppercase tracking-[0.06em]"
            >
              {compatCopy.partnerType}
            </label>

            <div className="relative flex min-w-0 items-center gap-3">
              <MbtiEmblem
                code={typeB}
                strokeWidth={2.2}
                className="w-9 h-9 text-[color-mix(in_srgb,var(--type-accent)_78%,var(--color-silver))] shrink-0"
              />
              <select
                id="compat-type-b"
                value={typeB}
                onChange={(e) => onChangeTypeB(e.target.value as MbtiCode)}
                className="w-full min-w-0 min-h-[44px] px-3 py-2 bg-vellum/90 border border-silver/15 rounded-lg text-silver font-serif text-lg sm:text-xl focus-visible:outline-2 focus-visible:outline-teal-text"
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
          <div className="yz-match-result compatibility-hero relative min-w-0 border-y border-silver/12 py-6 sm:py-8 space-y-6 sm:space-y-7">
            <div className="flex items-center justify-between gap-3 border-b border-silver/12 pb-3.5">
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-teal-text">
                Compatibility study
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-stone/85">
                {specialPairing ? specialPairing.relationship[lang] : '16 × 16 Index'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(140px,auto)] items-center gap-5 sm:gap-8">
              <div className="min-w-0 space-y-4 sm:space-y-5">
                <div className="yz-match-pair-head grid grid-cols-[1fr_auto_1fr] items-center gap-3 w-full min-w-0">
                  <div className="min-w-0 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 justify-self-start text-left">
                    <div className="flex items-center gap-2.5 sm:contents">
                      <button
                        type="button"
                        data-mbti={typeA}
                        onClick={() => onSelectType(typeA)}
                        title={`${typeA} — ${compatCopy.openProfile}`}
                        className="compatibility-hero__type-mark shrink-0 cursor-pointer transition-transform duration-150 hover:scale-105"
                      >
                        <MbtiEmblem code={typeA} strokeWidth={1.85} className="w-6 h-6 sm:w-9 sm:h-9" />
                      </button>
                      <div className="font-serif text-[clamp(1.5rem,6vw,3.15rem)] leading-[0.94] tracking-tight text-silver sm:hidden">
                        {typeA}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="hidden sm:block font-serif text-[clamp(1.65rem,6vw,3.15rem)] leading-[0.94] tracking-tight text-silver">
                        {typeA}
                      </div>
                      <div className="sm:mt-1 text-xs sm:text-sm text-stone leading-snug break-words">
                        {infoA.title[lang]}
                      </div>
                    </div>
                  </div>

                  <span className="font-serif italic text-xl sm:text-3xl text-silver/75 px-0.5 sm:px-1 self-center justify-self-center" aria-hidden="true">
                    ×
                  </span>

                  <div className="min-w-0 flex flex-col items-end text-right sm:flex-row-reverse sm:items-center gap-2 sm:gap-4 justify-self-end">
                    <div className="flex items-center gap-2.5 sm:contents">
                      <button
                        type="button"
                        data-mbti={typeB}
                        onClick={() => onSelectType(typeB)}
                        title={`${typeB} — ${compatCopy.openProfile}`}
                        className="compatibility-hero__type-mark shrink-0 cursor-pointer transition-transform duration-150 hover:scale-105"
                      >
                        <MbtiEmblem code={typeB} strokeWidth={1.85} className="w-6 h-6 sm:w-9 sm:h-9" />
                      </button>
                      <div className="font-serif text-[clamp(1.5rem,6vw,3.15rem)] leading-[0.94] tracking-tight text-silver sm:hidden">
                        {typeB}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="hidden sm:block font-serif text-[clamp(1.65rem,6vw,3.15rem)] leading-[0.94] tracking-tight text-silver">
                        {typeB}
                      </div>
                      <div className="sm:mt-1 text-xs sm:text-sm text-stone leading-snug break-words">
                        {infoB.title[lang]}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Chip>{levelInfo.label[lang]}</Chip>
                    {specialPairing && (
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--color-mirror)]">
                        <EditorialIcon name="mirror" size={14} />
                        <span>{specialPairing.relationship[lang]}</span>
                      </span>
                    )}
                  </div>
                  <p className="max-w-2xl text-sm sm:text-[15px] leading-relaxed text-stone">
                    {levelInfo.description[lang]}
                  </p>
                </div>
              </div>

              <div className="compatibility-hero__score yz-match-result__score self-stretch flex flex-row md:flex-col items-baseline md:items-end justify-between md:justify-center gap-2 pt-3 md:pt-0 border-t md:border-t-0 md:text-right md:pl-7 md:border-l border-silver/12">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-stone">
                  Match index
                </span>
                <span
                  className={`font-serif text-[clamp(2.5rem,8vw,4.5rem)] leading-[0.92] tracking-tight tabular-nums ${
                    specialPairing ? 'text-[var(--color-mirror)]' : 'text-teal-text'
                  }`}
                >
                  {scorePct}
                  <span className="text-[0.5em] text-silver/85">%</span>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-silver/12 pt-3">
              <button
                type="button"
                onClick={() => onSelectType(typeA)}
                className="min-h-[44px] inline-flex items-center gap-1 text-[12px] font-medium text-stone hover:text-silver underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                {typeA} · {compatCopy.openProfile}
                <EditorialIcon name="external" size={16} />
              </button>
              {typeB !== typeA && (
                <button
                  type="button"
                  onClick={() => onSelectType(typeB)}
                  className="min-h-[44px] inline-flex items-center gap-1 text-[12px] font-medium text-stone hover:text-silver underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  {typeB} · {compatCopy.openProfile}
                  <EditorialIcon name="external" size={16} />
                </button>
              )}
            </div>

            {/* 3 Key Pair Metrics: Uniform alignment across mobile stacked & desktop 3-column layouts */}
            <div className="yz-match-metrics grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-3.5 border-t border-silver/12 pt-5 min-w-0">
              {/* Shared Letters */}
              <div className="yz-match-metric yz-match-metric--letters relative overflow-hidden rounded-lg border p-3.5 sm:p-4 flex flex-col justify-start gap-2.5 min-w-0">
                <div className="yz-match-metric__head flex items-baseline justify-between gap-3 w-full min-w-0">
                  <span className="yz-match-metric__label text-[13px] font-medium text-stone leading-snug">
                    {compatCopy.sharedLetters}
                  </span>
                  <span className="yz-match-metric__value font-serif text-xl sm:text-2xl font-semibold text-silver tabular-nums leading-none whitespace-nowrap shrink-0">
                    {sharedLetters.length} / 4
                  </span>
                </div>
                <div className="yz-match-metric__body space-y-1.5 w-full min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[13px] leading-snug">
                    <span className="font-mono tracking-[0.04em] font-medium text-silver/95">
                      {sharedLetters.length > 0 ? sharedLetters.join(' · ') : compatCopy.noneLabel}
                    </span>
                  </div>
                  <p className="text-[12px] sm:text-[13px] text-stone/90 leading-snug">
                    {compatCopy.sharedLettersHint}
                  </p>
                </div>
              </div>

              {/* Shared Functions */}
              <div className="yz-match-metric yz-match-metric--shared relative overflow-hidden rounded-lg border p-3.5 sm:p-4 flex flex-col justify-start gap-2.5 min-w-0">
                <div className="yz-match-metric__head flex items-baseline justify-between gap-3 w-full min-w-0">
                  <span className="yz-match-metric__label text-[13px] font-medium text-stone leading-snug">
                    {compatCopy.sharedFuncs}
                  </span>
                  <span className="yz-match-metric__value font-serif text-xl sm:text-2xl font-semibold text-silver tabular-nums leading-none whitespace-nowrap shrink-0">
                    {stackMetrics.sharedFunctions.length} / 4
                  </span>
                </div>
                <div className="yz-match-metric__body space-y-1.5 w-full min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[13px] leading-snug">
                    <span className="font-mono tracking-[0.04em] font-medium text-silver/95">
                      {stackMetrics.sharedFunctions.length > 0
                        ? stackMetrics.sharedFunctions.join(' · ')
                        : compatCopy.noneLabel}
                    </span>
                    {stackMetrics.sameSlotShared.length > 0 && (
                      <span className="text-[12px] text-silver/80">
                        · {stackMetrics.sameSlotShared.length}/4 {compatCopy.sameSlotNote}
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] sm:text-[13px] text-stone/90 leading-snug">
                    {compatCopy.sharedFuncsHint}
                  </p>
                </div>
              </div>

              {/* Mirror Functions — Distinct Luminous Sea-Glass Cyan */}
              <div className="yz-match-metric yz-match-metric--mirror relative overflow-hidden rounded-lg border p-3.5 sm:p-4 flex flex-col justify-start gap-2.5 min-w-0">
                <div className="yz-match-metric__head flex items-baseline justify-between gap-3 w-full min-w-0">
                  <span className="yz-match-metric__label inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--color-mirror)] leading-snug">
                    <EditorialIcon name="mirror" size={14} />
                    <span>{compatCopy.mirrorFuncsLabel}</span>
                  </span>
                  <span className="yz-match-metric__value yz-match-metric__value--mirror font-serif text-xl sm:text-2xl font-semibold tabular-nums leading-none whitespace-nowrap shrink-0">
                    {stackMetrics.mirrorPairs.length} / 4
                  </span>
                </div>
                <div className="yz-match-metric__body space-y-1.5 w-full min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[13px] leading-snug">
                    <span className="font-mono tracking-[0.03em] font-medium text-[var(--color-mirror)]">
                      {stackMetrics.mirrorPairs.length > 0
                        ? <MirrorText text={stackMetrics.mirrorPairs.join(' · ')} />
                        : compatCopy.noneLabel}
                    </span>
                    {stackMetrics.mirrorPairs.length > 0 && (
                      <span className="text-[12px] text-[var(--color-mirror)]/85">
                        ·{' '}
                        {stackMetrics.alignedMirrorCount > 0
                          ? `${stackMetrics.alignedMirrorCount}/4 ${compatCopy.alignedSlotNote}`
                          : compatCopy.shiftedSlotNote}
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] sm:text-[13px] text-stone/90 leading-snug">
                    {compatCopy.mirrorFuncsHint}
                  </p>
                </div>
              </div>
            </div>

            {/* Aligned 4-row Cognitive Stack Comparison: Dedicated Mobile Card Rows + Desktop Table */}
            <div className="yz-match-stack-table border-t border-silver/12 pt-5">
              {/* Mobile-first touch stack comparison (< 640px) */}
              <div className="sm:hidden space-y-2.5">
                {stackA.map((fnA, idx) => {
                  const fnB = stackB[idx];
                  const identical = fnA === fnB;
                  const mirrored = isMirrorFunction(fnA, fnB);
                  const relationLabel = identical
                    ? `${compatCopy.relationShared} · ${compatCopy.sameSlotNote}`
                    : mirrored
                    ? compatCopy.relationMirror
                    : compatCopy.relationDifferent;

                  return (
                    <div
                      key={idx}
                      data-stack-slot={idx}
                      className={`yz-stack-mobile-row rounded-xl border p-3.5 space-y-2.5 ${
                        mirrored
                          ? 'yz-stack-mobile-row--mirror'
                          : identical
                          ? 'yz-stack-mobile-row--shared'
                          : 'yz-stack-mobile-row--contrast'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-stone">
                          {copy.profile.roles[idx]}
                        </span>
                        {mirrored ? (
                          <span className="yz-relation-badge yz-relation-badge--mirror">
                            <EditorialIcon name="mirror" size={14} />
                            <span>{relationLabel}</span>
                          </span>
                        ) : identical ? (
                          <span className="yz-relation-badge yz-relation-badge--shared">
                            {relationLabel}
                          </span>
                        ) : (
                          <span className="yz-relation-badge yz-relation-badge--contrast">
                            {relationLabel}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-3 pt-0.5">
                        <div className="min-w-0 flex flex-col items-start gap-1 text-left">
                          <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-stone/75 leading-none">
                            {typeA}
                          </span>
                          <span className="font-serif text-xl font-semibold text-silver leading-none tracking-tight">
                            {fnA}
                          </span>
                          <span className="font-sans text-[12px] text-stone/90 leading-snug break-words">
                            {FUNCTIONS[fnA].name[lang]}
                          </span>
                        </div>

                        <span
                          className={`mt-4 text-xs font-mono px-1 select-none ${
                            mirrored
                              ? 'text-[var(--color-mirror)]'
                              : identical
                              ? 'text-silver'
                              : 'text-muted'
                          }`}
                          aria-hidden="true"
                        >
                          {mirrored ? '↔' : identical ? '=' : '·'}
                        </span>

                        <div className="min-w-0 flex flex-col items-end gap-1 text-right">
                          <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-stone/75 leading-none">
                            {typeB}
                          </span>
                          <span className="font-serif text-xl font-semibold text-silver leading-none tracking-tight">
                            {fnB}
                          </span>
                          <span className="font-sans text-[12px] text-stone/90 leading-snug break-words">
                            {FUNCTIONS[fnB].name[lang]}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop / Tablet 4-column comparison table */}
              <table className="hidden sm:table w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-silver/12 text-[13px] font-medium text-stone">
                    <th className="py-2 pr-3 font-medium">{compatCopy.tableRole}</th>
                    <th className="py-2 px-3 font-medium">{typeA}</th>
                    <th className="py-2 px-3 font-medium">{compatCopy.tableRelation}</th>
                    <th className="py-2 pl-3 font-medium text-right">{typeB}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-silver/10 text-[15px]">
                  {stackA.map((fnA, idx) => {
                    const fnB = stackB[idx];
                    const identical = fnA === fnB;
                    const mirrored = isMirrorFunction(fnA, fnB);
                    const relationLabel = identical
                      ? `${compatCopy.relationShared} · ${compatCopy.sameSlotNote}`
                      : mirrored
                      ? compatCopy.relationMirror
                      : compatCopy.relationDifferent;
                    const rowClass = mirrored
                      ? 'yz-stack-row--mirror'
                      : identical
                      ? 'yz-stack-row--shared'
                      : 'yz-stack-row--contrast';

                    return (
                      <tr key={idx} className={rowClass}>
                        <td className="py-2.5 pr-3 text-sm text-stone whitespace-nowrap">
                          {copy.profile.roles[idx]}
                        </td>
                        <td className="py-2.5 px-3">
                          {onOpenFunction ? (
                            <button
                              type="button"
                              onClick={() => onOpenFunction(fnA)}
                              className="yz-stack-fn-code min-h-[44px] inline-flex items-baseline gap-2 text-left text-silver hover:text-teal-text hover:underline underline-offset-4 cursor-pointer"
                            >
                              <span className="font-serif text-lg font-medium">{fnA}</span>
                              <span className="text-[13px] text-stone">
                                {FUNCTIONS[fnA].name[lang]}
                              </span>
                            </button>
                          ) : (
                            <span className="yz-stack-fn-code font-serif text-lg font-medium text-silver">{fnA}</span>
                          )}
                        </td>
                        <td className="yz-stack-relation py-2.5 px-3 text-[13px] font-medium whitespace-nowrap">
                          {mirrored ? (
                            <span className="yz-relation-badge yz-relation-badge--mirror">
                              <EditorialIcon name="mirror" size={14} />
                              <span>{relationLabel}</span>
                            </span>
                          ) : identical ? (
                            <span className="yz-relation-badge yz-relation-badge--shared">
                              {relationLabel}
                            </span>
                          ) : (
                            <span className="yz-relation-badge yz-relation-badge--contrast">
                              {relationLabel}
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 pl-3 text-right">
                          {onOpenFunction ? (
                            <button
                              type="button"
                              onClick={() => onOpenFunction(fnB)}
                              className="yz-stack-fn-code min-h-[44px] inline-flex items-baseline justify-end gap-2 text-right text-silver hover:text-teal-text hover:underline underline-offset-4 cursor-pointer"
                            >
                              <span className="text-[13px] text-stone">
                                {FUNCTIONS[fnB].name[lang]}
                              </span>
                              <span className="font-serif text-lg font-medium">{fnB}</span>
                            </button>
                          ) : (
                            <span className="yz-stack-fn-code font-serif text-lg font-medium text-silver">{fnB}</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Dynamic per-pair reasoning behind this score */}
            <div className="border-t border-silver/12 pt-4 space-y-1.5">
              <p className="font-mono text-[12px] tracking-[0.06em] uppercase text-teal-text">
                {compatCopy.pairDynamicHeading} {scorePct}%
              </p>
              <p className="text-[14px] sm:text-[15px] text-stone leading-relaxed">
                <MirrorText text={pairReason} />
              </p>
            </div>

            {/* Four letters interactive dichotomy bar */}
            <div className="space-y-2 border-t border-silver/12 pt-4">
              <div className="yz-match-dimensions grid grid-cols-2 sm:grid-cols-4 auto-rows-fr gap-2 min-w-0">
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
                      className={`h-full min-h-[82px] sm:min-h-[88px] px-2.5 py-2.5 flex flex-col items-center justify-center gap-1.5 text-center border rounded-lg transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text ${
                        isFocused
                          ? 'border-teal-text bg-teal/30 shadow-[0_0_20px_rgba(11,106,137,0.35)]'
                          : 'border-silver/14 bg-ink/45 hover:border-teal-text/45 hover:bg-vellum-elevated/70'
                      }`}
                    >
                      <div className="font-serif text-base sm:text-lg text-silver leading-tight whitespace-nowrap">
                        {lA} / {lB}
                      </div>
                      {aligned ? (
                        <Check
                          className={`w-3.5 h-3.5 ${isFocused ? 'text-teal-text' : 'text-stone'}`}
                          aria-hidden="true"
                        />
                      ) : (
                        <ArrowLeftRight
                          className={`w-3.5 h-3.5 ${isFocused ? 'text-teal-text' : 'text-stone'}`}
                          aria-hidden="true"
                        />
                      )}
                      <div className="text-xs text-stone leading-tight text-center">
                        {aligned ? compatCopy.same : compatCopy.different}
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeAxisIdx !== null && (
                <div className="p-4 border border-silver/15 bg-vellum-elevated/85 backdrop-blur-md rounded-lg text-[14px] sm:text-[15px] text-stone space-y-1.5">
                  {(() => {
                    const lA = typeA[activeAxisIdx] as DichotomyLetter;
                    const lB = typeB[activeAxisIdx] as DichotomyLetter;
                    return (
                      <>
                        <p>
                          <strong className="text-silver font-medium">
                            {typeA} ({lA} · {LETTER_INFO[lA].name[lang]}):
                          </strong>{' '}
                          {LETTER_INFO[lA].desc[lang]}
                        </p>
                        <p>
                          <strong className="text-silver font-medium">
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
          {/* Mirror Pairs: tactile editorial cards with restrained Deep Teal accents */}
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
                    className="yz-golden-pair group relative overflow-hidden p-4 sm:p-5 text-left flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text active:scale-[0.985]"
                  >
                    <div className="relative flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--color-mirror)]">
                        <EditorialIcon name="mirror" size={14} />
                        <span>{compatCopy.goldenBadge}</span>
                      </span>
                      <span className="font-serif text-xl font-semibold text-silver tabular-nums leading-none">
                        {score}%
                      </span>
                    </div>

                    <div className="relative space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <MbtiEmblem
                            code={pair[0]}
                            strokeWidth={1.9}
                            className="w-7 h-7 text-silver/90 shrink-0 transition-transform duration-300 group-hover:scale-105"
                          />
                          <span className="font-serif text-2xl font-medium text-silver leading-none">
                            {pair[0]}
                          </span>
                        </div>

                        <span className="font-serif italic text-xl text-[var(--color-mirror)]/75 shrink-0" aria-hidden="true">
                          ×
                        </span>

                        <div className="flex items-center gap-2 min-w-0 justify-end">
                          <span className="font-serif text-2xl font-medium text-silver leading-none">
                            {pair[1]}
                          </span>
                          <MbtiEmblem
                            code={pair[1]}
                            strokeWidth={1.9}
                            className="w-7 h-7 text-silver/90 shrink-0 transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      </div>

                      <p className="text-[13px] text-stone leading-snug line-clamp-2 sm:truncate">
                        {TYPES[pair[0]].title[lang]} · {TYPES[pair[1]].title[lang]}
                      </p>
                    </div>

                    <div className="relative pt-2.5 border-t border-silver/12 flex items-center justify-between gap-2 text-[12px] text-[var(--color-mirror)]/90 font-mono">
                      <span className="line-clamp-2 sm:truncate">{reason.replace(/\.$/, '')}</span>
                      <EditorialIcon
                        name="external"
                        size={16}
                        className="shrink-0 text-[var(--color-mirror)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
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
            <div className="border-y border-silver/12 divide-y divide-silver/10">
              {COMPATIBILITY_INSIGHT_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] gap-1.5 md:gap-8 items-baseline"
                >
                  <div className="space-y-0.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-teal-text">
                      {card.tag[lang]}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-medium text-silver leading-snug">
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

          {/* Compatibility Rankings */}
          <section className="space-y-4">
            <SectionHeader
              title={`${compatCopy.spectrumTitle} (${typeA})`}
              subtitle={compatCopy.spectrumHint}
              action={
                <select
                  aria-label={compatCopy.sortHigh}
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                  className="min-h-[44px] px-3 py-1.5 bg-vellum-elevated border border-silver/15 rounded-lg text-[13px] text-silver focus-visible:outline-2 focus-visible:outline-teal-text"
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
                    className={`min-h-[44px] px-3.5 py-1.5 text-[13px] font-medium cursor-pointer rounded-md border transition-colors duration-150 ${
                      active
                        ? 'yz-compat-chip--active text-silver border-teal-text/45 font-semibold'
                        : 'border-silver/12 bg-vellum/60 text-stone hover:text-silver hover:border-silver/25'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {rankedItems.length === 0 ? (
              <p className="py-8 text-[15px] text-stone border-y border-silver/12 text-center">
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
                    <div className="border-t border-silver/12 divide-y divide-silver/10">
                      {group.items.map(({ code, pct }) => {
                        const isSelected = code === typeB;
                        const isSelf = code === typeA;
                        const rowLevel = getCompatibilityLevel(pct);
                        const isMirrorPair = pct >= 90;

                        return (
                          <div
                            key={code}
                            className={`yz-match-rank-row min-w-0 min-h-[64px] grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 sm:gap-3 transition-colors ${
                              isSelected
                                ? 'bg-teal/20 ring-1 ring-inset ring-teal-text/45'
                                : 'hover:bg-vellum-elevated/55'
                            }`}
                          >
                            <button
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => onChangeTypeB(code)}
                              className="min-w-0 min-h-[60px] flex items-center gap-2.5 sm:gap-3 w-full text-left py-2.5 px-2.5 sm:px-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text"
                            >
                              <MbtiEmblem code={code} className="w-5 h-5 text-silver/80 shrink-0" />
                              <span className="min-w-0 flex-1 flex flex-col justify-center">
                                <span className="font-serif text-base font-medium leading-tight text-silver">{code}</span>
                                <span className="min-w-0 text-xs text-stone leading-snug truncate">{TYPES[code].title[lang]}</span>
                              </span>
                            </button>
                            <span className="shrink-0 flex flex-col items-end sm:flex-row sm:items-center sm:justify-end gap-0.5 sm:gap-2 text-right whitespace-nowrap">
                              <span className="text-[11px] sm:text-xs text-silver/75 order-2 sm:order-1">
                                {isSelf ? compatCopy.sameType : rowLevel.label[lang]}
                              </span>
                              <span
                                className={`text-xs sm:text-sm font-semibold tabular-nums order-1 sm:order-2 ${
                                  isMirrorPair ? 'text-[var(--color-mirror)]' : 'text-teal-text'
                                }`}
                              >
                                {pct}%
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={() => onSelectType(code)}
                              aria-label={`${code} ${compatCopy.openProfile}`}
                              title={`${code} — ${compatCopy.openProfile}`}
                              className="shrink-0 w-11 min-h-[44px] flex items-center justify-center text-stone hover:text-silver cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text"
                            >
                              <EditorialIcon name="external" size={16} />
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
          <div className="flex flex-wrap items-center justify-between gap-3 py-3 px-4 border border-silver/15 rounded-xl bg-vellum-elevated/80 backdrop-blur-md">
            <div className="text-[15px]">
              <span className="font-serif text-lg text-silver">{activePreview.a}</span>
              <span className="mx-2 text-stone">×</span>
              <span className="font-serif text-lg text-silver">{activePreview.b}</span>
              <span
                className={`mx-2.5 font-semibold tabular-nums ${
                  activePreview.pct >= 90 ? 'text-[var(--color-mirror)]' : 'text-teal-text'
                }`}
              >
                {activePreview.pct}%
              </span>
              <span className="text-[13px] text-stone">— {previewLevel.label[lang]}</span>
            </div>
            <p className="text-[13px] text-stone">{compatCopy.matrixHint}</p>
          </div>

          <p className="px-1 text-[11px] text-stone/75 sm:hidden">Swipe horizontally to see all 16 types →</p>
          <div className="yz-match-matrix w-full max-w-full overflow-x-auto border border-silver/12 rounded-xl bg-vellum/85">
            <table className="w-max min-w-[780px] border-separate border-spacing-0 text-xs tabular-nums">
              <thead>
                <tr>
                  <th className="sticky top-0 left-0 z-30 bg-[#000000] p-1.5 text-left text-xs text-stone border-b border-r border-silver/20">
                    ×
                  </th>
                  {COMPAT_ORDER.map((colCode) => {
                    const isColActive = colCode === typeB;
                    return (
                      <th
                        key={colCode}
                        className={`sticky top-0 z-20 bg-[#000000] p-1.5 font-serif text-xs font-semibold border-b border-silver/12 min-w-[48px] ${
                          isColActive ? 'text-teal-text' : 'text-silver/85'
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
                        className={`sticky left-0 z-10 bg-[#000000] p-1.5 font-serif text-xs font-semibold text-left border-r border-b border-silver/20 min-w-[56px] ${
                          isRowActive ? 'text-teal-text' : 'text-silver/85'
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
                            className="p-0 border-b border-r border-silver/10"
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
                               className="w-11 min-w-[44px] h-11 min-h-[44px] flex items-center justify-center font-medium rounded-md cursor-pointer hover:ring-1 hover:ring-silver/60 focus-visible:outline-2 focus-visible:outline-teal-text"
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

      {/* Methodology Bottom Sheet */}
      <BottomSheet
        open={methodologyOpen}
        onClose={() => setMethodologyOpen(false)}
        title={compatCopy.modelDetailsToggle}
        closeLabel={copy.sheet.close}
      >
        <div className="space-y-6">
          <div className="space-y-3">
            <h3 className="font-serif text-xl font-medium text-silver">
              {compatCopy.dimensionsHeading}
            </h3>
            <div className="space-y-2">
              {COMPATIBILITY_DIMENSIONS.map((dim) => (
                <div
                  key={dim.key}
                  className="p-4 border border-silver/12 bg-vellum rounded-lg space-y-1"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-serif text-lg font-medium text-silver">
                      {dim.name[lang]}
                    </span>
                    <span className="text-[13px] font-medium text-stone tabular-nums">
                      {dim.weight}
                    </span>
                  </div>
                  <p className="text-sm text-stone leading-relaxed">{dim.description[lang]}</p>
                  <p className="text-[13px] text-silver/80 leading-relaxed">
                    {dim.interpretation[lang]}
                  </p>
                </div>
              ))}
            </div>
            <div className="p-4 border border-silver/12 bg-vellum rounded-lg space-y-1.5">
              <p className="text-xs font-mono text-silver/90 break-words leading-relaxed">
                {SCORING_MODEL.formula}
              </p>
              <p className="text-[13px] text-stone leading-relaxed">
                {SCORING_MODEL.note[lang]}
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-serif text-xl font-medium text-silver">
              {compatCopy.levelsHeading}
            </h3>
            <div className="border-t border-silver/12 divide-y divide-silver/10">
              {COMPATIBILITY_LEVELS.map((lvl) => (
                <div
                  key={lvl.label.en}
                  className="py-2.5 flex items-baseline justify-between gap-4"
                >
                  <div className="min-w-0">
                    <span className="text-sm font-medium text-silver">{lvl.label[lang]}</span>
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
            <h3 className="font-serif text-xl font-medium text-silver">
              {compatCopy.principlesHeading}
            </h3>
            <ul className="border-t border-silver/12 divide-y divide-silver/10">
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
