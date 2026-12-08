import { useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  FunctionCode,
  FUNCTIONS,
  Lang,
  MbtiCode,
  Temperament,
  TEMPERAMENTS,
  TYPES,
  UI_COPY,
} from '../data/mbtiData';
import { deriveStack } from '../utils/scoring';

interface BrowseTypesViewProps {
  lang: Lang;
  activeCode: MbtiCode | null;
  onSelectType: (code: MbtiCode) => void;
}

const ALL_FN_CODES: FunctionCode[] = ['Ni', 'Ne', 'Si', 'Se', 'Ti', 'Te', 'Fi', 'Fe'];

export function BrowseTypesView({ lang, activeCode, onSelectType }: BrowseTypesViewProps) {
  const copy = UI_COPY[lang];
  const [groupFilter, setGroupFilter] = useState<'ALL' | Temperament>('ALL');
  const [fnFilter, setFnFilter] = useState<'ALL' | FunctionCode>('ALL');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const visibleGroups = TEMPERAMENTS.filter(
    (group) => groupFilter === 'ALL' || group.id === groupFilter
  )
    .map((group) => {
      const matchingCodes = group.codes.filter((code) => {
        if (fnFilter !== 'ALL') {
          const [dom, aux] = deriveStack(code);
          if (dom !== fnFilter && aux !== fnFilter) return false;
        }
        if (!normalizedQuery) return true;
        const info = TYPES[code];
        const haystack = [
          code,
          info.title.id,
          info.title.en,
          info.summary.id,
          info.summary.en,
          ...info.famous,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(normalizedQuery);
      });
      return { ...group, matchingCodes };
    })
    .filter((group) => group.matchingCodes.length > 0);

  const resetAll = () => {
    setGroupFilter('ALL');
    setFnFilter('ALL');
    setQuery('');
  };

  return (
    <section className="space-y-8">
      <header className="pb-5 border-b border-[#F3EFE6]/12 space-y-4">
        <div className="space-y-1.5">
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#F3EFE6]">
            {copy.browse.title}
          </h1>
          <p className="text-sm text-[#A8A298] max-w-xl">{copy.browse.subtitle}</p>
        </div>

        <div className="relative w-full sm:max-w-sm">
          <Search
            className="w-4 h-4 text-[#A8A298] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.browse.searchPlaceholder}
            aria-label={copy.browse.searchPlaceholder}
            className="w-full min-h-[44px] pl-9 pr-9 py-2 bg-[#191714]/85 border border-[#F3EFE6]/15 rounded-md text-sm text-[#F3EFE6] placeholder:text-[#A8A298]/70 focus-visible:outline-2 focus-visible:outline-[#D99B43]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-0 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#A8A298] hover:text-[#F3EFE6] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      <div className="space-y-3">
        <div
          role="group"
          aria-label="Type group filter"
          className="inline-flex flex-wrap items-center w-full sm:w-auto border border-[#F3EFE6]/14 rounded-md bg-[#191714]/85 p-1 gap-1"
        >
          <button
            type="button"
            aria-pressed={groupFilter === 'ALL'}
            onClick={() => setGroupFilter('ALL')}
            className={`min-h-[40px] sm:min-h-[36px] px-3 py-1.5 text-xs font-medium tracking-wider uppercase whitespace-nowrap cursor-pointer rounded-[5px] transition-colors duration-150 ${
              groupFilter === 'ALL'
                ? 'bg-[#D99B43] text-[#12110F] font-semibold'
                : 'text-[#A8A298] hover:text-[#F3EFE6]'
            }`}
          >
            {copy.browse.all}
          </button>
          {TEMPERAMENTS.map((group) => (
            <button
              key={group.id}
              type="button"
              aria-pressed={groupFilter === group.id}
              onClick={() => setGroupFilter(group.id)}
              className={`min-h-[40px] sm:min-h-[36px] min-w-[46px] px-3 py-1.5 text-xs font-medium tracking-wider uppercase whitespace-nowrap cursor-pointer rounded-[5px] transition-colors duration-150 ${
                groupFilter === group.id
                  ? 'bg-[#D99B43] text-[#12110F] font-semibold'
                  : 'text-[#A8A298] hover:text-[#F3EFE6]'
              }`}
            >
              {group.id}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#A8A298]">
          <span className="w-full sm:w-auto mr-1">{copy.browse.filterByFn}</span>
          <button
            type="button"
            aria-pressed={fnFilter === 'ALL'}
            onClick={() => setFnFilter('ALL')}
            className={`min-h-[38px] px-3 py-1 border rounded-md whitespace-nowrap cursor-pointer transition-colors duration-150 ${
              fnFilter === 'ALL'
                ? 'border-[#D99B43] text-[#D99B43] bg-[#D99B43]/10'
                : 'border-[#F3EFE6]/12 text-[#A8A298] hover:text-[#F3EFE6]'
            }`}
          >
            {copy.browse.anyFn}
          </button>
          {ALL_FN_CODES.map((fn) => (
            <button
              key={fn}
              type="button"
              aria-pressed={fnFilter === fn}
              onClick={() => setFnFilter(fn)}
              title={FUNCTIONS[fn].name[lang]}
              className={`min-h-[38px] min-w-[44px] px-2.5 py-1 border rounded-md whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                fnFilter === fn
                  ? 'border-[#D99B43] text-[#D99B43] bg-[#D99B43]/10'
                  : 'border-[#F3EFE6]/12 text-[#A8A298] hover:text-[#F3EFE6]'
              }`}
            >
              {fn}
            </button>
          ))}
        </div>
      </div>

      {visibleGroups.length === 0 ? (
        <div className="py-10 border-y border-[#F3EFE6]/12 text-center space-y-4">
          <p className="text-sm text-[#A8A298]">{copy.browse.noMatches}</p>
          <button
            type="button"
            onClick={resetAll}
            className="min-h-[40px] px-4 py-2 border border-[#F3EFE6]/15 rounded-md text-xs uppercase tracking-wider text-[#F3EFE6] hover:border-[#D99B43] hover:text-[#D99B43] cursor-pointer transition-colors"
          >
            {copy.browse.resetFilters}
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {visibleGroups.map((group) => (
            <div key={group.id} className="space-y-3">
              <p className="text-xs tracking-[0.26em] uppercase text-[#A8A298] pb-2 border-b border-[#F3EFE6]/12">
                {group.id}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                {group.matchingCodes.map((code) => {
                  const info = TYPES[code];
                  const isActive = activeCode === code;

                  return (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => onSelectType(code)}
                      className={`min-h-[84px] p-3.5 text-left border rounded-md transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-1.5 focus-visible:outline-2 focus-visible:outline-[#D99B43] ${
                        isActive
                          ? 'bg-[#2a2114] border-[#D99B43]'
                          : 'bg-[#191714]/85 border-[#F3EFE6]/12 hover:border-[#D99B43] hover:bg-[#D99B43]/8'
                      }`}
                    >
                      <span className="font-serif text-xl sm:text-2xl font-semibold tracking-wider text-[#F3EFE6]">
                        {code}
                      </span>
                      <span className="font-serif italic text-sm text-[#D99B43] leading-snug">
                        {info.title[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
