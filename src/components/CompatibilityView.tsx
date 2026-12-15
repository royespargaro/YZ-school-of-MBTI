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
import { MbtiEmblem } from './MbtiEmblem';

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
      <header className="pb-5 border-b border-ivory/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-serif text-[clamp(1.85rem,3.6vw,2.5rem)] font-medium text-ivory leading-tight">
            {compatCopy.title}
          </h1>
          <p className="text-[15px] text-stone max-w-xl leading-relaxed">
            {compatCopy.subtitle}
          </p>
        </div>

        <div
          role="group"
          aria-label="Compatibility view mode"
          className="grid grid-cols-2 sm:inline-flex items-center w-full sm:w-auto border border-ivory/14 rounded-md bg-vellum/85 p-1 gap-1 shrink-0"
        >
          <button
            type="button"
            aria-pressed={mode === 'studio'}
            onClick={() => setMode('studio')}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-3 py-1.5 text-xs font-medium tracking-wider uppercase whitespace-nowrap cursor-pointer rounded-[5px] transition-colors duration-150 ${
              mode === 'studio'
                ? 'bg-gradient-to-r from-amber-gold to-amber-gold/85 text-ink font-semibold'
                : 'text-stone hover:text-ivory'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{compatCopy.modeStudio}</span>
          </button>
          <button
            type="button"
            aria-pressed={mode === 'matrix'}
            onClick={() => setMode('matrix')}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-3 py-1.5 text-xs font-medium tracking-wider uppercase whitespace-nowrap cursor-pointer rounded-[5px] transition-colors duration-150 ${
              mode === 'matrix'
                ? 'bg-gradient-to-r from-amber-gold to-amber-gold/85 text-ink font-semibold'
                : 'text-stone hover:text-ivory'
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
              className="block text-xs tracking-[0.18em] uppercase text-stone"
            >
              {compatCopy.primaryType}
            </label>
            {userResultCode && userResultCode !== typeA && (
              <button
                type="button"
                onClick={() => onChangeTypeA(userResultCode)}
                className="min-h-[44px] inline-flex items-center text-xs text-amber-gold hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                {compatCopy.useMyResult} ({userResultCode})
              </button>
            )}
          </div>
          <select
            id="compat-type-a"
            value={typeA}
            onChange={(e) => onChangeTypeA(e.target.value as MbtiCode)}
            className="w-full min-h-[48px] px-3.5 py-2 bg-vellum border border-ivory/15 rounded-md text-ivory font-serif text-lg sm:text-xl focus-visible:outline-2 focus-visible:outline-amber-gold"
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
          className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-2 border border-ivory/15 rounded-md bg-gradient-to-b from-vellum-elevated/80 to-vellum text-xs font-medium tracking-wider uppercase text-stone hover:text-amber-gold hover:border-amber-gold transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
          <span>{compatCopy.swap}</span>
        </button>

        <div className="space-y-1.5">
          <label
            htmlFor="compat-type-b"
            className="block text-xs tracking-[0.18em] uppercase text-stone"
          >
            {compatCopy.partnerType}
          </label>
          <select
            id="compat-type-b"
            value={typeB}
            onChange={(e) => onChangeTypeB(e.target.value as MbtiCode)}
            className="w-full min-h-[48px] px-3.5 py-2 bg-vellum border border-ivory/15 rounded-md text-ivory font-serif text-lg sm:text-xl focus-visible:outline-2 focus-visible:outline-amber-gold"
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
          <div className="relative overflow-hidden rounded-xl border border-ivory/12 bg-gradient-to-b from-vellum-elevated/85 via-vellum/80 to-ink/90 p-5 sm:p-7 space-y-6">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-gold/55 to-transparent" />
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-gold">
                    {levelInfo.label[lang]}
                  </span>
                  {specialPairing && (
                    <span className="text-xs font-medium tracking-wider uppercase text-amber-gold/90">
                      · {specialPairing.relationship[lang]}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <button
                    type="button"
                    onClick={() => onSelectType(typeA)}
                    className="min-h-[44px] inline-flex items-center gap-2 font-serif text-3xl sm:text-4xl font-medium text-ivory hover:text-amber-gold transition-colors cursor-pointer"
                  >
                    <MbtiEmblem code={typeA} className="w-8 h-8 sm:w-9 sm:h-9 text-amber-gold shrink-0" />
                    <span>{typeA}</span>
                  </button>
                  <span className="text-stone font-serif text-2xl">×</span>
                  <button
                    type="button"
                    onClick={() => onSelectType(typeB)}
                    className="min-h-[44px] inline-flex items-center gap-2 font-serif text-3xl sm:text-4xl font-medium text-ivory hover:text-amber-gold transition-colors cursor-pointer"
                  >
                    <MbtiEmblem code={typeB} className="w-8 h-8 sm:w-9 sm:h-9 text-amber-gold shrink-0" />
                    <span>{typeB}</span>
                  </button>
                </div>

                <p className="text-[15px] text-stone">
                  <span className="font-serif italic text-lg text-ivory/90">
                    {infoA.title[lang]}
                  </span>
                  <span className="mx-2 text-stone/60">&amp;</span>
                  <span className="font-serif italic text-lg text-ivory/90">
                    {infoB.title[lang]}
                  </span>
                </p>

                <p className="text-sm text-stone leading-relaxed">
                  {levelInfo.description[lang]}
                  {specialPairing ? ` ${specialPairing.reason}` : ''}
                </p>
              </div>

              <div className="sm:text-right shrink-0">
                <div className="font-serif text-5xl sm:text-6xl font-medium text-amber-gold leading-none tabular-nums">
                  {scorePct}%
                </div>
                <div className="mt-2.5 flex flex-wrap sm:justify-end gap-x-4 gap-y-1 text-xs">
                  <button
                    type="button"
                    onClick={() => onSelectType(typeA)}
                    className="min-h-[44px] inline-flex items-center gap-1 text-stone hover:text-amber-gold underline underline-offset-4 cursor-pointer whitespace-nowrap"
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
                      className="min-h-[44px] inline-flex items-center gap-1 text-stone hover:text-amber-gold underline underline-offset-4 cursor-pointer whitespace-nowrap"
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
            <div className="h-[3px] w-full rounded-full bg-ivory/12 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-gold/75 to-amber-gold transition-all duration-300"
                style={{ width: `${scorePct}%` }}
              />
            </div>

            {/* Cognitive Stack Alignment & Interactive Dichotomy Axes */}
            <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-6 pt-1 items-start">
              <div className="grid grid-cols-3 lg:grid-cols-1 gap-2.5 sm:gap-4">
                <div>
                  <p className="text-xs tracking-[0.12em] uppercase text-stone">
                    {compatCopy.sharedLetters}
                  </p>
                  <p className="mt-0.5 font-serif text-xl sm:text-2xl text-ivory tabular-nums">
                    {sharedLetters} / 4
                  </p>
                </div>

                <div>
                  <p className="text-xs tracking-[0.12em] uppercase text-stone">
                    {compatCopy.sharedFuncs}
                  </p>
                  <p className="mt-0.5 font-serif text-lg sm:text-2xl text-amber-gold">
                    {sharedFunctions.length > 0 ? sharedFunctions.join(' · ') : '0'}
                  </p>
                </div>

                <div>
                  <p className="text-xs tracking-[0.12em] uppercase text-stone">
                    {compatCopy.mirrorBridges}
                  </p>
                  <p className="mt-0.5 font-serif text-xl sm:text-2xl text-ivory tabular-nums">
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
                        className={`p-3 border rounded-md ${
                          mirrored
                            ? 'border-amber-gold/45 bg-gradient-to-b from-amber-gold/14 to-amber-gold/5'
                            : identical
                            ? 'border-ivory/25 bg-gradient-to-b from-vellum-elevated to-vellum'
                            : 'border-ivory/12 bg-vellum/60'
                        }`}
                      >
                        <div className="text-xs tracking-[0.12em] uppercase text-stone">
                          {idx + 1}. {copy.profile.roles[idx]}
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 font-serif text-xl">
                          <span
                            title={FUNCTIONS[fnA].name[lang]}
                            className="text-ivory font-medium"
                          >
                            {fnA}
                          </span>
                          <span className="text-xs text-amber-gold">
                            {identical ? '=' : mirrored ? '⇄' : '·'}
                          </span>
                          <span
                            title={FUNCTIONS[fnB].name[lang]}
                            className={mirrored || identical ? 'text-amber-gold font-medium' : 'text-stone'}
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
                  <p className="text-xs tracking-[0.16em] uppercase text-stone">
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
                          className={`min-h-[44px] p-3 text-left border rounded-md transition-colors duration-150 cursor-pointer ${
                            isFocused
                              ? 'border-amber-gold bg-gradient-to-b from-amber-gold/18 to-vellum'
                              : aligned
                              ? 'border-amber-gold/30 bg-vellum/85 hover:border-amber-gold'
                              : 'border-ivory/12 bg-vellum/65 hover:border-ivory/30'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs text-stone">
                            <span className="tracking-wider uppercase">{pair}</span>
                            <span className={aligned ? 'text-amber-gold' : 'text-stone'}>
                              {aligned ? compatCopy.same : compatCopy.different}
                            </span>
                          </div>
                          <div className="mt-1 font-serif text-lg text-ivory">
                            {lA} <span className="text-stone text-sm">↔</span> {lB}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {activeAxisIdx !== null && (
                    <div className="p-3.5 border border-amber-gold/30 bg-vellum/90 rounded-md text-sm text-stone space-y-1.5">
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
                              <strong className="text-amber-gold font-medium">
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
            <p className="text-xs tracking-[0.18em] uppercase text-stone">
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
                    className={`min-h-[44px] px-3 py-2.5 text-left border rounded-md transition-colors duration-150 cursor-pointer ${
                      isPairActive
                        ? 'border-amber-gold bg-gradient-to-b from-amber-gold/18 to-vellum text-amber-gold'
                        : 'border-ivory/12 bg-gradient-to-b from-vellum-elevated/60 to-vellum/85 text-ivory hover:border-amber-gold/70'
                    }`}
                  >
                    <div className="font-serif text-lg font-medium">
                      {pair[0]} × {pair[1]}
                    </div>
                    <div className="text-xs text-stone truncate">{reason}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Spectrum List */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl font-medium text-ivory">
                  {compatCopy.spectrumTitle} ({typeA})
                </h2>
                <p className="text-xs sm:text-sm text-stone mt-0.5">{compatCopy.spectrumHint}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Sort compatibility list"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                  className="min-h-[44px] sm:min-h-[38px] px-3 py-1 bg-vellum border border-ivory/15 rounded-md text-xs text-ivory focus-visible:outline-2 focus-visible:outline-amber-gold"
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
              className="inline-flex flex-wrap items-center w-full sm:w-auto border border-ivory/14 rounded-md bg-vellum/85 p-1 gap-1"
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
                    className={`min-h-[44px] sm:min-h-[36px] px-2.5 py-1 text-xs font-medium whitespace-nowrap cursor-pointer rounded-[5px] transition-colors duration-150 ${
                      active
                        ? 'bg-gradient-to-r from-amber-gold to-amber-gold/85 text-ink font-semibold'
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
              <div className="border-t border-ivory/12">
                {rankedItems.map(({ code, pct }) => {
                  const isSelected = code === typeB;
                  const isSelf = code === typeA;
                  const rowLevel = getCompatibilityLevel(pct);
                  const mirrorInfo = getSpecialPairing(typeA, code);

                  return (
                    <div
                      key={code}
                      className={`grid grid-cols-[minmax(0,1fr)_auto] items-center border-b border-ivory/12 transition-colors ${
                        isSelected
                          ? 'bg-gradient-to-r from-amber-gold/12 to-transparent'
                          : 'hover:bg-vellum/70'
                      }`}
                    >
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onChangeTypeB(code)}
                        className="min-h-[48px] grid grid-cols-[5rem_minmax(0,1fr)_2.8rem] sm:grid-cols-[5.5rem_minmax(0,1fr)_3rem] items-center gap-2.5 sm:gap-3 w-full text-left py-3 px-1.5 sm:px-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
                      >
                        <b className="inline-flex items-center gap-1.5 font-serif text-lg font-semibold tracking-wider text-ivory">
                          <MbtiEmblem code={code} className="w-5 h-5 text-amber-gold/85 shrink-0" />
                          <span>{code}</span>
                        </b>
                        <span className="block min-w-0">
                          <span className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 min-w-0">
                            <small className="block text-xs sm:text-sm text-ivory/85 sm:text-stone truncate">
                              {TYPES[code].title[lang]}
                            </small>
                            <span className="text-xs tracking-wider uppercase text-amber-gold/85 shrink-0 truncate">
                              {isSelf
                                ? compatCopy.sameType
                                : mirrorInfo
                                ? `${mirrorInfo.relationship[lang]} · ${rowLevel.label[lang]}`
                                : rowLevel.label[lang]}
                            </span>
                          </span>
                          <span className="block h-[2px] bg-ivory/12 mt-2 rounded-full overflow-hidden">
                            <i
                              className="block h-full bg-gradient-to-r from-amber-gold/75 to-amber-gold"
                              style={{ width: `${pct}%` }}
                            />
                          </span>
                        </span>
                        <em className="not-italic text-right text-sm text-amber-gold tabular-nums">
                          {pct}%
                        </em>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectType(code)}
                        aria-label={`${code} ${compatCopy.openProfile}`}
                        title={`${code} — ${compatCopy.openProfile}`}
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center text-stone hover:text-amber-gold cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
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
          <div className="flex flex-wrap items-center justify-between gap-3 py-3 px-4 border border-ivory/14 rounded-md bg-vellum/85">
            <div className="text-sm">
              <span className="font-serif text-lg text-ivory">{activePreview.a}</span>
              <span className="mx-2 text-stone">×</span>
              <span className="font-serif text-lg text-ivory">{activePreview.b}</span>
              <span className="mx-2.5 text-amber-gold font-semibold tabular-nums">
                {activePreview.pct}%
              </span>
              <span className="text-xs text-stone">— {previewLevel.label[lang]}</span>
            </div>
            <p className="text-xs text-stone">{compatCopy.matrixHint}</p>
          </div>

          <div className="overflow-x-auto border border-ivory/12 rounded-md bg-vellum/60">
            <table className="w-full border-collapse text-xs tabular-nums">
              <thead>
                <tr>
                  <th className="sticky left-0 z-10 bg-vellum p-1.5 text-left text-xs tracking-wider uppercase text-stone border-b border-r border-ivory/12">
                    ×
                  </th>
                  {COMPAT_ORDER.map((colCode) => {
                    const isColActive = colCode === typeB;
                    return (
                      <th
                        key={colCode}
                        className={`p-1.5 font-serif text-xs font-semibold border-b border-ivory/12 min-w-[42px] sm:min-w-[38px] ${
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
                        className={`sticky left-0 z-10 bg-vellum p-1.5 font-serif text-xs font-semibold text-left border-r border-b border-ivory/12 shadow-lg ${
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
                            className="p-0 border-b border-r border-ivory/8"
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
                              className="w-full h-11 sm:h-8 flex items-center justify-center font-medium cursor-pointer hover:ring-1 hover:ring-amber-gold focus-visible:outline-2 focus-visible:outline-amber-gold"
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
      <div className="pt-4 border-t border-ivory/12 space-y-4">
        <button
          type="button"
          aria-expanded={showModelDetails}
          onClick={() => setShowModelDetails((prev) => !prev)}
          className="min-h-[44px] w-full flex items-center justify-between gap-3 py-2 text-left text-xs tracking-[0.16em] uppercase text-stone hover:text-amber-gold transition-colors cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-gold" aria-hidden="true" />
            <span>{compatCopy.modelDetailsToggle}</span>
          </span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              showModelDetails ? 'rotate-180 text-amber-gold' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {showModelDetails && (
          <div className="space-y-8 pb-2">
            {/* Dimensions & Scoring Architecture */}
            <div className="space-y-3">
              <h3 className="font-serif text-2xl font-medium text-ivory">
                {compatCopy.dimensionsHeading}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {COMPATIBILITY_DIMENSIONS.map((dim) => (
                  <div
                    key={dim.key}
                    className="p-4 border border-ivory/12 bg-gradient-to-b from-vellum-elevated/70 to-vellum/85 rounded-md space-y-1.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-serif text-lg font-medium text-ivory">
                        {dim.name[lang]}
                      </span>
                      <span className="text-xs font-semibold text-amber-gold tabular-nums">
                        {dim.weight}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-stone leading-relaxed">
                      {dim.description[lang]}
                    </p>
                    <p className="text-xs text-ivory/75 leading-relaxed">
                      {dim.interpretation[lang]}
                    </p>
                  </div>
                ))}
              </div>
              <div className="p-3.5 border border-ivory/10 bg-vellum/60 rounded-md space-y-1.5">
                <p className="text-xs font-mono text-amber-gold break-words leading-relaxed">
                  {SCORING_MODEL.formula}
                </p>
                <p className="text-xs sm:text-sm text-stone leading-relaxed">
                  {SCORING_MODEL.note[lang]}
                </p>
              </div>
            </div>

            {/* Compatibility Levels & Design Principles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <h3 className="font-serif text-2xl font-medium text-ivory">
                  {compatCopy.levelsHeading}
                </h3>
                <div className="border-t border-ivory/12">
                  {COMPATIBILITY_LEVELS.map((lvl) => (
                    <div
                      key={lvl.label.en}
                      className="py-2.5 border-b border-ivory/10 flex items-baseline justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <span className="text-sm font-medium text-ivory">{lvl.label[lang]}</span>
                        <p className="text-xs text-stone">{lvl.description[lang]}</p>
                      </div>
                      <span className="text-xs text-amber-gold tabular-nums shrink-0">
                        {lvl.min}–{lvl.max}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-serif text-2xl font-medium text-ivory">
                  {compatCopy.principlesHeading}
                </h3>
                <ul className="border-t border-ivory/12 divide-y divide-ivory/10">
                  {DESIGN_PRINCIPLES.map((principle, idx) => (
                    <li key={idx} className="py-2.5 text-xs sm:text-sm text-stone leading-relaxed">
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
