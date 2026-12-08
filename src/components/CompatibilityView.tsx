import { useMemo, useState } from 'react';
import { ArrowLeftRight, ArrowUpRight, Grid3X3, Sparkles } from 'lucide-react';
import {
  COMPAT_MATRIX,
  COMPAT_ORDER,
  DichotomyLetter,
  FUNCTIONS,
  getCompatibility,
  getRankedMatches,
  Lang,
  LETTER_INFO,
  MbtiCode,
  PAIRS,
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
type RangeFilter = 'all' | 'high' | 'balanced' | 'low';
type SortOrder = 'high' | 'low' | 'alpha';

const ALL_CODES_ALPHA = [...COMPAT_ORDER].sort() as MbtiCode[];

function getTierLabel(
  pct: number,
  copy: (typeof UI_COPY)[Lang]['compatibility']
): string {
  if (pct >= 80) return copy.tierHigh;
  if (pct >= 60) return copy.tierGood;
  if (pct >= 40) return copy.tierModerate;
  return copy.tierLow;
}

function getMatrixCellStyle(pct: number, isSelected: boolean, isCrosshair: boolean) {
  if (isSelected) {
    return {
      backgroundColor: 'rgba(217, 155, 67, 0.92)',
      color: '#12110F',
    };
  }
  const alpha = Math.max(0.05, Math.min(0.55, (pct / 100) * 0.55));
  return {
    backgroundColor: isCrosshair
      ? `rgba(217, 155, 67, ${Math.min(0.65, alpha + 0.12).toFixed(2)})`
      : `rgba(217, 155, 67, ${alpha.toFixed(2)})`,
    color: pct >= 70 ? '#F3EFE6' : '#E2DDD3',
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

  const infoA = TYPES[typeA];
  const infoB = TYPES[typeB];
  const scorePct = getCompatibility(typeA, typeB);
  const stackA = useMemo(() => deriveStack(typeA), [typeA]);
  const stackB = useMemo(() => deriveStack(typeB), [typeB]);

  const sharedLetters = PAIRS.filter((_, idx) => typeA[idx] === typeB[idx]).length;
  const sharedFunctions = stackA.filter((fn) => stackB.includes(fn));

  const rankedItems = useMemo(() => {
    const base = getRankedMatches(typeA, true);
    const filtered = base.filter((item) => {
      if (rangeFilter === 'high') return item.pct >= 75;
      if (rangeFilter === 'balanced') return item.pct >= 40 && item.pct < 75;
      if (rangeFilter === 'low') return item.pct < 40;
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
          className="inline-flex items-center self-start sm:self-auto border border-[#F3EFE6]/14 rounded-md bg-[#191714]/85 p-1 gap-1 shrink-0"
        >
          <button
            type="button"
            aria-pressed={mode === 'studio'}
            onClick={() => setMode('studio')}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium tracking-wider uppercase whitespace-nowrap cursor-pointer rounded-[5px] transition-colors duration-150 ${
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
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium tracking-wider uppercase whitespace-nowrap cursor-pointer rounded-[5px] transition-colors duration-150 ${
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
            className="w-full min-h-[46px] px-3.5 py-2 bg-[#191714] border border-[#F3EFE6]/15 rounded-md text-[#F3EFE6] font-serif text-xl focus-visible:outline-2 focus-visible:outline-[#D99B43]"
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
          className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2 border border-[#F3EFE6]/15 rounded-md bg-[#191714] text-xs font-medium tracking-wider uppercase text-[#A8A298] hover:text-[#D99B43] hover:border-[#D99B43] transition-colors duration-150 cursor-pointer whitespace-nowrap"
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
            className="w-full min-h-[46px] px-3.5 py-2 bg-[#191714] border border-[#F3EFE6]/15 rounded-md text-[#F3EFE6] font-serif text-xl focus-visible:outline-2 focus-visible:outline-[#D99B43]"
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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-2 min-w-0">
                <p className="text-xs tracking-[0.2em] uppercase text-[#D99B43]">
                  {getTierLabel(scorePct, compatCopy)}
                </p>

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
              </div>

              <div className="sm:text-right shrink-0">
                <div className="font-serif text-5xl sm:text-6xl font-medium text-[#D99B43] leading-none tabular-nums">
                  {scorePct}%
                </div>
                <div className="mt-2.5 flex sm:justify-end gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => onSelectType(typeA)}
                    className="inline-flex items-center gap-1 text-[#A8A298] hover:text-[#D99B43] underline underline-offset-4 cursor-pointer whitespace-nowrap"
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
                      className="inline-flex items-center gap-1 text-[#A8A298] hover:text-[#D99B43] underline underline-offset-4 cursor-pointer whitespace-nowrap"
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

            {/* Interactive axis & function breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 pt-1 items-start">
              <div className="flex sm:flex-col gap-6 sm:gap-4">
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#A8A298]">
                    {compatCopy.sharedLetters}
                  </p>
                  <p className="mt-0.5 font-serif text-2xl text-[#F3EFE6] tabular-nums">
                    {sharedLetters} / 4
                  </p>
                </div>

                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#A8A298]">
                    {compatCopy.sharedFuncs}
                  </p>
                  <p className="mt-0.5 font-serif text-2xl text-[#D99B43]">
                    {sharedFunctions.length > 0 ? sharedFunctions.join(' · ') : '0'}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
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
                            ? 'border-[#D99B43]/35 bg-[#191714]/90 hover:border-[#D99B43]'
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

                <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-[#A8A298] pt-1">
                  <span>
                    <strong className="text-[#F3EFE6] font-medium">{typeA}:</strong>{' '}
                    {stackA.map((fn, idx) => (
                      <span
                        key={`${typeA}-${fn}`}
                        title={FUNCTIONS[fn].name[lang]}
                        className={stackB.includes(fn) ? 'text-[#D99B43] font-semibold' : ''}
                      >
                        {idx > 0 ? ' → ' : ''}
                        {fn}
                      </span>
                    ))}
                  </span>
                  <span>
                    <strong className="text-[#F3EFE6] font-medium">{typeB}:</strong>{' '}
                    {stackB.map((fn, idx) => (
                      <span
                        key={`${typeB}-${fn}`}
                        title={FUNCTIONS[fn].name[lang]}
                        className={stackA.includes(fn) ? 'text-[#D99B43] font-semibold' : ''}
                      >
                        {idx > 0 ? ' → ' : ''}
                        {fn}
                      </span>
                    ))}
                  </span>
                </div>
              </div>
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
              className="inline-flex flex-wrap items-center border border-[#F3EFE6]/14 rounded-md bg-[#191714]/85 p-1 gap-1"
            >
              {(
                [
                  ['all', compatCopy.filterAll],
                  ['high', compatCopy.filterHigh],
                  ['balanced', compatCopy.filterBalanced],
                  ['low', compatCopy.filterLow],
                ] as const
              ).map(([key, label]) => {
                const active = rangeFilter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRangeFilter(key)}
                    className={`min-h-[34px] px-2.5 py-1 text-xs font-medium whitespace-nowrap cursor-pointer rounded-[5px] transition-colors duration-150 ${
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
                        className="grid grid-cols-[3.6rem_minmax(0,1fr)_3rem] items-center gap-3 w-full text-left py-3 px-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D99B43]"
                      >
                        <b className="font-serif text-lg font-semibold tracking-wider text-[#F3EFE6]">
                          {code}
                        </b>
                        <span className="block min-w-0">
                          <span className="flex items-center gap-2 min-w-0">
                            <small className="block text-xs text-[#A8A298] truncate">
                              {TYPES[code].title[lang]}
                            </small>
                            {isSelf && (
                              <span className="text-[10px] tracking-wider uppercase text-[#D99B43] shrink-0">
                                {compatCopy.sameType}
                              </span>
                            )}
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
                        className="p-2.5 mr-1 text-[#A8A298] hover:text-[#D99B43] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D99B43]"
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
                — {getTierLabel(activePreview.pct, compatCopy)}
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
                        className={`p-1.5 font-serif text-xs font-semibold border-b border-[#F3EFE6]/12 min-w-[38px] ${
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
                        className={`sticky left-0 z-10 bg-[#191714] p-1.5 font-serif text-xs font-semibold text-left border-r border-b border-[#F3EFE6]/12 ${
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
                              className="w-full h-8 flex items-center justify-center font-medium cursor-pointer hover:ring-1 hover:ring-[#D99B43] focus-visible:outline-2 focus-visible:outline-[#D99B43]"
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

      {/* Attribution Footer */}
      <p className="pt-4 border-t border-[#F3EFE6]/10 text-xs text-[#A8A298] leading-relaxed">
        {compatCopy.sourceNotePrefix}{' '}
        <a
          href="https://personalitydata.org"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#D99B43] underline underline-offset-4 hover:text-[#E4A852]"
        >
          personalitydata.org
        </a>{' '}
        (
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#D99B43] underline underline-offset-4 hover:text-[#E4A852]"
        >
          {compatCopy.sourceLicense}
        </a>
        ). {compatCopy.sourceDisclaimer}
      </p>
    </section>
  );
}
