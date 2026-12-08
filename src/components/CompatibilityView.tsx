import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowUpRight,
  ChevronDown,
  Grid3X3,
  Layers,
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

interface CompatibilityViewProps {
  lang: Lang;
  typeA: MbtiCode;
  typeB: MbtiCode;
  userResultCode?: MbtiCode | null;
  onChangeTypeA: (code: MbtiCode) => void;
  onChangeTypeB: (code: MbtiCode) => void;
  onSelectType: (code: MbtiCode) => void;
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
      backgroundColor: 'rgba(217, 155, 67, 0.94)',
      color: '#12110F',
    };
  }
  const normalized = Math.max(0, Math.min(1, (pct - 58) / 40));
  const alpha = 0.06 + normalized * 0.48;
  return {
    backgroundColor: isCrosshair
      ? `rgba(217, 155, 67, ${Math.min(0.62, alpha + 0.12).toFixed(2)})`
      : `rgba(217, 155, 67, ${alpha.toFixed(2)})`,
    color: pct >= 88 ? '#F3EFE6' : '#E2DDD3',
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
  const [showModelDetails, setShowModelDetails] = useState(false);

  const infoA = TYPES[typeA];
  const infoB = TYPES[typeB];
  const scorePct = getCompatibility(typeA, typeB);
  const levelInfo = getCompatibilityLevel(scorePct);
  const specialPairing = getSpecialPairing(typeA, typeB);

  const stackA = useMemo(() => deriveStack(typeA), [typeA]);
  const stackB = useMemo(() => deriveStack(typeB), [typeB]);

  const sharedLetters = PAIRS.filter((_, idx) => typeA[idx] === typeB[idx]).length;
  const sharedFunctions = stackA.filter((fn) => stackB.includes(fn));
  const mirrorBridgeCount = stackA.filter((fnA) =>
    stackB.some((fnB) => isMirrorFunction(fnA, fnB))
  ).length;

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

  const handleSwap = () => {
    onChangeTypeA(typeB);
    onChangeTypeB(typeA);
  };

  const activePreview = hoveredCell ?? { a: typeA, b: typeB, pct: scorePct };
  const previewLevel = getCompatibilityLevel(activePreview.pct);

  return (
    <section className="space-y-9">
      <header className="pb-5 border-b border-[#F3EFE6]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#F3EFE6]">
            {compatCopy.title}
          </h1>
          <p className="text-sm text-[#A8A298] max-w-xl leading-relaxed">
            {compatCopy.subtitle}
          </p>
        </div>

        <div
          role="group"
          aria-label="Compatibility view mode"
          className="grid grid-cols-2 sm:inline-flex items-center w-full sm:w-auto border border-[#F3EFE6]/14 rounded-md bg-[#191714]/85 p-1 gap-1 shrink-0"
        >
          <button
            type="button"
            aria-pressed={mode === 'studio'}
            onClick={() => setMode('studio')}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[36px] px-3 py-1.5 text-xs font-medium tracking-wider uppercase whitespace-nowrap cursor-pointer rounded-[5px] transition-colors duration-150 ${
              mode === 'studio'
                ? 'bg-[#D99B43] text-[#12110F] font-semibold'
                : 'text-[#A8A298] hover:text-[#F3EFE6]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{compatCopy.modeStudio}</span>
          </button>
          <button
            type="button"
            aria-pressed={mode === 'matrix'}
            onClick={() => setMode('matrix')}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[36px] px-3 py-1.5 text-xs font-medium tracking-wider uppercase whitespace-nowrap cursor-pointer rounded-[5px] transition-colors duration-150 ${
              mode === 'matrix'
                ? 'bg-[#D99B43] text-[#12110F] font-semibold'
                : 'text-[#A8A298] hover:text-[#F3EFE6]'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{compatCopy.modeMatrix}</span>
          </button>
        </div>
      </header>

      {/* Interactive Pair Controls */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3.5 items-end">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="compat-type-a"
              className="block text-xs tracking-[0.18em] uppercase text-[#A8A298]"
            >
              {compatCopy.primaryType}
            </label>
            {userResultCode && userResultCode !== typeA && (
              <button
                type="button"
                onClick={() => onChangeTypeA(userResultCode)}
                className="text-xs text-[#D99B43] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                {compatCopy.useMyResult} ({userResultCode})
              </button>
            )}
          </div>
          <select
            id="compat-type-a"
            value={typeA}
            onChange={(e) => onChangeTypeA(e.target.value as MbtiCode)}
            className="w-full min-h-[48px] px-3.5 py-2 bg-[#191714] border border-[#F3EFE6]/15 rounded-md text-[#F3EFE6] font-serif text-lg sm:text-xl focus-visible:outline-2 focus-visible:outline-[#D99B43]"
          >
            {ALL_CODES_ALPHA.map((code) => (
              <option key={code} value={code}>
                {code} — {TYPES[code].title[lang]}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleSwap}
          aria-label={compatCopy.swap}
          className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-2 border border-[#F3EFE6]/15 rounded-md bg-[#191714] text-xs font-medium tracking-wider uppercase text-[#A8A298] hover:text-[#D99B43] hover:border-[#D99B43] transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
          <span>{compatCopy.swap}</span>
        </button>

        <div className="space-y-1.5">
          <label
            htmlFor="compat-type-b"
            className="block text-xs tracking-[0.18em] uppercase text-[#A8A298]"
          >
            {compatCopy.partnerType}
          </label>
          <select
            id="compat-type-b"
            value={typeB}
            onChange={(e) => onChangeTypeB(e.target.value as MbtiCode)}
            className="w-full min-h-[48px] px-3.5 py-2 bg-[#191714] border border-[#F3EFE6]/15 rounded-md text-[#F3EFE6] font-serif text-lg sm:text-xl focus-visible:outline-2 focus-visible:outline-[#D99B43]"
          >
            {ALL_CODES_ALPHA.map((code) => (
              <option key={code} value={code}>
                {code} — {TYPES[code].title[lang]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {mode === 'studio' ? (
        <>
          {/* Live Pair Chemistry Stage */}
          <div className="border-y border-[#F3EFE6]/12 py-6 sm:py-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D99B43]">
                    {levelInfo.label[lang]}
                  </span>
                  {specialPairing && (
                    <span className="px-2 py-0.5 border border-[#D99B43]/50 bg-[#D99B43]/12 rounded text-[11px] font-medium tracking-wider uppercase text-[#D99B43]">
                      {specialPairing.relationship[lang]}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <button
                    type="button"
                    onClick={() => onSelectType(typeA)}
                    className="font-serif text-3xl sm:text-4xl font-medium text-[#F3EFE6] hover:text-[#D99B43] transition-colors cursor-pointer"
                  >
                    {typeA}
                  </button>
                  <span className="text-[#A8A298] font-serif text-2xl">×</span>
                  <button
                    type="button"
                    onClick={() => onSelectType(typeB)}
                    className="font-serif text-3xl sm:text-4xl font-medium text-[#F3EFE6] hover:text-[#D99B43] transition-colors cursor-pointer"
                  >
                    {typeB}
                  </button>
                </div>

                <p className="text-sm text-[#A8A298]">
                  <span className="font-serif italic text-base text-[#F3EFE6]/90">
                    {infoA.title[lang]}
                  </span>
                  <span className="mx-2 text-[#A8A298]/60">&amp;</span>
                  <span className="font-serif italic text-base text-[#F3EFE6]/90">
                    {infoB.title[lang]}
                  </span>
                </p>

                <p className="text-xs text-[#A8A298] leading-relaxed">
                  {levelInfo.description[lang]}
                  {specialPairing ? ` ${specialPairing.reason}` : ''}
                </p>
              </div>

              <div className="sm:text-right shrink-0">
                <div className="font-serif text-5xl sm:text-6xl font-medium text-[#D99B43] leading-none tabular-nums">
                  {scorePct}%
                </div>
                <div className="mt-2.5 flex flex-wrap sm:justify-end gap-x-4 gap-y-1 text-xs">
                  <button
                    type="button"
                    onClick={() => onSelectType(typeA)}
                    className="min-h-[38px] inline-flex items-center gap-1 text-[#A8A298] hover:text-[#D99B43] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    <span>
                      {typeA} {compatCopy.openProfile}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  {typeB !== typeA && (
                    <button
                      type="button"
                      onClick={() => onSelectType(typeB)}
                      className="min-h-[38px] inline-flex items-center gap-1 text-[#A8A298] hover:text-[#D99B43] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      <span>
                        {typeB} {compatCopy.openProfile}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Thin amber compatibility bar */}
            <div className="h-[2px] w-full bg-[#F3EFE6]/12">
              <div
                className="h-[3px] -mt-[0.5px] bg-[#D99B43] transition-all duration-300"
                style={{ width: `${scorePct}%` }}
              />
            </div>

            {/* Cognitive Stack Alignment & Interactive Dichotomy Axes */}
            <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-6 pt-1 items-start">
              <div className="grid grid-cols-3 lg:grid-cols-1 gap-2.5 sm:gap-4">
                <div>
                  <p className="text-[10px] sm:text-[11px] tracking-[0.08em] sm:tracking-[0.16em] uppercase text-[#A8A298]">
                    {compatCopy.sharedLetters}
                  </p>
                  <p className="mt-0.5 font-serif text-xl sm:text-2xl text-[#F3EFE6] tabular-nums">
                    {sharedLetters} / 4
                  </p>
                </div>

                <div>
                  <p className="text-[10px] sm:text-[11px] tracking-[0.08em] sm:tracking-[0.16em] uppercase text-[#A8A298]">
                    {compatCopy.sharedFuncs}
                  </p>
                  <p className="mt-0.5 font-serif text-lg sm:text-2xl text-[#D99B43]">
                    {sharedFunctions.length > 0 ? sharedFunctions.join(' · ') : '0'}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] sm:text-[11px] tracking-[0.08em] sm:tracking-[0.16em] uppercase text-[#A8A298]">
                    {compatCopy.mirrorBridges}
                  </p>
                  <p className="mt-0.5 font-serif text-xl sm:text-2xl text-[#F3EFE6] tabular-nums">
                    {mirrorBridgeCount} / 4
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {/* 4-position cognitive stack comparison */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {stackA.map((fnA, idx) => {
                    const fnB = stackB[idx];
                    const identical = fnA === fnB;
                    const mirrored = isMirrorFunction(fnA, fnB);
                    return (
                      <div
                        key={idx}
                        className={`p-2.5 border rounded-md ${
                          mirrored
                            ? 'border-[#D99B43]/45 bg-[#D99B43]/8'
                            : identical
                            ? 'border-[#F3EFE6]/25 bg-[#191714]/90'
                            : 'border-[#F3EFE6]/12 bg-[#191714]/55'
                        }`}
                      >
                        <div className="text-[10px] tracking-[0.16em] uppercase text-[#A8A298]">
                          {idx + 1}. {copy.profile.roles[idx]}
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 font-serif text-lg">
                          <span
                            title={FUNCTIONS[fnA].name[lang]}
                            className="text-[#F3EFE6] font-medium"
                          >
                            {fnA}
                          </span>
                          <span className="text-xs text-[#D99B43]">
                            {identical ? '=' : mirrored ? '⇄' : '·'}
                          </span>
                          <span
                            title={FUNCTIONS[fnB].name[lang]}
                            className={mirrored || identical ? 'text-[#D99B43] font-medium' : 'text-[#A8A298]'}
                          >
                            {fnB}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Clickable dichotomy axis breakdown */}
                <div className="space-y-2">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#A8A298]">
                    {compatCopy.axisNotes}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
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
                          className={`p-2.5 text-left border rounded-md transition-colors duration-150 cursor-pointer ${
                            isFocused
                              ? 'border-[#D99B43] bg-[#2a2114]'
                              : aligned
                              ? 'border-[#D99B43]/30 bg-[#191714]/85 hover:border-[#D99B43]'
                              : 'border-[#F3EFE6]/12 bg-[#191714]/65 hover:border-[#F3EFE6]/30'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] text-[#A8A298]">
                            <span className="tracking-wider uppercase">{pair}</span>
                            <span className={aligned ? 'text-[#D99B43]' : 'text-[#A8A298]'}>
                              {aligned ? compatCopy.same : compatCopy.different}
                            </span>
                          </div>
                          <div className="mt-1 font-serif text-lg text-[#F3EFE6]">
                            {lA} <span className="text-[#A8A298] text-sm">↔</span> {lB}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {activeAxisIdx !== null && (
                    <div className="p-3 border border-[#D99B43]/30 bg-[#191714]/90 rounded-md text-xs text-[#A8A298] space-y-1.5">
                      {(() => {
                        const lA = typeA[activeAxisIdx] as DichotomyLetter;
                        const lB = typeB[activeAxisIdx] as DichotomyLetter;
                        return (
                          <>
                            <p>
                              <strong className="text-[#F3EFE6] font-medium">
                                {typeA} ({lA} · {LETTER_INFO[lA].name[lang]}):
                              </strong>{' '}
                              {LETTER_INFO[lA].desc[lang]}
                            </p>
                            <p>
                              <strong className="text-[#D99B43] font-medium">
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
            </div>
          </div>

          {/* Interactive 8 Mirror Pairs Strip */}
          <div className="space-y-2.5">
            <p className="text-xs tracking-[0.18em] uppercase text-[#A8A298]">
              {compatCopy.mirrorPairsHeading}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SPECIAL_PAIRINGS.map(({ pair, reason }) => {
                const isPairActive =
                  (pair[0] === typeA && pair[1] === typeB) ||
                  (pair[0] === typeB && pair[1] === typeA);
                return (
                  <button
                    key={`${pair[0]}-${pair[1]}`}
                    type="button"
                    title={reason}
                    aria-pressed={isPairActive}
                    onClick={() => {
                      onChangeTypeA(pair[0]);
                      onChangeTypeB(pair[1]);
                    }}
                    className={`px-3 py-2 text-left border rounded-md transition-colors duration-150 cursor-pointer ${
                      isPairActive
                        ? 'border-[#D99B43] bg-[#2a2114] text-[#D99B43]'
                        : 'border-[#F3EFE6]/12 bg-[#191714]/75 text-[#F3EFE6] hover:border-[#D99B43]/70'
                    }`}
                  >
                    <div className="font-serif text-base font-medium">
                      {pair[0]} × {pair[1]}
                    </div>
                    <div className="text-[11px] text-[#A8A298] truncate">{reason}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Spectrum List */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#F3EFE6]">
                  {compatCopy.spectrumTitle} ({typeA})
                </h2>
                <p className="text-xs text-[#A8A298] mt-0.5">{compatCopy.spectrumHint}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Sort compatibility list"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                  className="min-h-[36px] px-2.5 py-1 bg-[#191714] border border-[#F3EFE6]/15 rounded-md text-xs text-[#F3EFE6] focus-visible:outline-2 focus-visible:outline-[#D99B43]"
                >
                  <option value="high">{compatCopy.sortHigh}</option>
                  <option value="low">{compatCopy.sortLow}</option>
                  <option value="alpha">{compatCopy.sortGroup}</option>
                </select>
              </div>
            </div>

            <div
              role="group"
              aria-label="Compatibility filter"
              className="inline-flex flex-wrap items-center w-full sm:w-auto border border-[#F3EFE6]/14 rounded-md bg-[#191714]/85 p-1 gap-1"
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
                    className={`min-h-[38px] sm:min-h-[34px] px-2.5 py-1 text-xs font-medium whitespace-nowrap cursor-pointer rounded-[5px] transition-colors duration-150 ${
                      active
                        ? 'bg-[#D99B43] text-[#12110F] font-semibold'
                        : 'text-[#A8A298] hover:text-[#F3EFE6]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {rankedItems.length === 0 ? (
              <p className="py-8 text-sm text-[#A8A298] border-y border-[#F3EFE6]/12 text-center">
                {compatCopy.noMatches}
              </p>
            ) : (
              <div className="border-t border-[#F3EFE6]/12">
                {rankedItems.map(({ code, pct }) => {
                  const isSelected = code === typeB;
                  const isSelf = code === typeA;
                  const rowLevel = getCompatibilityLevel(pct);
                  const mirrorInfo = getSpecialPairing(typeA, code);

                  return (
                    <div
                      key={code}
                      className={`grid grid-cols-[minmax(0,1fr)_auto] items-center border-b border-[#F3EFE6]/12 transition-colors ${
                        isSelected ? 'bg-[#D99B43]/10' : 'hover:bg-[#191714]/70'
                      }`}
                    >
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onChangeTypeB(code)}
                        className="grid grid-cols-[3.4rem_minmax(0,1fr)_2.8rem] sm:grid-cols-[3.6rem_minmax(0,1fr)_3rem] items-center gap-2.5 sm:gap-3 w-full text-left py-3 px-1.5 sm:px-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D99B43]"
                      >
                        <b className="font-serif text-lg font-semibold tracking-wider text-[#F3EFE6]">
                          {code}
                        </b>
                        <span className="block min-w-0">
                          <span className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 min-w-0">
                            <small className="block text-xs text-[#F3EFE6]/85 sm:text-[#A8A298] truncate">
                              {TYPES[code].title[lang]}
                            </small>
                            <span className="text-[10px] tracking-wider uppercase text-[#D99B43]/85 shrink-0 truncate">
                              {isSelf
                                ? compatCopy.sameType
                                : mirrorInfo
                                ? `${mirrorInfo.relationship[lang]} · ${rowLevel.label[lang]}`
                                : rowLevel.label[lang]}
                            </span>
                          </span>
                          <span className="block h-px bg-[#F3EFE6]/12 mt-2">
                            <i
                              className="block h-[2px] -mt-[0.5px] bg-[#D99B43]"
                              style={{ width: `${pct}%` }}
                            />
                          </span>
                        </span>
                        <em className="not-italic text-right text-sm text-[#D99B43] tabular-nums">
                          {pct}%
                        </em>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectType(code)}
                        aria-label={`${code} ${compatCopy.openProfile}`}
                        title={`${code} — ${compatCopy.openProfile}`}
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#A8A298] hover:text-[#D99B43] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D99B43]"
                      >
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      ) : (
        /* Interactive 16x16 Matrix Mode */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 py-3 px-4 border border-[#F3EFE6]/14 rounded-md bg-[#191714]/85">
            <div className="text-sm">
              <span className="font-serif text-lg text-[#F3EFE6]">{activePreview.a}</span>
              <span className="mx-2 text-[#A8A298]">×</span>
              <span className="font-serif text-lg text-[#F3EFE6]">{activePreview.b}</span>
              <span className="mx-2.5 text-[#D99B43] font-semibold tabular-nums">
                {activePreview.pct}%
              </span>
              <span className="text-xs text-[#A8A298]">
                — {previewLevel.label[lang]}
              </span>
            </div>
            <p className="text-xs text-[#A8A298]">{compatCopy.matrixHint}</p>
          </div>

          <div className="overflow-x-auto border border-[#F3EFE6]/12 rounded-md bg-[#191714]/60">
            <table className="w-full border-collapse text-[11px] tabular-nums">
              <thead>
                <tr>
                  <th className="sticky left-0 z-10 bg-[#191714] p-1.5 text-left text-[10px] tracking-wider uppercase text-[#A8A298] border-b border-r border-[#F3EFE6]/12">
                    ×
                  </th>
                  {COMPAT_ORDER.map((colCode) => {
                    const isColActive = colCode === typeB;
                    return (
                      <th
                        key={colCode}
                        className={`p-1.5 font-serif text-xs font-semibold border-b border-[#F3EFE6]/12 min-w-[42px] sm:min-w-[38px] ${
                          isColActive ? 'text-[#D99B43]' : 'text-[#F3EFE6]/85'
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
                        className={`sticky left-0 z-10 bg-[#191714] p-1.5 font-serif text-xs font-semibold text-left border-r border-b border-[#F3EFE6]/12 shadow-[4px_0_10px_rgba(18,17,15,0.6)] ${
                          isRowActive ? 'text-[#D99B43]' : 'text-[#F3EFE6]/85'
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
                            className="p-0 border-b border-r border-[#F3EFE6]/8"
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
                              className="w-full h-10 sm:h-8 flex items-center justify-center font-medium cursor-pointer hover:ring-1 hover:ring-[#D99B43] focus-visible:outline-2 focus-visible:outline-[#D99B43]"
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
        </div>
      )}

      {/* Collapsible Cognitive Model Architecture, Dimensions, Levels & Design Principles */}
      <div className="pt-4 border-t border-[#F3EFE6]/12 space-y-4">
        <button
          type="button"
          aria-expanded={showModelDetails}
          onClick={() => setShowModelDetails((prev) => !prev)}
          className="w-full flex items-center justify-between gap-3 py-2 text-left text-xs tracking-[0.16em] uppercase text-[#A8A298] hover:text-[#D99B43] transition-colors cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#D99B43]" aria-hidden="true" />
            <span>{compatCopy.modelDetailsToggle}</span>
          </span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              showModelDetails ? 'rotate-180 text-[#D99B43]' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {showModelDetails && (
          <div className="space-y-8 pb-2">
            {/* Dimensions & Scoring Architecture */}
            <div className="space-y-3">
              <h3 className="font-serif text-xl font-medium text-[#F3EFE6]">
                {compatCopy.dimensionsHeading}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {COMPATIBILITY_DIMENSIONS.map((dim) => (
                  <div
                    key={dim.key}
                    className="p-4 border border-[#F3EFE6]/12 bg-[#191714]/70 rounded-md space-y-1.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-serif text-lg font-medium text-[#F3EFE6]">
                        {dim.name[lang]}
                      </span>
                      <span className="text-xs font-semibold text-[#D99B43] tabular-nums">
                        {dim.weight}
                      </span>
                    </div>
                    <p className="text-xs text-[#A8A298] leading-relaxed">
                      {dim.description[lang]}
                    </p>
                    <p className="text-[11px] text-[#F3EFE6]/75 leading-relaxed">
                      {dim.interpretation[lang]}
                    </p>
                  </div>
                ))}
              </div>
              <div className="p-3.5 border border-[#F3EFE6]/10 bg-[#191714]/50 rounded-md space-y-1.5">
                <p className="text-xs font-mono text-[#D99B43] break-words leading-relaxed">
                  {SCORING_MODEL.formula}
                </p>
                <p className="text-xs text-[#A8A298] leading-relaxed">
                  {SCORING_MODEL.note[lang]}
                </p>
              </div>
            </div>

            {/* Compatibility Levels & Design Principles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <h3 className="font-serif text-xl font-medium text-[#F3EFE6]">
                  {compatCopy.levelsHeading}
                </h3>
                <div className="border-t border-[#F3EFE6]/12">
                  {COMPATIBILITY_LEVELS.map((lvl) => (
                    <div
                      key={lvl.label.en}
                      className="py-2.5 border-b border-[#F3EFE6]/10 flex items-baseline justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <span className="text-sm font-medium text-[#F3EFE6]">
                          {lvl.label[lang]}
                        </span>
                        <p className="text-xs text-[#A8A298]">{lvl.description[lang]}</p>
                      </div>
                      <span className="text-xs text-[#D99B43] tabular-nums shrink-0">
                        {lvl.min}–{lvl.max}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-serif text-xl font-medium text-[#F3EFE6]">
                  {compatCopy.principlesHeading}
                </h3>
                <ul className="border-t border-[#F3EFE6]/12 divide-y divide-[#F3EFE6]/10">
                  {DESIGN_PRINCIPLES.map((principle, idx) => (
                    <li key={idx} className="py-2.5 text-xs text-[#A8A298] leading-relaxed">
                      {principle[lang]}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
