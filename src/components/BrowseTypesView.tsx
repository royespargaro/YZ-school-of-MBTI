import { useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  Lang,
  MbtiCode,
  Temperament,
  TEMPERAMENT_ORDER,
  TEMPERAMENT_SLUGS,
  TEMPERAMENT_TYPES,
  TEMPERAMENTS,
  TYPES,
  UI_COPY,
} from '../data/mbtiData';
import { deriveStack } from '../utils/scoring';
import { MbtiEmblem } from './MbtiEmblem';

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
  const stack = deriveStack(code);
  const temperament = TEMPERAMENTS[info.temperament];
  const haystack = [
    code,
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
    const isUserType = userResultCode === code;
    const temperament = TEMPERAMENTS[info.temperament];

    return (
      <a
        key={code}
        href={`#type-${code.toLowerCase()}`}
        aria-current={isUserType ? 'page' : undefined}
        onClick={(e) => {
          e.preventDefault();
          onSelectType(code);
        }}
        className={`group min-h-[164px] p-4 text-left border rounded-xl transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-3 focus-visible:outline-2 focus-visible:outline-amber-gold focus-visible:outline-offset-2 ${
          isUserType
            ? 'bg-gradient-to-br from-amber-gold/18 via-vellum-elevated to-vellum border-amber-gold'
            : 'bg-gradient-to-br from-vellum-elevated/80 to-vellum/95 border-ivory/12 hover:border-amber-gold/75 hover:from-amber-gold/10 hover:to-vellum-elevated'
        }`}
      >
        <div className="space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <MbtiEmblem
              code={code}
              className={`w-9 h-9 shrink-0 transition-colors duration-150 ${
                isUserType
                  ? 'text-amber-gold'
                  : 'text-amber-gold/85 group-hover:text-amber-gold'
              }`}
            />

            <div className="flex flex-col items-end gap-1 min-w-0">
              {isUserType && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full border border-amber-gold/50 bg-amber-gold/15 text-[11px] font-semibold tracking-wider uppercase text-amber-gold">
                  {copy.browse.youBadge}
                </span>
              )}
              {showTemperamentLabel && (
                <span className="text-[11px] font-medium tracking-wider uppercase text-stone truncate max-w-full">
                  {temperament.name[lang]}
                </span>
              )}
            </div>
          </div>

          <div className="space-y-0.5">
            <div className="font-serif text-2xl sm:text-[26px] font-semibold tracking-wider text-ivory leading-none">
              {code}
            </div>
            <div className="font-serif italic text-[15px] sm:text-base text-amber-gold leading-snug">
              {info.title[lang]}
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-[13px] text-stone leading-relaxed line-clamp-2">
          {info.summary[lang]}
        </p>
      </a>
    );
  };

  return (
    <section className="space-y-8">
      <header className="pb-6 border-b border-ivory/12 space-y-5">
        <div className="space-y-1.5">
          <h1 className="font-serif text-[clamp(1.85rem,3.6vw,2.6rem)] font-medium text-ivory leading-tight">
            {copy.browse.title}
          </h1>
          <p className="text-[15px] text-stone max-w-2xl leading-relaxed">
            {copy.browse.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {/* Segmented filter: All / the 4 temperaments */}
          <nav
            aria-label={copy.browse.filterGroupAria}
            className="inline-flex flex-wrap items-center w-full sm:w-auto self-start border border-ivory/14 rounded-lg bg-vellum/85 p-1 gap-1"
          >
            <a
              href="#browse"
              aria-current={groupFilter === 'ALL' ? 'true' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onSelectGroupFilter('ALL');
              }}
              className={`min-h-[44px] inline-flex items-center justify-center px-3.5 py-2 text-xs font-medium tracking-wider uppercase whitespace-nowrap cursor-pointer rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-amber-gold ${
                groupFilter === 'ALL'
                  ? 'bg-gradient-to-r from-amber-gold to-amber-gold/85 text-ink font-semibold'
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
                  className={`min-h-[44px] inline-flex items-center justify-center px-3.5 py-2 text-xs font-medium tracking-wider uppercase whitespace-nowrap cursor-pointer rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-amber-gold ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-gold to-amber-gold/85 text-ink font-semibold'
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
              className="w-full min-h-[44px] pl-10 pr-11 py-2 bg-vellum/90 border border-ivory/15 rounded-lg text-sm text-ivory placeholder:text-stone/70 focus-visible:outline-2 focus-visible:outline-amber-gold"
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
              className="min-h-[44px] px-5 py-2 border border-ivory/15 rounded-md text-xs uppercase tracking-wider text-ivory hover:border-amber-gold hover:text-amber-gold cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-amber-gold"
            >
              {copy.browse.resetFilters}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-xs tracking-[0.2em] uppercase text-stone tabular-nums">
              {copy.browse.searchResultsLabel} · {searchMatches.length}
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {searchMatches.map((code) => renderTile(code, true))}
            </div>
          </div>
        )
      ) : (
        <div className="space-y-12">
          {visibleGroups.map((groupId) => {
            const group = TEMPERAMENTS[groupId];
            const codes = TEMPERAMENT_TYPES[groupId];

            return (
              <section key={groupId} className="space-y-5">
                <div className="pb-4 border-b border-ivory/12 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-serif text-3xl sm:text-[34px] font-medium text-ivory leading-none">
                      {group.name[lang]}
                    </h2>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-amber-gold/40 bg-amber-gold/10 text-xs font-medium tracking-[0.14em] uppercase text-amber-gold">
                      {group.letters[lang]}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] text-stone max-w-2xl leading-relaxed">
                    {group.desc[lang]}
                  </p>

                  <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-1 text-xs sm:text-[13px] text-stone">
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

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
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
