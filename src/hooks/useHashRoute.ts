import { useCallback, useEffect, useState } from 'react';
import {
  FunctionCode,
  FUNCTIONS,
  MbtiCode,
  SLUG_TO_TEMPERAMENT,
  Temperament,
  TEMPERAMENT_SLUGS,
  TYPES,
} from '../data/mbtiData';

export type TypeTab = 'overview' | 'functions' | 'compat';

export type Route =
  | { page: 'home' }
  | { page: 'quiz' }
  | { page: 'me' }
  | { page: 'types'; group: 'ALL' | Temperament }
  | { page: 'matrix'; typeA?: MbtiCode; typeB?: MbtiCode }
  | { page: 'type'; code: MbtiCode; tab: TypeTab; partner?: MbtiCode }
  | { page: 'learn'; fn?: FunctionCode };

const FUNCTION_LOOKUP: Record<string, FunctionCode> = Object.keys(FUNCTIONS).reduce(
  (acc, key) => {
    acc[key.toLowerCase()] = key as FunctionCode;
    return acc;
  },
  {} as Record<string, FunctionCode>
);

export function serializeRoute(route: Route): string {
  switch (route.page) {
    case 'home':
      return '#home';
    case 'quiz':
      return '#quiz';
    case 'me':
      return '#me';
    case 'types':
      return route.group === 'ALL' ? '#types' : `#types-${TEMPERAMENT_SLUGS[route.group]}`;
    case 'matrix':
      return route.typeA && route.typeB
        ? `#pair-${route.typeA.toLowerCase()}-${route.typeB.toLowerCase()}`
        : '#matrix';
    case 'type': {
      const base = `#type-${route.code.toLowerCase()}`;
      if (route.tab === 'functions') return `${base}-functions`;
      if (route.tab === 'compat') {
        return route.partner ? `${base}-compat-${route.partner.toLowerCase()}` : `${base}-compat`;
      }
      return base;
    }
    case 'learn':
      return route.fn ? `#learn-${route.fn.toLowerCase()}` : '#learn';
  }
}

interface ParsedHashResult {
  route: Route;
  redirectHash: string | null;
}

