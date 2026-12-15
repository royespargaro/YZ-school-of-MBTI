import { useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  FUNCTIONS,
  Lang,
  MbtiCode,
  Temperament,
  TEMPERAMENT_ORDER,
  TEMPERAMENT_SLUGS,
  TEMPERAMENT_TYPES,
  TEMPERAMENTS,
  TYPE_POPULATION,
  TYPES,
  UI_COPY,
} from '../data/mbtiData';
import { deriveStack } from '../utils/scoring';
import { MbtiEmblem } from './MbtiEmblem';
import { MBTI_ARCANA_NUMERAL, TarotFrame } from './shared/TarotFrame';
import { Chip } from './ui';

interface BrowseTypesViewProps {
  lang: Lang;
  userResultCode: MbtiCode | null;
  groupFilter: 'ALL' | Temperament;
  onSelectGroupFilter: (group: 'ALL' | Temperament) => void;
  onSelectType: (code: MbtiCode) => void;
}

const ALL_ORDERED_CODES: MbtiCode[] = TEMPERAMENT_ORDER.flatMap(
  (groupId) => [...TEMPERAMENT_TYPES[groupId]]
);

function matchesQuery(code: MbtiCode, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  const info = TYPES[code];
  const pop = TYPE_POPULATION[code];
  const domFn = FUNCTIONS[pop.dominant];
  const stack = deriveStack(code);
  const temperament = TEMPERAMENTS[info.temperament];
  const haystack = [
    code,
    pop.roman,
    pop.pct,
    domFn.name.id,
    domFn.name.en,
    info.title.id,
    info.title.en,
    info.summary.id,
    info.summary.en,
    temperament.name.id,
    temperament.name.en,
    ...stack,
    ...info.famous,
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(normalizedQuery);
}

export function BrowseTypesView({
  lang,
  userResultCode,
  groupFilter,
  onSelectGroupFilter,
  onSelectType,
}: BrowseTypesViewProps) {
  const copy = UI_COPY[lang];
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  const visibleGroups = TEMPERAMENT_ORDER.filter(
    (groupId) => groupFilter === 'ALL' || groupId === groupFilter
  );

  const searchMatches = isSearching
    ? ALL_ORDERED_CODES.filter((code) => {
        if (groupFilter !== 'ALL' && TYPES[code].temperament !== groupFilter) {
          return false;
        }
        return matchesQuery(code, normalizedQuery);
      })
    : [];

  const resetAll = () => {
    onSelectGroupFilter('ALL');
    setQuery('');
  };

  const renderTile = (code: MbtiCode, showTemperamentLabel: boolean) => {
    const info = TYPES[code];
    const pop = TYPE_POPULATION[code];
    const domFn = FUNCTIONS[pop.dominant];
    const isUserType = userResultCode === code;
    const temperament = TEMPERAMENTS[info.temperament];
    const numeral = MBTI_ARCANA_NUMERAL[code];

    return (
      <a
        key={code}
        data-mbti={code}
        href={`#type-${code.toLowerCase()}`}
        aria-current={isUserType ? 'page' : undefined}
        onClick={(e) => {
          e.preventDefault();
          onSelectType(code);
        }}
        className={`tarot-card group relative overflow-hidden p-5 sm:p-6 text-left border rounded-2xl cursor-pointer backdrop-blur-md bg-gradient-to-br from-vellum-elevated/88 via-vellum/72 to-ink/84 focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-2 ${
          isUserType
            ? 'border-amber-gold shadow-[0_12px_32px_-16px_color-mix(in_srgb,var(--color-amber-gold)_28%,transparent)]'
            : 'border-[color-mix(in_srgb,var(--type-accent)_20%,transparent)] hover:border-[color-mix(in_srgb,var(--type-accent)_44%,transparent)] hover:shadow-[0_14px_34px_-18px_color-mix(in_srgb,var(--color-ink)_90%,transparent)]'
        }`}
      >
        <TarotFrame tone="accent" insetClassName="inset-[7px] sm:inset-[8px] rounded-[11px]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color-mix(in_srgb,var(--type-accent)_45%,transparent)] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_56%_90%_at_14%_50%,color-mix(in_srgb,var(--type-accent)_8%,transparent),transparent_68%)] opacity-80 group-hover:opacity-100 transition-opacity duration-200"
        />

        <div className="relative grid grid-cols-[80px_minmax(0,1fr)] sm:grid-cols-[98px_minmax(0,1fr)] items-center gap-4 sm:gap-5">
          {/* Free-Floating Emblem */}
          <div className="relative flex items-center justify-center aspect-square w-full">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--type-accent)_12%,transparent),transparent_70%)] transition-transform duration-300 group-hover:scale-105"
            />
            <MbtiEmblem
              code={code}
              strokeWidth={2.3}
              className="relative w-16 h-16 sm:w-20 sm:h-20 text-[color-mix(in_srgb,var(--type-accent)_76%,var(--color-ivory))] transition-transform duration-200 group-hover:scale-[1.04]"
            />
          </div>

          {/* Type Explanation */}
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-[13px] tracking-[0.2em] text-[color-mix(in_srgb,var(--type-accent)_75%,var(--color-ivory))] leading-none">
                  {numeral}
                </span>
                <span className="font-serif text-2xl sm:text-[28px] font-semibold text-ivory leading-none">
                  {code}
                </span>
              </div>

              {(isUserType || showTemperamentLabel) && (
                <div className="flex items-center gap-1.5 min-w-0">
                  {isUserType && <Chip tone="amber">{copy.browse.youBadge}</Chip>}
                  {showTemperamentLabel && (
                    <span className="text-[12px] sm:text-[13px] font-medium text-stone truncate">
                      {temperament.name[lang]}
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="font-serif italic text-[17px] sm:text-lg text-[color-mix(in_srgb,var(--type-accent)_40%,var(--color-ivory))] leading-snug">
              {info.title[lang]}
            </div>

            <p className="text-[14px] text-stone leading-relaxed line-clamp-2 sm:line-clamp-3">
              {info.summary[lang]}
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] sm:text-[13px] tabular-nums">
              <span className="font-medium text-ivory/85">{pop.pct}</span>
              <span className="text-stone/70" aria-hidden="true">
                ·
              </span>
              <span className="text-stone">
                {domFn.name[lang]} ({pop.dominant})
              </span>
            </div>
          </div>
        </div>
      </a>
    );
  };

  return (
    <section className="space-y-10">
      <header className="relative pb-6 space-y-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-amber-gold/50 via-ivory/15 to-transparent"
        />
        <div className="space-y-1.5">
          <h1
            tabIndex={-1}
            className="font-serif text-[clamp(1.75rem,4.5vw,2.5rem)] font-medium text-ivory leading-tight focus:outline-none"
          >
            {copy.browse.title}
          </h1>
          <p className="text-[15px] sm:text-base text-stone max-w-2xl leading-relaxed">
            {copy.browse.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {/* Segmented filter: All / the 4 temperaments */}
          <nav
            aria-label={copy.browse.filterGroupAria}
            className="inline-flex flex-wrap items-center w-full sm:w-auto self-start border border-ivory/15 rounded-lg bg-vellum/70 backdrop-blur-sm p-1 gap-1"
          >
            <a
              href="#types"
              aria-current={groupFilter === 'ALL' ? 'true' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onSelectGroupFilter('ALL');
              }}
              className={`min-h-[44px] inline-flex items-center justify-center px-3.5 py-2 text-[13px] font-medium whitespace-nowrap cursor-pointer rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-amber-gold ${
                groupFilter === 'ALL'
                  ? 'bg-amber-gold text-ink font-semibold'
                  : 'text-stone hover:text-ivory'
              }`}
            >
              {copy.browse.all}
            </a>

            {TEMPERAMENT_ORDER.map((groupId) => {
              const group = TEMPERAMENTS[groupId];
              const isActive = groupFilter === groupId;
              return (
                <a
                  key={groupId}
                  href={`#types-${TEMPERAMENT_SLUGS[groupId]}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectGroupFilter(groupId);
                  }}
                  className={`min-h-[44px] inline-flex items-center justify-center px-3.5 py-2 text-[13px] font-medium whitespace-nowrap cursor-pointer rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-amber-gold ${
                    isActive
                      ? 'bg-amber-gold text-ink font-semibold'
                      : 'text-stone hover:text-ivory'
                  }`}
                >
                  {group.name[lang]}
                </a>
              );
            })}
          </nav>

          {/* Search input */}
          <div className="relative w-full sm:max-w-md">
            <Search
              className="w-4 h-4 text-stone absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.browse.searchPlaceholder}
              aria-label={copy.browse.searchPlaceholder}
              className="w-full min-h-[44px] pl-10 pr-11 py-2 bg-vellum border border-ivory/15 rounded-lg text-[15px] text-ivory placeholder:text-stone/75 focus-visible:outline-2 focus-visible:outline-amber-gold"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={copy.browse.clearSearch}
                className="absolute right-0 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-stone hover:text-ivory cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-gold"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </header>

      {isSearching ? (
        searchMatches.length === 0 ? (
          <div className="py-12 border-y border-ivory/12 text-center space-y-4">
            <p className="text-[15px] text-stone">{copy.browse.noMatches}</p>
            <button
              type="button"
              onClick={resetAll}
              className="min-h-[44px] px-5 py-2 border border-ivory/15 rounded-md text-[13px] font-medium text-ivory hover:border-ivory/40 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-amber-gold"
            >
              {copy.browse.resetFilters}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-[13px] font-medium text-stone tabular-nums">
              {copy.browse.searchResultsLabel} · {searchMatches.length}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {searchMatches.map((code) => renderTile(code, true))}
            </div>
          </div>
        )
      ) : (
        <div className="space-y-10">
          {visibleGroups.map((groupId) => {
            const group = TEMPERAMENTS[groupId];
            const codes = TEMPERAMENT_TYPES[groupId];

            return (
              <section key={groupId} className="space-y-4">
                <div className="pb-4 border-b border-ivory/12 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-serif text-2xl sm:text-[28px] font-medium text-ivory leading-tight">
                      {group.name[lang]}
                    </h2>
                    <Chip>{group.letters[lang]}</Chip>
                  </div>

                  <p className="text-[15px] text-stone max-w-2xl leading-relaxed">
                    {group.desc[lang]}
                  </p>

                  <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-1 text-[13px] text-stone">
                    <p>
                      <span className="text-ivory/85 font-medium">{copy.browse.coreDrive}:</span>{' '}
                      <span>{group.drive[lang]}</span>
                    </p>
                    <p>
                      <span className="text-ivory/85 font-medium">
                        {copy.browse.oftenStrongAt}:
                      </span>{' '}
                      <span>{group.strong[lang]}</span>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {codes.map((code) => renderTile(code, false))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </section>
  );
}
