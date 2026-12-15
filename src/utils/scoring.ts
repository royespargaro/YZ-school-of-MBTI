import {
  DichotomyFirst,
  DichotomyLetter,
  DichotomyPair,
  FunctionCode,
  MbtiCode,
  PAIRS,
  QUESTIONS,
  TYPES,
} from '../data/mbtiData';

export type LeanLevel = 'close' | 'moderate' | 'strong';

export interface PairScore {
  pair: DichotomyPair;
  d: number;
  firstPct: number;
  secondPct: number;
  letter: DichotomyLetter;
  count: number;
}

/**
 * Alternates top/bottom pole placement to avoid response-set bias.
 */
export function isFlipped(index: number): boolean {
  return (Math.floor(index / 4) + index) % 2 === 1;
}

/**
 * Mean answer offset from neutral midpoint 3: d in [-2, +2].
 */
export function pairMeanDelta(answers: number[], key: DichotomyFirst): number {
  const vals = QUESTIONS.flatMap((q, i) => (q.pairFirst === key && answers[i] ? [answers[i]] : []));
  if (vals.length === 0) return 0;
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  return mean - 3;
}

/**
 * Second-pole percentage (0..100) for one dichotomy over answered questions.
 */
export function secondPolePct(answers: number[], key: DichotomyFirst): number {
  return (pairMeanDelta(answers, key) + 2) * 25;
}

/**
 * Maps |d| to Close call, Moderate lean, or Strong lean.
 */
export function getLeanLevel(d: number): LeanLevel {
  const mag = Math.abs(d);
  if (mag < 0.3) return 'close';
  if (mag < 1.1) return 'moderate';
  return 'strong';
}

/**
 * Active question plan: 16 core questions, plus 1 tiebreaker for any pair whose core sum === 12 (50/50).
 */
export function buildPlan(answers: number[]): number[] {
  const core = Array.from({ length: 16 }, (_, i) => i);
  if (core.some((i) => !answers[i])) return core;

  const tiebreakers = PAIRS.flatMap((pair) => {
    const coreSum = core
      .filter((j) => QUESTIONS[j].pairFirst === pair[0])
      .reduce((acc, j) => acc + answers[j], 0);
    if (coreSum !== 12) return [];
    const idx = QUESTIONS.findIndex((q, i) => i >= 16 && q.pairFirst === pair[0]);
    return idx >= 0 ? [idx] : [];
  });

  return core.concat(tiebreakers);
}

/**
 * Computes dichotomy mean deltas and resolved 4-letter code.
 */
export function computeScores(answers: number[]): {
  scores: PairScore[];
  code: MbtiCode;
} {
  const used = buildPlan(answers);
  const masked = answers.map((v, i) => (used.includes(i) ? v : 0));

  const scores: PairScore[] = PAIRS.map((pair) => {
    const d = pairMeanDelta(masked, pair[0] as DichotomyFirst);
    const second = Math.round((d + 2) * 25);
    const first = 100 - second;
    // Tiebreakers eliminate middle option, but guard exact 0 safely toward first pole
    const letter = (d <= 0 ? pair[0] : pair[1]) as DichotomyLetter;
    const count = used.filter((i) => QUESTIONS[i].pairFirst === pair[0]).length;
    return {
      pair,
      d,
      firstPct: first,
      secondPct: second,
      letter,
      count,
    };
  });

  const rawCode = scores.map((s) => s.letter).join('');
  if (!(rawCode in TYPES)) {
    throw new Error(`Invalid MBTI code derived: ${rawCode}`);
  }
  const code = rawCode as MbtiCode;
  return { scores, code };
}

/**
 * Derives [Dominant, Auxiliary, Tertiary, Inferior] cognitive function stack from a 4-letter type.
 */
export function deriveStack(code: MbtiCode): [FunctionCode, FunctionCode, FunctionCode, FunctionCode] {
  const [e, s, t, j] = code.split('') as [string, string, string, string];
  const out = j === 'J' ? t : s;
  const inn = j === 'J' ? s : t;
  const extraverted = `${out}e` as FunctionCode;
  const introverted = `${inn}i` as FunctionCode;
  const dom = e === 'E' ? extraverted : introverted;
  const aux = e === 'E' ? introverted : extraverted;

  const opp: Record<string, string> = { S: 'N', N: 'S', T: 'F', F: 'T', e: 'i', i: 'e' };
  const invert = (fn: FunctionCode): FunctionCode => `${opp[fn[0]]}${opp[fn[1]]}` as FunctionCode;

  return [dom, aux, invert(aux), invert(dom)];
}

/**
 * Returns neighbouring types for any axis classified as a Close call (|d| < 0.3).
 */
export function getCloseCallAxes(
  code: MbtiCode,
  scores: PairScore[]
): { pair: DichotomyPair; flippedLetter: DichotomyLetter; neighbourCode: MbtiCode }[] {
  return scores.flatMap((item, idx) => {
    if (getLeanLevel(item.d) !== 'close') return [];
    const altLetter = (code[idx] === item.pair[0] ? item.pair[1] : item.pair[0]) as DichotomyLetter;
    const candidate = (code.slice(0, idx) + altLetter + code.slice(idx + 1)) as MbtiCode;
    if (!(candidate in TYPES)) return [];
    return [{ pair: item.pair, flippedLetter: altLetter, neighbourCode: candidate }];
  });
}

/**
 * Returns adjacent types when a dichotomy axis is a close call.
 */
export function getNearTypes(code: MbtiCode, scores: PairScore[]): MbtiCode[] {
  return getCloseCallAxes(code, scores).map((item) => item.neighbourCode);
}

/**
 * Checks whether all core (and any triggered tiebreaker) questions have been answered.
 */
export function isAssessmentComplete(answers: number[]): boolean {
  const plan = buildPlan(answers);
  return plan.length >= 16 && plan.every((idx) => answers[idx] > 0);
}
