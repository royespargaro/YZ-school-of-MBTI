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
import { ArchetypeCardArt } from './shared/ArchetypeCardArt';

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
        className={`yz-type-card group relative flex flex-col overflow-hidden p-3.5 sm:p-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text focus-visible:outline-offset-2 ${
          isUserType ? 'yz-type-card--you' : ''
        }`}
      >
        <div className="yz-type-card__layout relative grid grid-cols-[96px_minmax(0,1fr)] sm:flex sm:flex-col flex-1 items-start sm:items-stretch gap-3.5 sm:gap-3.5">
          {/* Illustrated Collector Card */}
          <div className="w-full shrink-0">
            <ArchetypeCardArt
              code={code}
              size="card"
              className="transition-transform duration-300 ease-out group-hover:scale-[1.015]"
            />
          </div>

          {/* Type Identity, Population & Summary */}
          <div className="min-w-0 flex-1 flex flex-col w-full space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-[11px] tracking-[0.14em] text-teal-text leading-none">
                  {pop.roman}
                </span>
                <span className="text-muted text-[11px]" aria-hidden="true">·</span>
                <span className="font-serif text-[22px] sm:text-2xl font-medium text-ivory leading-none">
                  {code}
                </span>
              </div>

              {(isUserType || showTemperamentLabel) && (
                <div className="flex items-center gap-1.5 min-w-0">
                  {isUserType && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-teal-text font-semibold">
                      {copy.browse.youBadge}
                    </span>
                  )}
                  {isUserType && showTemperamentLabel && (
                    <span className="text-muted" aria-hidden="true">·</span>
                  )}
                  {showTemperamentLabel && (
                    <span className="text-[11px] font-medium text-stone truncate">
                      {temperament.name[lang]}
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="font-serif italic text-[17px] sm:text-[18px] text-ivory/95 leading-snug">
              {info.title[lang]}
            </div>

            <p className="text-[13px] text-stone leading-relaxed line-clamp-2 sm:line-clamp-3">
              {info.summary[lang]}
            </p>

            <div className="mt-auto pt-2.5 space-y-2 border-t border-ivory/10">
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[12px]">
                <span className="text-teal-text font-medium">{domFn.name[lang]}</span>
                <span className="text-muted" aria-hidden="true">·</span>
                <span className="text-stone">{temperament.name[lang]}</span>
              </div>

              <div className="yz-type-card__population flex items-baseline justify-between gap-2 pt-1.5 border-t border-ivory/8">
                <span className="font-serif text-lg sm:text-xl leading-none text-ivory tabular-nums">
                  {pop.pct}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[.12em] text-muted">
                  {copy.profile.populationLabel}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="yz-type-card__discover relative z-[1] mt-3 flex items-center font-mono text-[10px] font-medium uppercase tracking-[.14em] text-stone">
          <span>{lang === 'en' ? 'Explore profile' : 'Lihat profil'}</span>
        </div>
      </a>
    );
  };

  return (
    <section className="space-y-12 sm:space-y-16">
      <header className="relative pb-6 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 tabIndex={-1} className="font-serif text-[clamp(2rem,4.5vw,3rem)] font-medium text-ivory leading-tight focus:outline-none">
            {copy.nav.types}
          </h1>
          <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-muted">
            16 ARCHETYPES · 4 TEMPERAMENTS
          </p>
        </div>
        <p className="text-[14px] sm:text-[15px] text-stone max-w-2xl leading-relaxed">
          {lang === 'en'
            ? 'Population figures are estimates; prevalence varies by sample and region.'
            : 'Angka populasi adalah perkiraan; prevalensi berbeda menurut sampel dan wilayah.'}
        </p>

        <div className="flex flex-col gap-3">
          {/* Segmented filter: All / the 4 temperaments */}
          <nav
            aria-label={copy.browse.filterGroupAria}
            className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center w-full sm:w-auto self-start border border-ivory/15 rounded-md bg-vellum p-1 gap-1"
          >
            <a
              href="#types"
              aria-current={groupFilter === 'ALL' ? 'true' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onSelectGroupFilter('ALL');
              }}
              className={`col-span-2 sm:col-span-1 min-h-[44px] inline-flex items-center justify-center px-3.5 py-2 text-[13px] font-medium whitespace-nowrap cursor-pointer rounded-[4px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-teal-text ${
                groupFilter === 'ALL'
                  ? 'bg-teal text-ivory font-semibold'
                  : 'text-stone hover:text-ivory hover:bg-teal/20'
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
                  className={`min-h-[44px] inline-flex items-center justify-center px-3 sm:px-3.5 py-2 text-[13px] font-medium whitespace-nowrap cursor-pointer rounded-[4px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-teal-text ${
                    isActive
                      ? 'bg-teal text-ivory font-semibold'
                      : 'text-stone hover:text-ivory hover:bg-teal/20'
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
              className="w-full min-h-[44px] pl-10 pr-11 py-2 bg-vellum border border-ivory/15 rounded-md text-[15px] text-ivory placeholder:text-muted focus-visible:outline-2 focus-visible:outline-teal-text"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={copy.browse.clearSearch}
                className="absolute right-0 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-stone hover:text-ivory cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text"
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
              className="min-h-[44px] px-5 py-2 border border-ivory/15 rounded-[4px] bg-vellum text-[13px] font-medium text-ivory hover:border-teal-text/55 hover:bg-teal/25 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-teal-text"
            >
              {copy.browse.resetFilters}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-[13px] font-medium text-stone tabular-nums">
              {copy.browse.searchResultsLabel} · {searchMatches.length}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h2 className="font-serif text-2xl sm:text-[28px] font-medium text-ivory leading-tight">
                      {group.name[lang]}
                    </h2>
                    <span className="font-mono text-xs tracking-[0.12em] text-teal-text">
                      {group.letters[lang]}
                    </span>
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

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
