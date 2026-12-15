const FOOT_TOP =
  'M0 43 L48 56 L96 35 L144 42 L192 48 L240 40 L288 52 L336 38 L384 50 L432 53 L480 42 L528 53 L576 30 L624 37 L672 59 L720 17';
const FOOT_SECONDARY =
  'M0 79 L48 72 L96 82 L144 68 L192 75 L240 79 L288 80 L336 69 L384 66 L432 92 L480 92 L528 67 L576 84 L624 66 L672 88 L720 71';

const OFFSETS = [0, 6, 12, 18, 24, 30, 36, 42];

export function WaveFooter() {
  return (
    <svg
      className="no-print block w-full h-[52px] mt-2 pointer-events-none [mask-image:linear-gradient(90deg,transparent,#000_20%,#000_80%,transparent)]"
      viewBox="0 0 720 120"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <g fill="none" stroke="var(--color-ivory)" strokeWidth="0.55">
        {OFFSETS.map((dy, idx) => (
          <path
            key={`f1-${dy}`}
            d={FOOT_TOP}
            transform={`translate(0 ${dy})`}
            opacity={Number((0.18 - idx * 0.018).toFixed(2))}
          />
        ))}
      </g>
      <g fill="none" stroke="var(--color-amber-gold)" strokeWidth="0.8">
        {OFFSETS.map((dy, idx) => (
          <path
            key={`f2-${dy}`}
            d={FOOT_SECONDARY}
            transform={`translate(0 ${dy})`}
            opacity={Number((0.22 - idx * 0.024).toFixed(2))}
          />
        ))}
      </g>
    </svg>
  );
}
