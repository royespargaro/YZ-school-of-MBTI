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
import { MBTI_ARCANA_NUMERAL } from './shared/TarotFrame';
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
        className={`yz-type-card group relative overflow-hidden p-4 sm:p-6 text-left border rounded-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text focus-visible:outline-offset-2 ${
          isUserType
            ? 'yz-type-card--you border-teal-text/60 shadow-[0_18px_60px_-24px_color-mix(in_srgb,var(--color-teal-text)_55%,transparent)]'
            : 'border-[color-mix(in_srgb,var(--type-accent)_25%,transparent)] hover:border-[color-mix(in_srgb,var(--type-accent)_58%,transparent)]'
        }`}
      >

        <div className="yz-type-card__layout relative grid grid-cols-[84px_minmax(0,1fr)] min-[440px]:grid-cols-[100px_minmax(0,1fr)] sm:grid-cols-[132px_minmax(0,1fr)] xl:grid-cols-[148px_minmax(0,1fr)] items-center gap-3.5 sm:gap-6">
          {/* Free-Floating Emblem */}
          <div className="relative flex items-center justify-center aspect-square w-full">
                <MbtiEmblem
              code={code}
              strokeWidth={2.3}
              className="relative w-20 h-20 min-[440px]:w-24 min-[440px]:h-24 sm:w-32 sm:h-32 xl:w-36 xl:h-36 text-[color-mix(in_srgb,var(--type-accent)_78%,var(--color-ivory))] transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            />
          </div>

          {/* Type Explanation */}
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <div className="flex items-baseline gap-2">
                <span className="font-sans text-[13px] tracking-[0.2em] text-[color-mix(in_srgb,var(--type-accent)_75%,var(--color-ivory))] leading-none">
                  {numeral}
                </span>
                <span className="font-sans text-2xl sm:text-[28px] font-semibold text-ivory leading-none">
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

            <div className="font-sans italic text-[17px] sm:text-lg text-[color-mix(in_srgb,var(--type-accent)_58%,var(--color-ivory))] leading-snug">
              {info.title[lang]}
            </div>

            <p className="text-[14px] text-stone leading-relaxed line-clamp-2 sm:line-clamp-3">
              {info.summary[lang]}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] sm:text-[13px]">
              <span className="text-[color-mix(in_srgb,var(--type-accent)_82%,var(--color-ivory))] font-medium">{domFn.name[lang]}</span>
              <span className="text-stone/70" aria-hidden="true">·</span>
              <span className="text-stone">{temperament.name[lang]}</span>
            </div>
            <div className="yz-type-card__population mt-3 pt-3 flex items-baseline gap-2 border-t border-ivory/10">
              <span className="font-sans text-xl sm:text-2xl leading-none text-ivory tabular-nums">{pop.pct}</span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[.12em] text-stone">{copy.profile.populationLabel}</span>
            </div>
          </div>
        </div>
        <div className="yz-type-card__discover relative z-[1] mt-4 flex items-center text-[10px] font-semibold uppercase tracking-[.14em] text-stone/80">
          <span>{lang === 'en' ? 'Explore profile' : 'Lihat profil'}</span>
        </div>
      </a>
    );
  };

  return (
    <section className="space-y-8 sm:space-y-14">
      <header className="relative pb-2 space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 tabIndex={-1} className="text-[10px] sm:text-[11px] uppercase tracking-[.2em] text-stone/75 focus:outline-none">THE TYPE ARCHIVE / 16</h1>
          <p className="text-[11px] sm:text-xs text-stone/65">
            {lang === 'en'
              ? 'Population figures are estimates; prevalence varies by sample and region.'
              : 'Angka populasi adalah perkiraan; prevalensi berbeda menurut sampel dan wilayah.'}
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
              className={`col-span-2 sm:col-span-1 min-h-[44px] inline-flex items-center justify-center px-3.5 py-2 text-[13px] font-medium whitespace-nowrap cursor-pointer rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-teal-text ${
                groupFilter === 'ALL'
                  ? 'bg-teal text-silver font-semibold border border-silver/40'
                  : 'text-stone hover:text-silver border border-transparent'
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
                  className={`min-h-[44px] inline-flex items-center justify-center px-3.5 py-2 text-[13px] font-medium whitespace-nowrap cursor-pointer rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-teal-text ${
                    isActive
                      ? 'bg-teal text-silver font-semibold border border-silver/40'
                      : 'text-stone hover:text-silver border border-transparent'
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
              className="w-full min-h-[44px] pl-10 pr-11 py-2 bg-vellum border border-silver/15 rounded-lg text-[15px] text-silver placeholder:text-stone/75 focus-visible:outline-2 focus-visible:outline-teal-text"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={copy.browse.clearSearch}
                className="absolute right-0 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-stone hover:text-silver cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </header>

      {isSearching ? (
        searchMatches.length === 0 ? (
          <div className="py-12 border-y border-silver/12 text-center space-y-4">
            <p className="text-[15px] text-stone">{copy.browse.noMatches}</p>
            <button
              type="button"
              onClick={resetAll}
              className="min-h-[44px] px-5 py-2 border border-silver/15 rounded-md text-[13px] font-medium text-silver hover:border-silver/40 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-teal-text"
            >
              {copy.browse.resetFilters}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-[13px] font-medium text-stone tabular-nums">
              {copy.browse.searchResultsLabel} · {searchMatches.length}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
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
                    <h2 className="font-sans text-2xl sm:text-[28px] font-medium text-ivory leading-tight">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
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
