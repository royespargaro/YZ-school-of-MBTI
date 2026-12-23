import {
  FUNCTIONS,
  getCompatibilityLevel,
  getRankedMatches,
  Lang,
  LETTER_INFO,
  MbtiCode,
  STACK_ROLE_GUIDES,
  TEMPERAMENTS,
  TYPE_POPULATION,
  TYPES,
  UI_COPY,
} from '../data/mbtiData';
import { MBTI_EMBLEM_SHAPES } from '../components/MbtiEmblem';
import { deriveStack, getLeanLevel, PairScore } from './scoring';

export const SHARE_CARD_WIDTH = 1080;
export const SHARE_CARD_HEIGHT = 1920;

const C = {
  bg: '#000000',
  silver: '#D8E0DF',
  body: '#B8C5C4',
  stone: '#9FB0B4',
  muted: '#82959A',
  hairline: 'rgba(216, 224, 223, 0.16)',
  hairlineSoft: 'rgba(216, 224, 223, 0.1)',
  tick: 'rgba(216, 224, 223, 0.5)',
  ring: 'rgba(216, 224, 223, 0.18)',
  track: 'rgba(216, 224, 223, 0.14)',
  centerTick: 'rgba(216, 224, 223, 0.6)',
};

const FONT = '"Manrope", system-ui, -apple-system, sans-serif';

function drawTrackedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  spacing: number,
  align: 'left' | 'center' | 'right' = 'left'
): void {
  if (!text) return;
  const chars = Array.from(text);
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalWidth =
    widths.reduce((sum, w) => sum + w, 0) + spacing * Math.max(0, chars.length - 1);

  let cursor = x;
  if (align === 'center') cursor = x - totalWidth / 2;
  else if (align === 'right') cursor = x - totalWidth;

  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], cursor, y);
    cursor += widths[i] + spacing;
  }
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
      continue;
    }

    if (current) lines.push(current);
    current = word;

    if (lines.length === maxLines - 1) {
      break;
    }
  }

  const usedWords = lines.reduce((sum, l) => sum + l.split(/\s+/).length, 0);
  const remaining = words.slice(usedWords).join(' ');
  if (remaining) {
    let last = remaining;
    while (ctx.measureText(last).width > maxWidth && last.length > 3) {
      const cut = last.lastIndexOf(' ');
      if (cut > 0) last = `${last.slice(0, cut).replace(/[.,;:\-–]+$/, '')}…`;
      else last = `${last.slice(0, -2)}…`;
    }
    lines.push(last);
  } else if (current && lines.length < maxLines) {
    lines.push(current);
  }

  return lines.slice(0, maxLines);
}

