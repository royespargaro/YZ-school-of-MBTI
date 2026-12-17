import { useId } from 'react';
import { Lang, UI_COPY } from '../data/mbtiData';

interface EngravedPlateProps {
  lang: Lang;
  prominent?: boolean;
}

const TOP_WAVE =
  'M0 118 L48 163 L96 157 L144 104 L192 135 L240 165 L288 148 L336 168 L384 162 L432 96 L480 165 L528 89 L576 148 L624 121 L672 158 L720 117';
const MID_WAVE =
  'M0 190 L48 226 L96 226 L144 216 L192 185 L240 195 L288 185 L336 232 L384 215 L432 167 L480 174 L528 186 L576 171 L624 204 L672 169 L720 200';
const LOW_WAVE =
  'M0 268 L48 276 L96 262 L144 265 L192 263 L240 274 L288 266 L336 246 L384 261 L432 244 L480 240 L528 246 L576 269 L624 251 L672 254 L720 281';

const JUNG_SILHOUETTE =
  'M150 52C196 46 236 74 240 124C243 153 232 174 221 190C216 208 220 226 232 240C262 250 286 276 296 330H62C70 292 92 266 122 254C128 244 128 236 126 230C112 234 98 232 94 222C91 214 96 209 94 205C88 203 88 198 93 195C85 192 84 187 90 182C92 178 90 174 86 172C77 172 70 170 72 163C78 153 88 142 94 131C93 124 92 119 95 114C98 84 118 56 150 52Z';

const OFFSETS = [0, 6, 12, 18, 24, 30, 36, 42];
const HATCH_LINES = Array.from({ length: 53 }, (_, idx) => 40 + idx * 4.615);
const SHADE_CURVES = Array.from({ length: 10 }, (_, idx) => ({
  x0: 150 + idx * 6,
  y0: 58 + idx * 2,
  cx1: 205 + idx * 3,
  cy1: 80 + idx * 5,
  cx2: 235,
  cy2: 130 + idx * 4,
  x1: 190 + idx * 3,
  y1: 225 + idx,
}));

