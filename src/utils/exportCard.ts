import { Lang, LETTER_INFO, MbtiCode, TEMPERAMENTS, TYPES, UI_COPY } from '../data/mbtiData';
import { MBTI_EMBLEM_SHAPES } from '../components/MbtiEmblem';
import { deriveStack, getLeanLevel, PairScore } from './scoring';

function buildTypeCardCanvas(
  code: MbtiCode,
  lang: Lang,
  scores?: PairScore[]
): HTMLCanvasElement {
  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const info = TYPES[code];
  const fnStack = deriveStack(code);
  const temperament = TEMPERAMENTS[info.temperament];
  const copy = UI_COPY[lang];

  // Background midnight-slate canvas with subtle abyssal cerulean gradient
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#111314');
  bgGrad.addColorStop(0.55, '#151B1E');
  bgGrad.addColorStop(1, '#111314');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Vellum inset frame with subtle pelagic teal depth
  ctx.fillStyle = '#151B1E';
  ctx.fillRect(40, 40, width - 80, height - 80);

  const glowGrad = ctx.createRadialGradient(width - 140, 80, 20, width - 140, 80, 520);
  glowGrad.addColorStop(0, 'rgba(6, 79, 110, 0.28)');
  glowGrad.addColorStop(1, 'rgba(6, 79, 110, 0)');
  ctx.fillStyle = glowGrad;
  ctx.fillRect(40, 40, width - 80, height - 80);

  ctx.strokeStyle = 'rgba(245, 236, 194, 0.14)';
  ctx.lineWidth = 1;
  ctx.strokeRect(40.5, 40.5, width - 81, height - 81);

  // Top deep-teal to parchment rule
  const ruleGrad = ctx.createLinearGradient(40, 0, width - 40, 0);
  ruleGrad.addColorStop(0, '#064F6E');
  ruleGrad.addColorStop(0.5, '#74AFC6');
  ruleGrad.addColorStop(1, '#F5ECC2');
  ctx.fillStyle = ruleGrad;
  ctx.fillRect(40, 40, width - 80, 3);

  // Subtle geometric wave motif
  ctx.strokeStyle = 'rgba(116, 175, 198, 0.16)';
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
  ctx.fillStyle = '#B4B7A4';
  ctx.font = '600 16px "DM Sans", system-ui, sans-serif';
  ctx.fillText('YZ SCHOOL OF MBTI', 84, 96);

  const tempText = `${temperament.name[lang].toUpperCase()} · ${temperament.letters[lang]}`;
  const textW = ctx.measureText(tempText).width;
  ctx.fillText(tempText, width - 84 - textW, 96);

  // Horizontal hairline under masthead
  ctx.fillStyle = 'rgba(245, 236, 194, 0.12)';
  ctx.fillRect(84, 118, width - 168, 1);

  // Geometric emblem left of the 4-letter type code
  const emblemShape = MBTI_EMBLEM_SHAPES[code];
  ctx.save();
  ctx.translate(84, 156);
  ctx.scale(1.12, 1.12);
  ctx.strokeStyle = '#74AFC6';
  ctx.lineWidth = 3.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'miter';
  for (const d of emblemShape.paths) {
    ctx.stroke(new Path2D(d));
  }
  if (emblemShape.circles) {
    for (const c of emblemShape.circles) {
      ctx.beginPath();
      ctx.arc(c.cx, c.cy, c.r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Monumental 4-letter type code
  ctx.fillStyle = '#F5ECC2';
  ctx.font = '500 132px "Playfair Display", Georgia, serif';
  ctx.fillText(code, 224, 268);

  // Archetype title
  ctx.fillStyle = '#74AFC6';
  ctx.font = 'italic 500 38px "Playfair Display", Georgia, serif';
  ctx.fillText(info.title[lang], 84, 326);

  // Summary prose
  ctx.fillStyle = '#B4B7A4';
  ctx.font = '400 20px "DM Sans", system-ui, sans-serif';
  ctx.fillText(info.summary[lang], 84, 372, 620);

  // Cognitive function stack signature
  ctx.fillStyle = '#F5ECC2';
  ctx.font = '500 22px "Playfair Display", Georgia, serif';
  ctx.fillText(fnStack.join('  →  '), 84, 434);

  // Right column: Center-anchored lean bars (zero percentages)
  if (scores && scores.length === 4) {
    const startX = 760;
    const barW = 356;
    scores.forEach((s, idx) => {
      const y = 178 + idx * 72;
      const wonLetter = s.letter;
      const letterName = LETTER_INFO[wonLetter].name[lang];
      const leanLabel = copy.profile.lean[getLeanLevel(s.d)];

      ctx.fillStyle = '#F5ECC2';
      ctx.font = '700 16px "DM Sans", system-ui, sans-serif';
      ctx.fillText(`${wonLetter} · ${letterName}`, startX, y);

      ctx.fillStyle = '#B4B7A4';
      ctx.font = '500 14px "DM Sans", system-ui, sans-serif';
      const lw = ctx.measureText(leanLabel).width;
      ctx.fillText(leanLabel, startX + barW - lw, y);

      // 6px track
      ctx.fillStyle = 'rgba(245, 236, 194, 0.12)';
      ctx.fillRect(startX, y + 12, barW, 6);

      // 1px center tick
      ctx.fillStyle = 'rgba(245, 236, 194, 0.5)';
      ctx.fillRect(startX + barW / 2, y + 8, 1, 14);

      // Deep teal fill growing left or right from center
      const fillPct = Math.max(4, (Math.abs(s.d) / 2) * 50);
      const fillPx = (fillPct / 100) * barW;
      ctx.fillStyle = '#74AFC6';
      if (s.letter === s.pair[0]) {
        ctx.fillRect(startX + barW / 2 - fillPx, y + 12, fillPx, 6);
      } else {
        ctx.fillRect(startX + barW / 2, y + 12, fillPx, 6);
      }
    });
  }

  // Footer colophon
  ctx.fillStyle = '#B4B7A4';
  ctx.font = '400 14px "DM Sans", system-ui, sans-serif';
  ctx.fillText('yuqazette · yz-school-of-mbti', 84, 558);

  return canvas;
}

export function downloadTypeCardPng(
  code: MbtiCode,
  lang: Lang,
  scores?: PairScore[]
): void {
  const canvas = buildTypeCardCanvas(code, lang, scores);
  const link = document.createElement('a');
  link.download = `YZ-MBTI-${code}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export async function shareOrDownloadTypeCard(
  code: MbtiCode,
  lang: Lang,
  scores?: PairScore[]
): Promise<'shared' | 'downloaded'> {
  const canvas = buildTypeCardCanvas(code, lang, scores);
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((result) => resolve(result), 'image/png')
  );

  if (blob && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    const file = new File([blob], `YZ-MBTI-${code}.png`, { type: 'image/png' });
    const canShareFiles =
      typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] });
    if (canShareFiles) {
      try {
        await navigator.share({
          title: `YZ school of MBTI — ${code}`,
          text: `${code} · ${TYPES[code].title[lang]}`,
          files: [file],
        });
        return 'shared';
      } catch {
        // User cancelled or share failed; fall back to PNG download below
      }
    }
  }

  downloadTypeCardPng(code, lang, scores);
  return 'downloaded';
}
