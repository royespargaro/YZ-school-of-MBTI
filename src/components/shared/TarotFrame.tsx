import { MbtiCode, TYPE_POPULATION } from '../../data/mbtiData';

export const MBTI_ARCANA_NUMERAL: Record<MbtiCode, string> = {
  INFJ: TYPE_POPULATION.INFJ.roman,
  ENTJ: TYPE_POPULATION.ENTJ.roman,
  INTJ: TYPE_POPULATION.INTJ.roman,
  ENFJ: TYPE_POPULATION.ENFJ.roman,
  ENTP: TYPE_POPULATION.ENTP.roman,
  INTP: TYPE_POPULATION.INTP.roman,
  ESTP: TYPE_POPULATION.ESTP.roman,
  INFP: TYPE_POPULATION.INFP.roman,
  ISTP: TYPE_POPULATION.ISTP.roman,
  ENFP: TYPE_POPULATION.ENFP.roman,
  ESFP: TYPE_POPULATION.ESFP.roman,
  ESTJ: TYPE_POPULATION.ESTJ.roman,
  ISFP: TYPE_POPULATION.ISFP.roman,
  ISTJ: TYPE_POPULATION.ISTJ.roman,
  ESFJ: TYPE_POPULATION.ESFJ.roman,
  ISFJ: TYPE_POPULATION.ISFJ.roman,
};

interface TarotFrameProps {
  tone?: 'accent' | 'amber';
  insetClassName?: string;
}

export function TarotFrame({
  tone = 'accent',
  insetClassName = 'inset-[8px] sm:inset-[10px] rounded-[11px]',
}: TarotFrameProps) {
  const colorClass =
    tone === 'amber'
      ? 'border-[color-mix(in_srgb,var(--color-amber-gold)_20%,transparent)] text-[color-mix(in_srgb,var(--color-amber-gold)_65%,transparent)]'
      : 'border-[color-mix(in_srgb,var(--type-accent)_22%,transparent)] text-[color-mix(in_srgb,var(--type-accent)_65%,transparent)]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${insetClassName} border ${colorClass}`}
    >
      {/* Delicate 4-point filigree corner stars */}
      <svg
        viewBox="0 0 12 12"
        className="absolute -top-[4.5px] -left-[4.5px] w-[9px] h-[9px] fill-current"
      >
        <path d="M6 0L7.2 4.8L12 6L7.2 7.2L6 12L4.8 7.2L0 6L4.8 4.8Z" />
      </svg>
      <svg
        viewBox="0 0 12 12"
        className="absolute -top-[4.5px] -right-[4.5px] w-[9px] h-[9px] fill-current"
      >
        <path d="M6 0L7.2 4.8L12 6L7.2 7.2L6 12L4.8 7.2L0 6L4.8 4.8Z" />
      </svg>
      <svg
        viewBox="0 0 12 12"
        className="absolute -bottom-[4.5px] -left-[4.5px] w-[9px] h-[9px] fill-current"
      >
        <path d="M6 0L7.2 4.8L12 6L7.2 7.2L6 12L4.8 7.2L0 6L4.8 4.8Z" />
      </svg>
      <svg
        viewBox="0 0 12 12"
        className="absolute -bottom-[4.5px] -right-[4.5px] w-[9px] h-[9px] fill-current"
      >
        <path d="M6 0L7.2 4.8L12 6L7.2 7.2L6 12L4.8 7.2L0 6L4.8 4.8Z" />
      </svg>

      {/* Subtle top and bottom center diamond ticks */}
      <span className="absolute -top-[2.5px] left-1/2 -translate-x-1/2 w-1 h-1 rotate-45 bg-current opacity-70" />
      <span className="absolute -bottom-[2.5px] left-1/2 -translate-x-1/2 w-1 h-1 rotate-45 bg-current opacity-70" />
    </div>
  );
}
