import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowUpRight,
  Grid3X3,
  Info,
  Sparkles,
} from 'lucide-react';
import {
  COMPAT_MATRIX,
  COMPAT_ORDER,
  COMPATIBILITY_DIMENSIONS,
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

function getMatrixCellStyle(pct: number, isSelected: boolean, isCrosshair: boolean) {
  if (isSelected) {
    return {
      backgroundColor: 'var(--color-amber-gold)',
      color: 'var(--color-ink)',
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
              <ArrowLeftRight className="w-4 h-4 shrink-0" aria-hidden="true" />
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
          <div className="yz-match-result compatibility-hero relative isolate overflow-hidden rounded-2xl border border-ivory/12 px-5 py-6 sm:px-8 sm:py-8 space-y-7">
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
                {typeA} · {compatCopy.openProfile}<ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              {typeB !== typeA && (
                <button type="button" onClick={() => onSelectType(typeB)} className="min-h-[40px] inline-flex items-center gap-1 text-[12px] font-medium text-stone hover:text-ivory underline underline-offset-4 cursor-pointer whitespace-nowrap">
                  {typeB} · {compatCopy.openProfile}<ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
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
                      ? compatCopy.relationShared
                      : mirrored
                      ? compatCopy.relationMirror
                      : compatCopy.relationDifferent;

                    return (
                      <tr key={idx}>
                        <td className="py-2.5 pr-3 text-[13px] sm:text-sm text-stone whitespace-nowrap">
                          {copy.profile.roles[idx]}
                        </td>
                        <td className="py-2.5 px-3">
                          {onOpenFunction ? (
                            <button
                              type="button"
                              onClick={() => onOpenFunction(fnA)}
                              className="min-h-[44px] inline-flex items-baseline gap-2 text-left text-ivory hover:underline underline-offset-4 cursor-pointer"
                            >
                              <span className="font-serif text-lg font-medium">{fnA}</span>
                              <span className="hidden sm:inline text-[13px] text-stone">
                                {FUNCTIONS[fnA].name[lang]}
                              </span>
                            </button>
                          ) : (
                            <span className="font-serif text-lg font-medium text-ivory">{fnA}</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-[13px] text-stone whitespace-nowrap">
                          {relationLabel}
                        </td>
                        <td className="py-2.5 pl-3 text-right">
                          {onOpenFunction ? (
                            <button
                              type="button"
                              onClick={() => onOpenFunction(fnB)}
                              className="min-h-[44px] inline-flex items-baseline justify-end gap-2 text-right text-ivory hover:underline underline-offset-4 cursor-pointer"
                            >
                              <span className="hidden sm:inline text-[13px] text-stone">
                                {FUNCTIONS[fnB].name[lang]}
                              </span>
                              <span className="font-serif text-lg font-medium">{fnB}</span>
                            </button>
                          ) : (
                            <span className="font-serif text-lg font-medium text-ivory">{fnB}</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Four letters in one compact row */}
            <div className="space-y-2 border-t border-ivory/12 pt-4">
              <div className="yz-match-dimensions grid grid-cols-4 gap-2">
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
                      <div className="font-serif text-base sm:text-lg text-ivory leading-tight">
                        {lA} ↔ {lB}
                      </div>
                      <div className="text-xs text-stone mt-0.5 leading-tight break-words">
                        {aligned ? compatCopy.same : compatCopy.different}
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
          {/* Mirror Pairs: compact row of chips */}
          <section className="space-y-4">
            <SectionHeader title={compatCopy.mirrorPairsHeading} />
            <div className="flex flex-wrap gap-2">
              {SPECIAL_PAIRINGS.map(({ pair, reason }) => {
                const isPairActive =
                  (pair[0] === typeA && pair[1] === typeB) ||
                  (pair[0] === typeB && pair[1] === typeA);
                return (
                  <Chip
                    key={`${pair[0]}-${pair[1]}`}
                    interactive
                    tone={isPairActive ? 'amber' : 'default'}
                    aria-pressed={isPairActive}
                    title={reason}
                    onClick={() => {
                      onChangeTypeA(pair[0]);
                      onChangeTypeB(pair[1]);
                    }}
                  >
                    <span className="font-serif text-base font-medium">
                      {pair[0]} × {pair[1]}
                    </span>
                  </Chip>
                );
              })}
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
              className="yz-match-filters inline-flex flex-wrap items-center w-full sm:w-auto border border-ivory/15 rounded-lg bg-vellum p-1 gap-1"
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
                            className={`yz-match-rank-row min-h-[56px] grid grid-cols-[minmax(0,1fr)_auto] items-center transition-colors ${
                              isSelected
                                ? 'bg-amber-gold/10 border-l-2 border-l-amber-gold'
                                : 'hover:bg-vellum-elevated/60'
                            }`}
                          >
                            <button
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => onChangeTypeB(code)}
                              className="min-h-[56px] flex items-center justify-between gap-2.5 sm:gap-3 w-full text-left py-2 px-2 sm:px-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
                            >
                              <span className="flex items-baseline gap-2 sm:gap-3 min-w-0">
                                <span className="inline-flex items-center gap-1.5 sm:gap-2 font-serif text-lg font-semibold text-ivory shrink-0">
                                  <MbtiEmblem
                                    code={code}
                                    className="w-4 h-4 text-ivory/80 shrink-0"
                                  />
                                  <span>{code}</span>
                                </span>
                                <span className="min-w-0 text-sm sm:text-[15px] text-stone leading-snug break-words">
                                  {TYPES[code].title[lang]}
                                </span>
                              </span>

                              <span className="w-28 sm:w-40 shrink-0 min-w-0 flex items-baseline justify-end gap-2 sm:gap-3 text-right">
                                <span className="text-xs sm:text-[13px] text-ivory/85 truncate">
                                  {isSelf ? compatCopy.sameType : rowLevel.label[lang]}
                                </span>
                                <span className="text-xs sm:text-sm font-semibold text-amber-gold tabular-nums shrink-0 [text-shadow:0_0_14px_color-mix(in_srgb,var(--color-amber-gold)_55%,transparent)]">
                                  {pct}%
                                </span>
                              </span>
                            </button>

                            <button
                              type="button"
                              onClick={() => onSelectType(code)}
                              aria-label={`${code} ${compatCopy.openProfile}`}
                              title={`${code} — ${compatCopy.openProfile}`}
                              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-stone hover:text-ivory cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
                            >
                              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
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
