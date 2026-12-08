import { Lang, MbtiCode, TEMPERAMENTS, TYPES } from '../data/mbtiData';
import { deriveStack, PairScore } from './scoring';

export function downloadTypeCardPng(
  code: MbtiCode,
  lang: Lang,
  scores?: PairScore[]
): void {
  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const info = TYPES[code];
  const fnStack = deriveStack(code);
  const temperament = TEMPERAMENTS.find((t) => t.id === info.temperament);

  // Background ink canvas
  ctx.fillStyle = '#12110F';
  ctx.fillRect(0, 0, width, height);

  // Subtle vellum inset frame
  ctx.fillStyle = '#191714';
  ctx.fillRect(40, 40, width - 80, height - 80);

  ctx.strokeStyle = 'rgba(243, 239, 230, 0.14)';
  ctx.lineWidth = 1;
  ctx.strokeRect(40.5, 40.5, width - 81, height - 81);

  // Top amber accent rule
  ctx.fillStyle = '#D99B43';
  ctx.fillRect(40, 40, width - 80, 3);

  // Top wave motif (subtle)
  ctx.strokeStyle = 'rgba(217, 155, 67, 0.16)';
  ctx.lineWidth = 1;
  for (let offset = 0; offset < 4; offset++) {
    ctx.beginPath();
    const yBase = 485 + offset * 8;
    for (let x = 40; x <= width - 40; x += 60) {
      const y = yBase + Math.sin(x * 0.015 + offset) * 14;
      if (x === 40) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Masthead text
  ctx.fillStyle = '#A8A298';
  ctx.font = '600 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('YZ SCHOOL OF MBTI', 84, 96);

  if (temperament) {
    const tempText = temperament.id;
    const textW = ctx.measureText(tempText).width;
    ctx.fillText(tempText, width - 84 - textW, 96);
  }

  // Horizontal hairline under masthead
  ctx.fillStyle = 'rgba(243, 239, 230, 0.12)';
  ctx.fillRect(84, 118, width - 168, 1);

  // Monumental 4-letter type code
  ctx.fillStyle = '#F3EFE6';
  ctx.font = '500 132px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(code, 84, 268);

  // Archetype title
  ctx.fillStyle = '#D99B43';
  ctx.font = 'italic 500 38px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(info.title[lang], 84, 326);

  // Summary prose
  ctx.fillStyle = '#A8A298';
  ctx.font = '400 20px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(info.summary[lang], 84, 372, 620);

  // Cognitive function stack signature
  ctx.fillStyle = '#F3EFE6';
  ctx.font = '500 22px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(fnStack.join('  →  '), 84, 434);

  // Right column: Dichotomy breakdown if available
  if (scores && scores.length === 4) {
    const startX = 760;
    const barW = 356;
    scores.forEach((s, idx) => {
      const y = 178 + idx * 72;
      const leftLabel = `${s.firstPct}% ${s.pair[0]}`;
      const rightLabel = `${s.secondPct}% ${s.pair[1]}`;

      ctx.fillStyle = s.letter === s.pair[0] ? '#F3EFE6' : '#A8A298';
      ctx.font = '600 15px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(leftLabel, startX, y);

      ctx.fillStyle = s.letter === s.pair[1] ? '#F3EFE6' : '#A8A298';
      const rw = ctx.measureText(rightLabel).width;
      ctx.fillText(rightLabel, startX + barW - rw, y);

      // Track
      ctx.fillStyle = 'rgba(243, 239, 230, 0.12)';
      ctx.fillRect(startX, y + 12, barW, 5);

      // Center tick
      ctx.fillStyle = 'rgba(243, 239, 230, 0.4)';
      ctx.fillRect(startX + barW / 2 - 1, y + 8, 2, 13);

      // Active fill from center
      ctx.fillStyle = '#D99B43';
      if (s.letter === s.pair[0]) {
        const len = Math.max(4, ((s.firstPct - 50) / 50) * (barW / 2));
        ctx.fillRect(startX + barW / 2 - len, y + 12, len, 5);
      } else {
        const len = Math.max(4, ((s.secondPct - 50) / 50) * (barW / 2));
        ctx.fillRect(startX + barW / 2, y + 12, len, 5);
      }
    });
  }

  // Footer colophon
  ctx.fillStyle = '#A8A298';
  ctx.font = '400 14px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('yuqazette · yz-school-of-mbti', 84, 558);

  const link = document.createElement('a');
  link.download = `YZ-MBTI-${code}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