export function parseHash(rawHash: string): ParsedHashResult {
  const cleaned = rawHash.replace(/^#/, '').trim().toLowerCase();

  if (!cleaned || cleaned === 'home') {
    return { route: { page: 'home' }, redirectHash: null };
  }
  if (cleaned === 'quiz') {
    return { route: { page: 'quiz' }, redirectHash: null };
  }
  if (cleaned === 'me') {
    return { route: { page: 'me' }, redirectHash: null };
  }
  if (cleaned === 'result') {
    return { route: { page: 'me' }, redirectHash: '#me' };
  }

  // Types routes
  if (cleaned === 'types') {
    return { route: { page: 'types', group: 'ALL' }, redirectHash: null };
  }
  if (cleaned === 'browse' || cleaned === 'types-all') {
    return { route: { page: 'types', group: 'ALL' }, redirectHash: '#types' };
  }
  if (cleaned.startsWith('types-')) {
    const slug = cleaned.slice(6);
    const group = SLUG_TO_TEMPERAMENT[slug];
    if (group) {
      return { route: { page: 'types', group }, redirectHash: null };
    }
    return { route: { page: 'home' }, redirectHash: '#home' };
  }

  // Matches / Compatibility routes (#matrix, #pair-<a>-<b>, legacy redirects)
  if (cleaned === 'matrix') {
    return { route: { page: 'matrix' }, redirectHash: null };
  }
  if (cleaned === 'compatibility' || cleaned === 'compare') {
    return { route: { page: 'matrix' }, redirectHash: '#matrix' };
  }
  if (cleaned.startsWith('pair-')) {
    const parts = cleaned.slice(5).split('-');
    const a = parts[0]?.toUpperCase() as MbtiCode;
    const b = parts[1]?.toUpperCase() as MbtiCode;
    if (parts.length === 2 && a in TYPES && b in TYPES) {
      return { route: { page: 'matrix', typeA: a, typeB: b }, redirectHash: null };
    }
    return { route: { page: 'matrix' }, redirectHash: '#matrix' };
  }

  // Learn routes
  if (cleaned === 'learn') {
    return { route: { page: 'learn' }, redirectHash: null };
  }
  if (cleaned === 'functions') {
    return { route: { page: 'learn' }, redirectHash: '#learn' };
  }
  if (cleaned.startsWith('learn-')) {
    const fnSlug = cleaned.slice(6);
    const matchedFn = FUNCTION_LOOKUP[fnSlug];
    if (matchedFn) {
      return { route: { page: 'learn', fn: matchedFn }, redirectHash: null };
    }
    return { route: { page: 'learn' }, redirectHash: '#learn' };
  }

  // Legacy #type=<code>
  if (cleaned.startsWith('type=')) {
    const candidate = cleaned.slice(5).toUpperCase() as MbtiCode;
    if (candidate in TYPES) {
      const route: Route = { page: 'type', code: candidate, tab: 'overview' };
      return { route, redirectHash: serializeRoute(route) };
    }
    return { route: { page: 'home' }, redirectHash: '#home' };
  }

  // Canonical #type-<code>[-functions|-compat[-<partner>]]
  if (cleaned.startsWith('type-')) {
    const parts = cleaned.slice(5).split('-');
    const codeCandidate = parts[0]?.toUpperCase() as MbtiCode;
    if (!(codeCandidate in TYPES)) {
      return { route: { page: 'home' }, redirectHash: '#home' };
    }
    if (parts.length === 1) {
      return { route: { page: 'type', code: codeCandidate, tab: 'overview' }, redirectHash: null };
    }
    if (parts.length === 2 && parts[1] === 'functions') {
      return { route: { page: 'type', code: codeCandidate, tab: 'functions' }, redirectHash: null };
    }
    if (parts[1] === 'compat') {
      if (parts.length === 2) {
        return { route: { page: 'type', code: codeCandidate, tab: 'compat' }, redirectHash: null };
      }
      if (parts.length === 3) {
        const partnerCandidate = parts[2]?.toUpperCase() as MbtiCode;
        if (partnerCandidate in TYPES) {
          return {
            route: {
              page: 'type',
              code: codeCandidate,
              tab: 'compat',
              partner: partnerCandidate,
            },
            redirectHash: null,
          };
        }
      }
    }
    return { route: { page: 'home' }, redirectHash: '#home' };
  }

  return { route: { page: 'home' }, redirectHash: '#home' };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useHashRoute() {
  const [route, setRoute] = useState<Route>(() => {
    if (typeof window === 'undefined') return { page: 'home' };
    return parseHash(window.location.hash).route;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const parsed = parseHash(window.location.hash);
    if (parsed.redirectHash && window.location.hash !== parsed.redirectHash) {
      window.location.hash = parsed.redirectHash;
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onHashChange = () => {
      const parsed = parseHash(window.location.hash);
      if (parsed.redirectHash && window.location.hash !== parsed.redirectHash) {
        window.location.hash = parsed.redirectHash;
        return;
      }
      setRoute(parsed.route);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextRoute: Route) => {
    if (typeof window === 'undefined') {
      setRoute(nextRoute);
      return;
    }
    const targetHash = serializeRoute(nextRoute);
    if (window.location.hash === targetHash) {
      setRoute(nextRoute);
    } else {
      window.location.hash = targetHash;
    }
  }, []);

  const routeKey = serializeRoute(route);
  const pageFocusKey = (() => {
    switch (route.page) {
      case 'type':
        return `type-${route.code}`;
      case 'types':
        return 'types';
      case 'matrix':
        return 'matrix';
      case 'learn':
        return route.fn ? `learn-${route.fn}` : 'learn';
      default:
        return route.page;
    }
  })();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';

    const rafId = window.requestAnimationFrame(() => {
      if (route.page === 'learn' && route.fn) {
        const targetEl = document.getElementById(`learn-${route.fn.toLowerCase()}`);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior, block: 'center' });
        } else {
          window.scrollTo({ top: 0, behavior });
        }
      } else {
        window.scrollTo({ top: 0, behavior });
      }

      const heading = document.querySelector<HTMLElement>('main h1');
      if (heading) {
        if (!heading.hasAttribute('tabindex')) {
          heading.setAttribute('tabindex', '-1');
        }
        heading.focus({ preventScroll: true });
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [pageFocusKey]);

  return { route, routeKey, navigate };
}