function drawEmblem(
  ctx: CanvasRenderingContext2D,
  code: MbtiCode,
  cx: number,
  cy: number,
  size: number,
  strokeWidth = 2.6,
  color = C.silver
): void {
  const shape = MBTI_EMBLEM_SHAPES[code];
  const scale = size / 100;
  ctx.save();
  ctx.translate(cx - size / 2, cy - size / 2);
  ctx.scale(scale, scale);
  ctx.strokeStyle = color;
  ctx.lineWidth = strokeWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const d of shape.paths) {
    ctx.stroke(new Path2D(d));
  }
  if (shape.circles) {
    for (const c of shape.circles) {
      ctx.beginPath();
      ctx.arc(c.cx, c.cy, c.r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawCornerTicks(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  len: number
): void {
  ctx.strokeStyle = C.tick;
  ctx.lineWidth = 2;
  ctx.beginPath();
  // Top-left
  ctx.moveTo(x, y + len);
  ctx.lineTo(x, y);
  ctx.lineTo(x + len, y);
  // Top-right
  ctx.moveTo(x + w - len, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + len);
  // Bottom-left
  ctx.moveTo(x, y + h - len);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x + len, y + h);
  // Bottom-right
  ctx.moveTo(x + w - len, y + h);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x + w, y + h - len);
  ctx.stroke();
}

function buildTypeCardCanvas(
  code: MbtiCode,
  lang: Lang,
  scores?: PairScore[]
): HTMLCanvasElement {
  const width = SHARE_CARD_WIDTH;
  const height = SHARE_CARD_HEIGHT;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const info = TYPES[code];
  const pop = TYPE_POPULATION[code];
  const fnStack = deriveStack(code);
  const temperament = TEMPERAMENTS[info.temperament];
  const copy = UI_COPY[lang];
  const hasScores = Boolean(scores && scores.length === 4);

  const frameX = 46;
  const frameY = 44;
  const frameW = width - frameX * 2;
  const frameH = height - frameY * 2;
  const padX = 104;
  const innerW = width - padX * 2;
  const cx = width / 2;

  // 1. True black archival canvas with quiet top-center silver sheen
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, width, height);

  const sheen = ctx.createRadialGradient(cx, 260, 20, cx, 320, 620);
  sheen.addColorStop(0, 'rgba(216, 224, 223, 0.065)');
  sheen.addColorStop(0.55, 'rgba(216, 224, 223, 0.018)');
  sheen.addColorStop(1, 'rgba(216, 224, 223, 0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, width, height);

  // Subtle bottom vignette sheen for vertical balance
  const bottomSheen = ctx.createRadialGradient(cx, height - 220, 20, cx, height - 200, 520);
  bottomSheen.addColorStop(0, 'rgba(216, 224, 223, 0.032)');
  bottomSheen.addColorStop(1, 'rgba(216, 224, 223, 0)');
  ctx.fillStyle = bottomSheen;
  ctx.fillRect(0, 0, width, height);

  // Outer editorial hairline frame & archival corner registration ticks
  ctx.strokeStyle = C.hairline;
  ctx.lineWidth = 1;
  ctx.strokeRect(frameX + 0.5, frameY + 0.5, frameW - 1, frameH - 1);
  drawCornerTicks(ctx, frameX, frameY, frameW, frameH, 20);

  // 2. Top masthead band
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = C.silver;
  ctx.font = `600 18px ${FONT}`;
  drawTrackedText(ctx, 'YZ SCHOOL OF MBTI', padX, 102, 2.8, 'left');

  const rightMasthead = hasScores
    ? lang === 'id'
      ? 'PROFIL PERSONAL'
      : 'PERSONAL PROFILE'
    : lang === 'id'
      ? 'ARSIP TIPE'
      : 'TYPE ARCHIVE';
  ctx.fillStyle = C.muted;
  ctx.font = `500 16px ${FONT}`;
  drawTrackedText(ctx, rightMasthead, width - padX, 102, 2.4, 'right');

  ctx.fillStyle = C.hairline;
  ctx.fillRect(padX, 128, innerW, 1);

  // 3. Hero centerpiece: roman/temperament, emblem stage, type code, title, summary
  const heroMeta = `${pop.roman}  ·  ${temperament.name[lang].toUpperCase()} (${temperament.letters[lang]})`;
  ctx.fillStyle = C.muted;
  ctx.font = `500 17px ${FONT}`;
  drawTrackedText(ctx, heroMeta, cx, 174, 2.4, 'center');

  // Delicate concentric stage ring behind the original emblem
  const emblemCy = 286;
  ctx.strokeStyle = C.ring;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.arc(cx, emblemCy, 90, 0, Math.PI * 2);
  ctx.stroke();

  drawEmblem(ctx, code, cx, emblemCy, 140, 2.65, C.silver);

  // Monumental 4-letter type code
  ctx.fillStyle = C.silver;
  ctx.font = `500 130px ${FONT}`;
  drawTrackedText(ctx, code, cx, 498, 4, 'center');

  // Archetype title (italic)
  let titleSize = 42;
  ctx.font = `italic 500 ${titleSize}px ${FONT}`;
  while (ctx.measureText(info.title[lang]).width > innerW && titleSize > 30) {
    titleSize -= 2;
    ctx.font = `italic 500 ${titleSize}px ${FONT}`;
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = C.silver;
  ctx.fillText(info.title[lang], cx, 554);

  // Multi-line summary (properly wrapped, never horizontally squished)
  ctx.font = `400 24px ${FONT}`;
  ctx.fillStyle = C.body;
  const summaryLines = wrapText(ctx, info.summary[lang], 790, 3);
  let y = 602;
  for (const line of summaryLines) {
    ctx.fillText(line, cx, y);
    y += 33;
  }

  // Quiet unboxed population & dominant stat line
  const statLine = `${pop.pct} ${copy.profile.populationLabel}  ·  ${copy.profile.dominantLabel}: ${pop.dominant}`;
  ctx.fillStyle = C.muted;
  ctx.font = `500 18px ${FONT}`;
  ctx.fillText(statLine, cx, y + 14);

  const div1Y = y + 48;
  ctx.fillStyle = C.hairline;
  ctx.fillRect(padX, div1Y, innerW, 1);

  // 4. Two-column hairline split: Strengths & Growth Edge
  const colGap = 52;
  const colW = (innerW - colGap) / 2;
  const col1X = padX;
  const col2X = padX + colW + colGap;

  ctx.textAlign = 'left';
  ctx.font = `600 16px ${FONT}`;
  ctx.fillStyle = C.muted;
  drawTrackedText(ctx, copy.profile.strengths.toUpperCase(), col1X, div1Y + 38, 2.2, 'left');
  drawTrackedText(ctx, copy.profile.growthEdge.toUpperCase(), col2X, div1Y + 38, 2.2, 'left');

  ctx.font = `400 19px ${FONT}`;
  const strengthLines = wrapText(ctx, info.strengths[lang], colW, 4);
  const growthLines = wrapText(ctx, info.growthEdge[lang], colW, 4);

  const bodyStartY = div1Y + 70;
  const bodyLH = 27;
  ctx.fillStyle = C.silver;
  strengthLines.forEach((line, i) => {
    ctx.fillText(line, col1X, bodyStartY + i * bodyLH);
  });

  ctx.fillStyle = C.body;
  growthLines.forEach((line, i) => {
    ctx.fillText(line, col2X, bodyStartY + i * bodyLH);
  });

  const maxColLines = Math.max(strengthLines.length, growthLines.length);
  const colBottomY = bodyStartY + (maxColLines - 1) * bodyLH + 10;

  // Vertical hairline separating Strengths & Growth Edge
  ctx.fillStyle = C.hairlineSoft;
  ctx.fillRect(padX + colW + colGap / 2, div1Y + 24, 1, colBottomY - (div1Y + 24));

  const div2Y = colBottomY + 30;
  ctx.fillStyle = C.hairline;
  ctx.fillRect(padX, div2Y, innerW, 1);

  // 5. Cognitive Function Stack with concise everyday explanations
  const stackKicker = lang === 'id' ? 'URUTAN FUNGSI' : 'COGNITIVE STACK';
  ctx.fillStyle = C.muted;
  ctx.font = `600 16px ${FONT}`;
  drawTrackedText(ctx, stackKicker, padX, div2Y + 38, 2.2, 'left');

  ctx.textAlign = 'right';
  ctx.fillStyle = C.silver;
  ctx.font = `500 18px ${FONT}`;
  ctx.fillText(fnStack.join('  →  '), width - padX, div2Y + 38);

  let rowY = div2Y + 64;
  const descX = padX + 94;
  const descMaxW = innerW - 94;

  fnStack.forEach((fnCode, idx) => {
    const fnInfo = FUNCTIONS[fnCode];
    const roleLabel = STACK_ROLE_GUIDES[idx].role[lang];

    // Row index + code
    ctx.textAlign = 'left';
    ctx.fillStyle = C.muted;
    ctx.font = `500 15px ${FONT}`;
    ctx.fillText(`0${idx + 1}`, padX, rowY + 27);

    ctx.fillStyle = C.silver;
    ctx.font = `600 28px ${FONT}`;
    ctx.fillText(fnCode, padX + 34, rowY + 30);

    // Function name
    ctx.fillStyle = C.silver;
    ctx.font = `600 21px ${FONT}`;
    ctx.fillText(fnInfo.name[lang], descX, rowY + 28);

    // Right-aligned role label
    ctx.textAlign = 'right';
    ctx.fillStyle = C.muted;
    ctx.font = `500 16px ${FONT}`;
    ctx.fillText(roleLabel, width - padX, rowY + 27);

    // Everyday short explanation
    ctx.textAlign = 'left';
    ctx.fillStyle = C.stone;
    ctx.font = `400 18px ${FONT}`;
    const descLines = wrapText(ctx, fnInfo.short[lang], descMaxW, 2);
    descLines.forEach((line, li) => {
      ctx.fillText(line, descX, rowY + 55 + li * 23);
    });

    const rowHeight = descLines.length > 1 ? 92 : 74;
    rowY += rowHeight;

    if (idx < fnStack.length - 1) {
      ctx.fillStyle = C.hairlineSoft;
      ctx.fillRect(padX, rowY - 5, innerW, 1);
      rowY += 9;
    }
  });

  const div3Y = rowY + 14;
  ctx.fillStyle = C.hairline;
  ctx.fillRect(padX, div3Y, innerW, 1);

  // 6. Footer divider anchor
  const footerDivY = 1782;
  const bottomSpaceTop = div3Y;
  const bottomSpaceHeight = footerDivY - bottomSpaceTop;

  if (hasScores && scores) {
    // Personal result mode: 4 center-anchored lean bars (zero percentages)
    const sectionKicker = lang === 'id' ? 'EMPAT HURUF PREFERENSI' : 'YOUR FOUR PREFERENCES';
    const contentHeight = 36 + 4 * 54;
    let barStartY = bottomSpaceTop + Math.max(36, (bottomSpaceHeight - contentHeight) / 2);

    ctx.textAlign = 'left';
    ctx.fillStyle = C.muted;
    ctx.font = `600 16px ${FONT}`;
    drawTrackedText(ctx, sectionKicker, padX, barStartY, 2.2, 'left');

    barStartY += 40;
    scores.forEach((s, idx) => {
      const yPos = barStartY + idx * 58;
      const wonLetter = s.letter;
      const letterName = LETTER_INFO[wonLetter].name[lang];
      const leanLabel = copy.profile.lean[getLeanLevel(s.d)];

      ctx.textAlign = 'left';
      ctx.fillStyle = C.silver;
      ctx.font = `600 19px ${FONT}`;
      ctx.fillText(`${wonLetter}  ·  ${letterName}`, padX, yPos);

      ctx.textAlign = 'right';
      ctx.fillStyle = C.body;
      ctx.font = `500 17px ${FONT}`;
      ctx.fillText(leanLabel, width - padX, yPos);

      // Track
      const trackY = yPos + 12;
      const trackH = 5;
      ctx.fillStyle = C.track;
      ctx.fillRect(padX, trackY, innerW, trackH);

      // Center anchor tick
      ctx.fillStyle = C.centerTick;
      ctx.fillRect(cx - 0.5, trackY - 5, 1, trackH + 10);

      // Pure Mist Silver bar growing left or right from center
      const fillRatio = Math.max(0.05, Math.min(1, Math.abs(s.d) / 2));
      const fillPx = fillRatio * (innerW / 2);
      ctx.fillStyle = C.silver;
      if (s.letter === s.pair[0]) {
        ctx.fillRect(cx - fillPx, trackY, fillPx, trackH);
      } else {
        ctx.fillRect(cx, trackY, fillPx, trackH);
      }

      // Faint opposing pole letter hints at outer ends
      ctx.font = `500 12px ${FONT}`;
      ctx.fillStyle = C.muted;
      ctx.textAlign = 'left';
      ctx.fillText(s.pair[0], padX, trackY + 20);
      ctx.textAlign = 'right';
      ctx.fillText(s.pair[1], width - padX, trackY + 20);
    });
  } else {
    // Type Archive mode: Top 3 compatible matches in clean 3-column layout
    const matches = getRankedMatches(code).slice(0, 3);
    const sectionKicker = lang === 'id' ? 'PALING COCOK' : 'BEST MATCHES';
    const contentHeight = 230;
    const blockTop = bottomSpaceTop + Math.max(38, (bottomSpaceHeight - contentHeight) / 2);

    ctx.textAlign = 'left';
    ctx.fillStyle = C.muted;
    ctx.font = `600 16px ${FONT}`;
    drawTrackedText(ctx, sectionKicker, padX, blockTop, 2.2, 'left');

    const matchColW = innerW / 3;
    const cardTop = blockTop + 46;

    matches.forEach((m, idx) => {
      const mInfo = TYPES[m.code];
      const tier = getCompatibilityLevel(m.pct);
      const colCenter = padX + matchColW * idx + matchColW / 2;

      if (idx > 0) {
        ctx.fillStyle = C.hairlineSoft;
        ctx.fillRect(padX + matchColW * idx, cardTop - 10, 1, 178);
      }

      drawEmblem(ctx, m.code, colCenter, cardTop + 30, 56, 2.9, C.silver);

      ctx.textAlign = 'center';
      ctx.fillStyle = C.silver;
      ctx.font = `500 34px ${FONT}`;
      ctx.fillText(m.code, colCenter, cardTop + 98);

      ctx.fillStyle = C.body;
      ctx.font = `italic 400 19px ${FONT}`;
      const mTitleLines = wrapText(ctx, mInfo.title[lang], matchColW - 36, 2);
      mTitleLines.forEach((line, li) => {
        ctx.fillText(line, colCenter, cardTop + 128 + li * 23);
      });

      ctx.fillStyle = C.muted;
      ctx.font = `500 16px ${FONT}`;
      ctx.fillText(`${tier.label[lang]} · ${m.pct}%`, colCenter, cardTop + 168 + (mTitleLines.length > 1 ? 14 : 0));
    });
  }

  // 7. Footer colophon
  ctx.fillStyle = C.hairline;
  ctx.fillRect(padX, footerDivY, innerW, 1);

  ctx.textAlign = 'left';
  ctx.fillStyle = C.silver;
  ctx.font = `500 19px ${FONT}`;
  ctx.fillText('yuqazette · yz-school-of-mbti', padX, 1830);

  const rightFooter = lang === 'id' ? 'Panduan 16 Tipe' : '16 Personalities Guide';
  ctx.textAlign = 'right';
  ctx.fillStyle = C.muted;
  ctx.font = `400 18px ${FONT}`;
  ctx.fillText(rightFooter, width - padX, 1830);

  return canvas;
}

async function waitForFonts(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return;
  try {
    await Promise.race([
      document.fonts.ready,
      new Promise<void>((resolve) => window.setTimeout(resolve, 1200)),
    ]);
  } catch {
    // Proceed with available fallback fonts
  }
}

export interface GeneratedCardAsset {
  dataUrl: string;
  blob: Blob | null;
  fileName: string;
}

export async function generateTypeCardAsset(
  code: MbtiCode,
  lang: Lang,
  scores?: PairScore[]
): Promise<GeneratedCardAsset> {
  await waitForFonts();
  const canvas = buildTypeCardCanvas(code, lang, scores);
  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((result) => resolve(result), 'image/png')
  );
  return {
    dataUrl,
    blob,
    fileName: `YZ-MBTI-${code}.png`,
  };
}

export function downloadCardAsset(asset: GeneratedCardAsset): void {
  const link = document.createElement('a');
  link.download = asset.fileName;
  link.href = asset.dataUrl;
  link.click();
}

export async function shareCardAsset(
  asset: GeneratedCardAsset,
  code: MbtiCode,
  lang: Lang
): Promise<'shared' | 'downloaded'> {
  if (asset.blob && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    const file = new File([asset.blob], asset.fileName, { type: 'image/png' });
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

  downloadCardAsset(asset);
  return 'downloaded';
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
  const asset = await generateTypeCardAsset(code, lang, scores);
  return shareCardAsset(asset, code, lang);
}
