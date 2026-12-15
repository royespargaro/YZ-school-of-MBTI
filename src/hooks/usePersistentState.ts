import { useCallback, useEffect, useState } from 'react';
import { Lang, QUESTIONS } from '../data/mbtiData';

const STORAGE_KEY = 'yz-mbti:v1';

export interface PersistentAppState {
  answers: number[];
  stepIndex: number;
  lang: Lang;
}

function getDefaultLang(): Lang {
  if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('id')) {
    return 'id';
  }
  return 'en';
}

function createInitialState(): PersistentAppState {
  return {
    answers: Array<number>(QUESTIONS.length).fill(0),
    stepIndex: 0,
    lang: getDefaultLang(),
  };
}

function isValidStoredState(value: unknown): value is PersistentAppState {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;

  if (candidate.lang !== 'en' && candidate.lang !== 'id') return false;
  if (
    typeof candidate.stepIndex !== 'number' ||
    !Number.isInteger(candidate.stepIndex) ||
    candidate.stepIndex < 0 ||
    candidate.stepIndex >= QUESTIONS.length
  ) {
    return false;
  }
  if (!Array.isArray(candidate.answers) || candidate.answers.length !== QUESTIONS.length) {
    return false;
  }
  return candidate.answers.every(
    (entry) => typeof entry === 'number' && Number.isInteger(entry) && entry >= 0 && entry <= 5
  );
}

function readStoredState(): PersistentAppState {
  const fallback = createInitialState();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return isValidStoredState(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeStoredState(state: PersistentAppState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage unavailability (private mode, quota exceeded, sandbox)
  }
}

export function usePersistentState() {
  const [state, setState] = useState<PersistentAppState>(() => readStoredState());

  useEffect(() => {
    writeStoredState(state);
  }, [state]);

  const setLang = useCallback((lang: Lang) => {
    setState((prev) => (prev.lang === lang ? prev : { ...prev, lang }));
  }, []);

  const setStepIndex = useCallback((updater: number | ((prev: number) => number)) => {
    setState((prev) => {
      const next = typeof updater === 'function' ? updater(prev.stepIndex) : updater;
      const clamped = Math.max(0, Math.min(QUESTIONS.length - 1, Math.trunc(next)));
      return clamped === prev.stepIndex ? prev : { ...prev, stepIndex: clamped };
    });
  }, []);

  const updateQuizProgress = useCallback((answers: number[], stepIndex: number) => {
    const clampedStep = Math.max(0, Math.min(QUESTIONS.length - 1, Math.trunc(stepIndex)));
    setState((prev) => ({
      ...prev,
      answers,
      stepIndex: clampedStep,
    }));
  }, []);

  const resetQuiz = useCallback(() => {
    setState((prev) => ({
      ...prev,
      answers: Array<number>(QUESTIONS.length).fill(0),
      stepIndex: 0,
    }));
  }, []);

  return {
    answers: state.answers,
    stepIndex: state.stepIndex,
    lang: state.lang,
    setLang,
    setStepIndex,
    updateQuizProgress,
    resetQuiz,
  };
}
