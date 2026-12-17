import { MbtiCode } from '../data/mbtiData';

interface EmblemShape {
  paths: readonly string[];
  circles?: readonly { cx: number; cy: number; r: number }[];
}

export const MBTI_EMBLEM_SHAPES: Record<MbtiCode, EmblemShape> = {
  INTJ: {
    paths: ['M50 24V86M50 24L64 44H36ZM22 52Q22 76 50 76Q78 76 78 52'],
    circles: [{ cx: 50, cy: 16, r: 4 }],
  },
  INTP: {
    paths: ['M34 50A16 16 0 1 0 66 50A16 16 0 1 0 34 50M50 34L64 58H36ZM22 26Q42 50 22 74M78 26Q58 50 78 74'],
  },
  ENTJ: {
    paths: [
      'M50 12L62 25 50 38 38 25ZM50 38V86M22 24C21 50 34 58 50 58C66 58 79 50 78 24M28 32Q39 43 50 46Q61 43 72 32M28 79L50 68 72 79',
    ],
  },
  ENTP: {
    paths: ['M34 20C80 34 20 66 66 80M66 20C20 34 80 66 34 80M50 14V86'],
  },
  INFJ: {
    paths: ['M18 46Q50 14 82 46Q50 78 18 46M50 62V86M36 76H64M50 14V30'],
    circles: [{ cx: 50, cy: 46, r: 9 }],
  },
  INFP: {
    paths: ['M50 86V48C30 48 22 30 30 18C34 34 48 32 50 48C52 32 66 34 70 18C78 30 70 48 50 48M28 68Q50 84 72 68'],
    circles: [{ cx: 50, cy: 24, r: 4 }],
  },
  ENFJ: {
    paths: ['M24 58A26 26 0 0 1 76 58M16 58H84M50 22V12M28 30L20 22M72 30L80 22M50 58V86'],
    circles: [{ cx: 50, cy: 48, r: 7 }],
  },
  ENFP: {
    paths: ['M50 50C50 30 68 28 68 40M50 50C70 50 72 68 60 68M50 50C50 70 32 72 32 60M50 50C30 50 28 32 40 32'],
    circles: [
      { cx: 50, cy: 16, r: 4 },
      { cx: 84, cy: 50, r: 4 },
      { cx: 50, cy: 84, r: 4 },
      { cx: 16, cy: 50, r: 4 },
    ],
  },
  ISTJ: {
    paths: ['M26 20H74M26 80H74M34 20Q62 50 34 80M66 20Q38 50 66 80M50 20V80'],
  },
  ISFJ: {
    paths: ['M20 40Q20 76 50 86Q80 76 80 40M50 14L68 38 50 66 32 38Z'],
    circles: [{ cx: 50, cy: 40, r: 5 }],
  },
  ESTJ: {
    paths: ['M50 16V84M20 28H80M20 28L12 52Q20 62 28 52L20 28M80 28L72 52Q80 62 88 52L80 28M34 84H66'],
  },
  ESFJ: {
    paths: ['M50 84C26 70 14 52 22 38C30 26 46 30 50 44C54 30 70 26 78 38C86 52 74 70 50 84M30 20Q50 6 70 20'],
    circles: [{ cx: 50, cy: 62, r: 5 }],
  },
  ISTP: {
    paths: ['M36 15C27 28 33 43 50 43C67 43 73 28 64 15M50 27V64M22 52H78M34 86L50 64 66 86'],
  },
  ISFP: {
    paths: ['M50 12C66 34 74 44 74 58A24 24 0 0 1 26 58C26 44 34 34 50 12M36 60Q43 50 50 60Q57 70 64 60'],
  },
  ESTP: {
    paths: ['M50 12L66 40H34ZM50 40V88M18 36Q22 68 50 68Q78 68 82 36'],
  },
  ESFP: {
    paths: ['M50 32Q40 22 50 10Q60 22 50 32M68 50Q78 40 90 50Q78 60 68 50M50 68Q60 78 50 90Q40 78 50 68M32 50Q22 60 10 50Q22 40 32 50'],
    circles: [{ cx: 50, cy: 50, r: 9 }],
  },
};

interface MbtiEmblemProps {
  code: MbtiCode;
  className?: string;
  strokeWidth?: number;
}

export function MbtiEmblem({
  code,
  className = 'w-10 h-10',
  strokeWidth = 3.6,
}: MbtiEmblemProps) {
  const shape = MBTI_EMBLEM_SHAPES[code];
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      {shape.paths.map((d, idx) => (
        <path key={idx} d={d} />
      ))}
      {shape.circles?.map((c, idx) => (
        <circle key={idx} cx={c.cx} cy={c.cy} r={c.r} />
      ))}
    </svg>
  );
}
