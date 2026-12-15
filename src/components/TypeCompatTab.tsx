import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  COMPAT_ORDER,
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
  TYPES,
  UI_COPY,
} from '../data/mbtiData';
import { deriveStack } from '../utils/scoring';
import { MbtiEmblem } from './MbtiEmblem';
import { Chip, SectionHeader } from './ui';

interface TypeCompatTabProps {
  lang: Lang;
  code: MbtiCode;
  partnerCode: MbtiCode;
  userResultCode?: MbtiCode | null;
  onChangePartner: (partner: MbtiCode) => void;
  onSelectType: (typeCode: MbtiCode) => void;
  onOpenFunction: (fnCode: FunctionCode) => void;
}

type RangeFilter = 'all' | 'top' | 'mid' | 'dev';
type SortOrder = 'high' | 'low' | 'alpha';

const ALL_CODES_ALPHA = [...COMPAT_ORDER].sort() as MbtiCode[];

function isMirrorFunction(fnA: FunctionCode, fnB: FunctionCode): boolean {
  return fnA[0] === fnB[0] && fnA[1] !== fnB[1];
}

export function TypeCompatTab({
  lang,
  code,
  partnerCode,
  userResultCode,
  onChangePartner,
  onSelectType,
  onOpenFunction,
}: TypeCompatTabProps) {
  const copy = UI_COPY[lang];
  const compatCopy = copy.compatibility;

  const [rangeFilter, setRangeFilter] = useState<RangeFilter>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('high');
  const [activeAxisIdx, setActiveAxisIdx] = useState<number | null>(null);

  const infoA = TYPES[code];
  const infoB = TYPES[partnerCode];
  const scorePct = getCompatibility(code, partnerCode);
  const levelInfo = getCompatibilityLevel(scorePct);
  const specialPairing = getSpecialPairing(code, partnerCode);

  const stackA = useMemo(() => deriveStack(code), [code]);
  const stackB = useMemo(() => deriveStack(partnerCode), [partnerCode]);

  const sharedLetters = PAIRS.filter((_, idx) => code[idx] === partnerCode[idx]).length;
  const sharedFunctions = stackA.filter((fn) => stackB.includes(fn));
  const mirrorBridgeCount = stackA.filter((fnA) =>
    stackB.some((fnB) => isMirrorFunction(fnA, fnB))
  ).length;

  const rankedItems = useMemo(() => {
    const base = getRankedMatches(code, true);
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
  }, [code, rangeFilter, sortOrder]);

  const getRowReason = (otherCode: MbtiCode, pct: number): string => {
    if (otherCode === code) return compatCopy.sameType;
    const mirror = getSpecialPairing(code, otherCode);
    if (mirror) return `${mirror.relationship[lang]} · ${compatCopy.reasonMirror}`;
    const otherDom = deriveStack(otherCode)[0];
    if (otherDom === stackA[0]) {
      return `${compatCopy.reasonSharedDom} (${stackA[0]})`;
    }
    return getCompatibilityLevel(pct).description[lang];
  };

  return (
    <div className="space-y-9">
      {/* Compare with another type selector + pair breakdown */}
      <section className="space-y-4">
        <SectionHeader
          title={compatCopy.compareHeading}
          action={
            userResultCode &&
            userResultCode !== code &&
            userResultCode !== partnerCode ? (
              <button
                type="button"
                onClick={() => onChangePartner(userResultCode)}
                className="min-h-[44px] inline-flex items-center text-xs font-medium text-amber-gold hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                {compatCopy.useMyResult} ({userResultCode})
              </button>
            ) : undefined
          }
        />

        <div className="max-w-sm space-y-1.5">
          <label
            htmlFor="type-compat-partner"
            className="block text-xs tracking-[0.18em] uppercase text-stone"
          >
            {compatCopy.partnerType}
          </label>
          <select
            id="type-compat-partner"
            value={partnerCode}
            onChange={(e) => onChangePartner(e.target.value as MbtiCode)}
            className="w-full min-h-[48px] px-3.5 py-2 bg-vellum border border-ivory/15 rounded-md text-ivory font-serif text-lg sm:text-xl focus-visible:outline-2 focus-visible:outline-amber-gold"
          >
            {ALL_CODES_ALPHA.map((candidate) => (
              <option key={candidate} value={candidate}>
                {candidate} — {TYPES[candidate].title[lang]}
              </option>
            ))}
          </select>
        </div>

        {/* Pair Comparison Card */}
        <div className="relative overflow-hidden rounded-xl border border-ivory/12 bg-gradient-to-b from-vellum-elevated/85 via-vellum/80 to-ink/90 p-5 sm:p-7 space-y-6">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-gold/55 to-transparent" />

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
            <div className="space-y-2.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Chip tone="amber">{levelInfo.label[lang]}</Chip>
                {specialPairing && <Chip>{specialPairing.relationship[lang]}</Chip>}
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="inline-flex items-center gap-2 font-serif text-3xl sm:text-4xl font-medium text-ivory">
                  <MbtiEmblem
                    code={code}
                    className="w-8 h-8 sm:w-9 sm:h-9 text-amber-gold shrink-0"
                  />
                  <span>{code}</span>
                </span>
                <span className="text-stone font-serif text-2xl">×</span>
                <button
                  type="button"
                  onClick={() => onSelectType(partnerCode)}
                  className="min-h-[44px] inline-flex items-center gap-2 font-serif text-3xl sm:text-4xl font-medium text-ivory hover:text-amber-gold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
                >
                  <MbtiEmblem
                    code={partnerCode}
                    className="w-8 h-8 sm:w-9 sm:h-9 text-amber-gold shrink-0"
                  />
                  <span>{partnerCode}</span>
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
              </p>
            </div>

            <div className="sm:text-right shrink-0">
              <div className="font-serif text-5xl sm:text-6xl font-medium text-amber-gold leading-none tabular-nums [text-shadow:0_0_26px_color-mix(in_srgb,var(--color-amber-gold)_60%,transparent),0_0_10px_color-mix(in_srgb,var(--color-amber-gold)_35%,transparent)]">
                {scorePct}%
              </div>
              {partnerCode !== code && (
                <button
                  type="button"
                  onClick={() => onSelectType(partnerCode)}
                  className="mt-2 min-h-[44px] inline-flex items-center gap-1 text-xs text-stone hover:text-amber-gold underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {partnerCode} · {compatCopy.openProfile}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Thin amber compatibility bar */}
          <div className="h-[3px] w-full rounded-full bg-ivory/12 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-gold/75 to-amber-gold transition-all duration-300"
              style={{ width: `${scorePct}%` }}
            />
          </div>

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
                {sharedFunctions.length > 0 ? (
                  <div className="mt-0.5 flex flex-wrap gap-1.5">
                    {sharedFunctions.map((fn) => (
                      <button
                        key={fn}
                        type="button"
                        onClick={() => onOpenFunction(fn)}
                        className="min-h-[44px] px-1 inline-flex items-center font-serif text-lg sm:text-xl text-amber-gold hover:underline underline-offset-4 cursor-pointer"
                      >
                        {fn}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="mt-0.5 font-serif text-lg sm:text-2xl text-amber-gold">0</p>
                )}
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
              {/* 4-position cognitive stack comparison with FunctionSheet triggers */}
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
                      <div className="mt-1 flex items-center gap-1 font-serif text-xl">
                        <button
                          type="button"
                          onClick={() => onOpenFunction(fnA)}
                          title={FUNCTIONS[fnA].name[lang]}
                          className="min-h-[44px] px-1 text-ivory font-medium hover:text-amber-gold underline-offset-4 hover:underline cursor-pointer"
                        >
                          {fnA}
                        </button>
                        <span className="text-xs text-amber-gold">
                          {identical ? '=' : mirrored ? '⇄' : '·'}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenFunction(fnB)}
                          title={FUNCTIONS[fnB].name[lang]}
                          className={`min-h-[44px] px-1 underline-offset-4 hover:underline cursor-pointer ${
                            mirrored || identical
                              ? 'text-amber-gold font-medium'
                              : 'text-stone hover:text-ivory'
                          }`}
                        >
                          {fnB}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dichotomy breakdown */}
              <div className="space-y-2">
                <p className="text-xs tracking-[0.16em] uppercase text-stone">
                  {compatCopy.axisNotes}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PAIRS.map((pair, idx) => {
                    const lA = code[idx] as DichotomyLetter;
                    const lB = partnerCode[idx] as DichotomyLetter;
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
                      const lA = code[activeAxisIdx] as DichotomyLetter;
                      const lB = partnerCode[activeAxisIdx] as DichotomyLetter;
                      return (
                        <>
                          <p>
                            <strong className="text-ivory font-medium">
                              {code} ({lA} · {LETTER_INFO[lA].name[lang]}):
                            </strong>{' '}
                            {LETTER_INFO[lA].desc[lang]}
                          </p>
                          <p>
                            <strong className="text-amber-gold font-medium">
                              {partnerCode} ({lB} · {LETTER_INFO[lB].name[lang]}):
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
      </section>

      {/* Ranked matches list with tier label and 1-line reason */}
      <section className="space-y-4">
        <SectionHeader
          title={`${compatCopy.spectrumTitle} (${code})`}
          subtitle={compatCopy.spectrumHint}
          action={
            <select
              aria-label={compatCopy.sortHigh}
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="min-h-[44px] px-3 py-1 bg-vellum border border-ivory/15 rounded-md text-xs text-ivory focus-visible:outline-2 focus-visible:outline-amber-gold"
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
                className={`min-h-[44px] sm:min-h-[38px] px-2.5 py-1 text-xs font-medium whitespace-nowrap cursor-pointer rounded-[5px] transition-colors duration-150 ${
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
            {rankedItems.map(({ code: otherCode, pct }) => {
              const isSelected = otherCode === partnerCode;
              const rowLevel = getCompatibilityLevel(pct);
              const reason = getRowReason(otherCode, pct);

              return (
                <div
                  key={otherCode}
                  className={`grid grid-cols-[minmax(0,1fr)_auto] items-center border-b border-ivory/12 transition-colors ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-gold/12 to-transparent'
                      : 'hover:bg-vellum/70'
                  }`}
                >
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onChangePartner(otherCode)}
                    className="min-h-[48px] grid grid-cols-[5.2rem_minmax(0,1fr)_2.8rem] sm:grid-cols-[5.6rem_minmax(0,1fr)_3rem] items-center gap-2.5 sm:gap-3 w-full text-left py-3 px-1.5 sm:px-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
                  >
                    <b className="inline-flex items-center gap-1.5 font-serif text-lg font-semibold tracking-wider text-ivory">
                      <MbtiEmblem
                        code={otherCode}
                        className="w-5 h-5 text-amber-gold/85 shrink-0"
                      />
                      <span>{otherCode}</span>
                    </b>

                    <span className="block min-w-0 space-y-0.5">
                      <span className="flex flex-wrap items-baseline justify-between gap-x-2">
                        <span className="font-serif italic text-base text-ivory/95 truncate">
                          {TYPES[otherCode].title[lang]}
                        </span>
                        <span className="text-xs tracking-wider uppercase text-amber-gold shrink-0">
                          {rowLevel.label[lang]}
                        </span>
                      </span>
                      <span className="block text-xs text-stone truncate">{reason}</span>
                      <span className="block h-[2px] bg-ivory/12 mt-1.5 rounded-full overflow-hidden">
                        <i
                          className="block h-full bg-gradient-to-r from-amber-gold/75 to-amber-gold"
                          style={{ width: `${pct}%` }}
                        />
                      </span>
                    </span>

                    <em className="not-italic text-right text-sm font-semibold text-amber-gold tabular-nums [text-shadow:0_0_14px_color-mix(in_srgb,var(--color-amber-gold)_55%,transparent)]">
                      {pct}%
                    </em>
                  </button>

                  <a
                    href={`#type-${otherCode.toLowerCase()}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectType(otherCode);
                    }}
                    aria-label={`${otherCode} · ${compatCopy.openProfile}`}
                    title={`${otherCode} — ${compatCopy.openProfile}`}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center text-stone hover:text-amber-gold focus-visible:outline-2 focus-visible:outline-amber-gold"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