export function EngravedPlate({ lang, prominent = true }: EngravedPlateProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `hc-${uid}`;
  const maskGradId = `mg-${uid}`;
  const svgMaskId = `sm-${uid}`;

  const label = UI_COPY[lang].engravedAlt;

  return (
    <div
      aria-hidden="true"
      data-prominent={prominent ? 'true' : 'false'}
      className={`yz-engraved-plate no-print pointer-events-none select-none absolute top-0 right-0 z-0 w-[340px] sm:w-[540px] md:w-[680px] lg:w-[760px] h-[300px] sm:h-[420px] md:h-[520px] lg:h-[580px] overflow-hidden transition-opacity duration-300 [mask-image:radial-gradient(ellipse_96%_94%_at_76%_38%,rgba(0,0,0,0.96)_48%,rgba(0,0,0,0.72)_76%,transparent_100%)] ${
        prominent ? 'yz-engraved-plate--prominent opacity-95 sm:opacity-100' : 'opacity-40 sm:opacity-48'
      }`}
    >
      <svg
        className="block w-full h-full"
        viewBox="240 -10 480 375"
        preserveAspectRatio="xMaxYMin slice"
        role="img"
        aria-label={label}
      >
        <defs>
          <clipPath id={clipId}>
            <path d={JUNG_SILHOUETTE} />
          </clipPath>
          <radialGradient id={`glow-${uid}`} cx="0.72" cy="0.38" r="0.55">
            <stop offset="0%" stopColor="#0B6A89" stopOpacity="0.3" />
            <stop offset="55%" stopColor="#0B6A89" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={maskGradId} x1="1" y1="0" x2="0" y2="0.95">
            <stop offset="0" stopColor="white" stopOpacity="1" />
            <stop offset="0.74" stopColor="white" stopOpacity="0.88" />
            <stop offset="1" stopColor="white" stopOpacity="0.12" />
          </linearGradient>
          <mask id={svgMaskId}>
            <rect x="240" y="-10" width="480" height="375" fill={`url(#${maskGradId})`} />
          </mask>
        </defs>

        <g mask={`url(#${svgMaskId})`}>
          <rect x="240" y="-10" width="480" height="375" fill={`url(#glow-${uid})`} />
          <g fill="none" stroke="var(--color-stone)" strokeWidth="0.85">
            {OFFSETS.map((dy, idx) => (
              <path
                key={`top-${dy}`}
                d={TOP_WAVE}
                transform={`translate(0 ${dy})`}
                opacity={Number((0.32 - idx * 0.025).toFixed(2))}
              />
            ))}
          </g>

          <g fill="none" stroke="var(--color-mirror)" strokeWidth="0.9">
            {OFFSETS.map((dy, idx) => (
              <path
                key={`mid-${dy}`}
                d={MID_WAVE}
                transform={`translate(0 ${dy})`}
                opacity={Number((0.34 - idx * 0.028).toFixed(2))}
              />
            ))}
          </g>

          <g fill="none" stroke="var(--color-silver)" strokeWidth="0.8">
            {OFFSETS.map((dy, idx) => (
              <path
                key={`low-${dy}`}
                d={LOW_WAVE}
                transform={`translate(0 ${dy})`}
                opacity={Number((0.26 - idx * 0.022).toFixed(2))}
              />
            ))}
          </g>

          <g transform="translate(360 12)">
            <path d={JUNG_SILHOUETTE} fill="#031218" fillOpacity="0.92" />
            <g clipPath={`url(#${clipId})`}>
              <g fill="none" stroke="var(--color-silver)" strokeWidth="0.85">
                {HATCH_LINES.map((y) => (
                  <path key={y} d={`M50 ${y.toFixed(1)}q100 33.6 200 -21.6`} opacity="0.62" />
                ))}
              </g>
              <g fill="none" stroke="var(--color-ink)" strokeWidth="1.75">
                {SHADE_CURVES.map((c, idx) => (
                  <path
                    key={idx}
                    d={`M${c.x0} ${c.y0}C${c.cx1} ${c.cy1} ${c.cx2} ${c.cy2} ${c.x1} ${c.y1}`}
                    opacity="0.78"
                  />
                ))}
              </g>
            </g>

            <g fill="none" stroke="var(--color-silver)" strokeLinecap="round" strokeWidth="1.75">
              <path d="M96 132q12-7 28-2M103 141q7-3 13 0" />
              <circle cx="110" cy="145" r="13" stroke="var(--color-mirror)" strokeWidth="1.65" />
              <path d="M123 142q22-8 55 4M97 143l-6-2" stroke="var(--color-mirror)" strokeWidth="1.55" />
              <path d="M176 146c14-12 26 4 18 20-4 8-10 10-14 8M181 152c7-3 9 6 4 12" />
              <path d="M90 183q16-6 30 7M92 186q13 0 23 7M96 205q8 3 16 1M126 230q30-8 48-42" />
              <path d="M122 254l34 44 28-52M232 240l-42 62-34-4M156 298l-6 32M166 262l-10 36" />
              <path d="M150 56q-34 8-48 50M162 60q-26 6-40 28M238 118q-22-4-34 20M232 158q-18 4-20 30M200 70q-18 22-6 48" />
            </g>

            <g fill="#06222D" stroke="var(--color-mirror)" strokeWidth="1.5">
              <path d="M93 197q-18 8-30 24l5 4q11-13 28-20z" />
              <path d="M42 214h30l-3 30q-12 9-23 0z" />
            </g>

            <path
              fill="none"
              stroke="var(--color-silver)"
              strokeWidth="1.35"
              opacity="0.72"
              d="M56 208c-14-14 8-22-4-38s4-26 0-40"
            />
            <path
              fill="none"
              stroke="var(--color-mirror)"
              strokeWidth="1.85"
              opacity="0.92"
              d="M150 52C118 56 98 84 95 114C92 119 93 124 94 131C88 142 78 153 72 163C70 170 77 172 86 172"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
