import { useEffect, useRef } from 'react';
import {
  Lang,
  MbtiCode,
  TEMPERAMENT_ORDER,
  TEMPERAMENT_TYPES,
  TYPES,
} from '../data/mbtiData';
import { MbtiEmblem } from './MbtiEmblem';

interface MbtiTickerProps {
  lang: Lang;
  onSelectType: (code: MbtiCode) => void;
}

// Interleave across temperaments for a varied sequence of silhouettes
const TICKER_ORDER: MbtiCode[] = [0, 1, 2, 3].flatMap((slot) =>
  TEMPERAMENT_ORDER.map((temp) => TEMPERAMENT_TYPES[temp][slot])
);

const SPEED_PX_PER_SEC = 44;

export function MbtiTicker({ lang, onSelectType }: MbtiTickerProps) {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  const ariaLabel =
    lang === 'id' ? '16 tipe MBTI dan emblem' : 'All 16 MBTI types and emblems';

  useEffect(() => {
    let rafId = 0;
    let lastTime = 0;
    let offset = 0;

    const tick = (now: number) => {
      if (!lastTime) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const marquee = marqueeRef.current;
      const track = trackRef.current;

      if (marquee && track && !pausedRef.current) {
        const trackWidth = track.offsetWidth;
        if (trackWidth > 0) {
          offset += SPEED_PX_PER_SEC * dt;
          if (offset >= trackWidth) {
            offset -= trackWidth;
          }
          marquee.style.transform = `translate3d(-${offset.toFixed(2)}px, 0, 0)`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const renderTrack = (clone = false) => (
    <div
      ref={clone ? undefined : trackRef}
      className="yz-ticker__track"
      aria-hidden={clone ? true : undefined}
    >
      {TICKER_ORDER.map((code) => {
        const title = TYPES[code].title[lang];
        return (
          <a
            key={`${clone ? 'clone' : 'main'}-${code}`}
            href={`#type-${code.toLowerCase()}`}
            tabIndex={clone ? -1 : 0}
            onClick={(e) => {
              e.preventDefault();
              onSelectType(code);
            }}
            aria-label={`${code} — ${title}`}
            className="yz-ticker__item"
          >
            <MbtiEmblem
              code={code}
              className="yz-ticker__emblem"
              strokeWidth={3.8}
            />
            <span className="yz-ticker__code">{code}</span>
          </a>
        );
      })}
    </div>
  );

  return (
    <div
      className="yz-ticker"
      role="region"
      aria-label={ariaLabel}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') pausedRef.current = true;
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') pausedRef.current = false;
      }}
    >
      <div ref={marqueeRef} className="yz-ticker__marquee">
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </div>
  );
}
