import {
  BrandAnalysisProfile,
  MockupTemplateDefinition,
  MockupVariantConfig,
} from '../types';
import { hexWithAlpha } from './brandMockupEngine';
import { exportCanvasAsPng, sanitizeFilename } from './pngExporter';

export interface MockupExportResult {
  ok: boolean;
  filename: string;
  dataUrl?: string;
  error?: string;
}

function loadImageAsync(src?: string): Promise<HTMLImageElement | null> {
  if (!src || !src.trim()) return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    if (!src.startsWith('data:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img.naturalWidth > 0 ? img : null);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawSymbolOnCtx(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
  iconName: string,
  cx: number,
  cy: number,
  size: number,
  color: string
) {
  if (logoImg) {
    const aspect = logoImg.naturalWidth / logoImg.naturalHeight;
    let w = size;
    let h = size;
    if (aspect > 1) {
      h = size / aspect;
    } else {
      w = size * aspect;
    }
    ctx.drawImage(logoImg, cx - w / 2, cy - h / 2, w, h);
    return;
  }

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.08);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const r = size / 2;

  switch (iconName.toLowerCase()) {
    case 'leaf':
    case 'sprout': {
      ctx.beginPath();
      ctx.moveTo(cx, cy + r * 0.78);
      ctx.quadraticCurveTo(cx + r * 0.85, cy, cx, cy - r * 0.78);
      ctx.quadraticCurveTo(cx - r * 0.85, cy, cx, cy + r * 0.78);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy + r * 0.75);
      ctx.lineTo(cx, cy - r * 0.65);
      ctx.stroke();
      break;
    }
    case 'gem': {
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.7, cy - r * 0.15);
      ctx.lineTo(cx - r * 0.38, cy - r * 0.68);
      ctx.lineTo(cx + r * 0.38, cy - r * 0.68);
      ctx.lineTo(cx + r * 0.7, cy - r * 0.15);
      ctx.lineTo(cx, cy + r * 0.78);
      ctx.closePath();
      ctx.stroke();
      break;
    }
    case 'sparkles':
    case 'zap': {
      ctx.beginPath();
      ctx.moveTo(cx + r * 0.1, cy - r * 0.78);
      ctx.lineTo(cx - r * 0.48, cy + r * 0.04);
      ctx.lineTo(cx + r * 0.02, cy + r * 0.04);
      ctx.lineTo(cx - r * 0.1, cy + r * 0.78);
      ctx.lineTo(cx + r * 0.48, cy - r * 0.04);
      ctx.lineTo(cx - r * 0.02, cy - r * 0.04);
      ctx.closePath();
      ctx.fill();
      break;
    }
    default: {
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
      ctx.stroke();
      ctx.font = `700 ${Math.round(size * 0.54)}px "Plus Jakarta Sans", Arial, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText((iconName || 'S').charAt(0).toUpperCase(), cx, cy + 1);
      break;
    }
  }
  ctx.restore();
}

function drawSceneBackdrop(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  analysis: BrandAnalysisProfile,
  variant: MockupVariantConfig,
  lighting: 'light' | 'dark'
) {
  const isDark = lighting === 'dark' || variant.surfaceTone === 'dark';
  const grad = ctx.createRadialGradient(
    x + w * 0.45,
    y + h * 0.25,
    w * 0.05,
    x + w * 0.5,
    y + h * 0.5,
    w * 0.8
  );

  if (isDark) {
    grad.addColorStop(0, hexWithAlpha(analysis.primaryColor, 0.28));
    grad.addColorStop(0.55, '#101623');
    grad.addColorStop(1, '#080B12');
  } else if (variant.surfaceTone === 'brand') {
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(0.6, analysis.softBgColor);
    grad.addColorStop(1, hexWithAlpha(analysis.accentColor, 0.28));
  } else {
    grad.addColorStop(0, '#F8FAFC');
    grad.addColorStop(0.6, '#EAEEF3');
    grad.addColorStop(1, '#DCE1E9');
  }

  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
): { scale: number; ox: number; oy: number } {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  const ox = x + (w - dw) / 2;
  const oy = y + (h - dh) / 2;
  ctx.drawImage(img, ox, oy, dw, dh);
  return { scale, ox, oy };
}

async function renderMockupIntoRect(
  ctx: CanvasRenderingContext2D,
  mockupId: string,
  analysis: BrandAnalysisProfile,
  variant: MockupVariantConfig,
  lighting: 'light' | 'dark',
  rx: number,
  ry: number,
  rw: number,
  rh: number,
  logoImg: HTMLImageElement | null,
  photoAssets: {
    box: HTMLImageElement | null;
    mug: HTMLImageElement | null;
    phone: HTMLImageElement | null;
    tshirt: HTMLImageElement | null;
  }
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(rx, ry, rw, rh);
  ctx.clip();

  const {
    brandName,
    slogan,
    iconName,
    primaryColor,
    secondaryColor,
    accentColor,
    softBgColor,
    onPrimaryText,
    onAccentText,
    typography,
    contact,
    featuredOffering,
    sectorFocus,
  } = analysis;

  const displayName = typography.uppercaseName ? brandName.toUpperCase() : brandName;
  const isDark = lighting === 'dark' || variant.surfaceTone === 'dark';
  const isBrandTone = variant.surfaceTone === 'brand';

  // PHOTOGRAPHIC STUDIO MOCKUPS
  if (mockupId === 'rigid-box' && photoAssets.box) {
    const { scale, ox, oy } = drawCoverImage(ctx, photoAssets.box, rx, ry, rw, rh);
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    // Top Lid (Left=(117,160), u=(243,-61), v=(154,97)) mapped from 300x300
    ctx.transform(
      0.81 * scale,
      -0.2033 * scale,
      0.5133 * scale,
      0.3233 * scale,
      ox + 117 * scale,
      oy + 160 * scale
    );
    if (isBrandTone) {
      ctx.fillStyle = hexWithAlpha(softBgColor, 0.85);
      ctx.fillRect(0, 0, 300, 300);
    }
    ctx.fillStyle = primaryColor;
    ctx.fillRect(0, 24, 300, 16);
    ctx.beginPath();
    ctx.arc(150, 128, 40, 0, Math.PI * 2);
    ctx.fill();
    drawSymbolOnCtx(ctx, logoImg, iconName, 150, 128, 46, onPrimaryText);
    ctx.fillStyle = '#0F172A';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `${typography.headingWeight} 24px ${typography.canvasHeadingFamily}`;
    ctx.fillText(displayName.slice(0, 18), 150, 200);
    ctx.fillStyle = '#475569';
    ctx.font = `500 11px ${typography.canvasBodyFamily}`;
    ctx.fillText(slogan.slice(0, 32), 150, 232);
    ctx.restore();

    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.transform(
      0.972 * scale,
      -0.244 * scale,
      0,
      0.9917 * scale,
      ox + 271 * scale,
      oy + 257 * scale
    );
    ctx.fillStyle = primaryColor;
    ctx.fillRect(0, 92, 250, 28);
    ctx.fillStyle = onPrimaryText;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 10px ${typography.canvasBodyFamily}`;
    ctx.fillText(contact.domain.toUpperCase(), 125, 106);
    ctx.restore();

    ctx.restore();
    return;
  }

  if (mockupId === 'tshirt-flatlay' && photoAssets.tshirt) {
    const { scale, ox, oy } = drawCoverImage(ctx, photoAssets.tshirt, rx, ry, rw, rh);
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.globalAlpha = 0.92;
    ctx.translate(ox + 294 * scale, oy + 215 * scale);
    ctx.rotate(-0.02);
    ctx.scale(scale, scale);

    if (isBrandTone) {
      ctx.fillStyle = hexWithAlpha(softBgColor, 0.72);
      ctx.beginPath();
      ctx.roundRect(-74, -52, 148, 104, 12);
      ctx.fill();
    }
    drawSymbolOnCtx(ctx, logoImg, iconName, 0, -20, 44, primaryColor);
    ctx.fillStyle = primaryColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `${typography.headingWeight} 18px ${typography.canvasHeadingFamily}`;
    ctx.fillText(displayName.slice(0, 15), 0, 20);
    ctx.fillStyle = '#334155';
    ctx.font = `500 9px ${typography.canvasBodyFamily}`;
    ctx.fillText(slogan.slice(0, 26), 0, 38);
    ctx.restore();

    ctx.restore();
    return;
  }

  if (mockupId === 'mobile-app' && photoAssets.phone) {
    const { scale, ox, oy } = drawCoverImage(ctx, photoAssets.phone, rx, ry, rw, rh);
    ctx.save();
    ctx.transform(
      0.42917 * scale,
      -0.23333 * scale,
      0.35 * scale,
      0.3675 * scale,
      ox + 255 * scale,
      oy + 149 * scale
    );
    ctx.beginPath();
    ctx.roundRect(0, 0, 240, 400, 8);
    ctx.clip();

    ctx.fillStyle = isDark ? '#0D1322' : '#FFFFFF';
    ctx.fillRect(0, 0, 240, 400);
    ctx.fillStyle = primaryColor;
    ctx.fillRect(0, 0, 240, 62);
    drawSymbolOnCtx(ctx, logoImg, iconName, 30, 31, 24, onPrimaryText);
    ctx.fillStyle = onPrimaryText;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `${typography.headingWeight} 15px ${typography.canvasHeadingFamily}`;
    ctx.fillText(displayName.slice(0, 14), 50, 32);

    ctx.fillStyle = softBgColor;
    ctx.beginPath();
    ctx.roundRect(16, 82, 208, 136, 14);
    ctx.fill();
    ctx.fillStyle = primaryColor;
    ctx.font = `700 10px ${typography.canvasBodyFamily}`;
    ctx.fillText('COLEÇÃO OFICIAL', 30, 108);
    ctx.fillStyle = '#0F172A';
    ctx.font = `${typography.headingWeight} 16px ${typography.canvasHeadingFamily}`;
    ctx.fillText(featuredOffering.title.slice(0, 17), 30, 136);
    ctx.fillStyle = '#475569';
    ctx.font = `500 11px ${typography.canvasBodyFamily}`;
    ctx.fillText(slogan.slice(0, 26), 30, 160);
    ctx.fillStyle = primaryColor;
    ctx.beginPath();
    ctx.roundRect(30, 178, 94, 26, 8);
    ctx.fill();
    ctx.fillStyle = onPrimaryText;
    ctx.textAlign = 'center';
    ctx.font = `700 10px ${typography.canvasBodyFamily}`;
    ctx.fillText('Ver Agora', 77, 191);

    ctx.fillStyle = isDark ? '#1E293B' : '#F8FAFC';
    ctx.beginPath();
    ctx.roundRect(16, 236, 98, 86, 12);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(126, 236, 98, 86, 12);
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.fillStyle = isDark ? '#F8FAFC' : '#0F172A';
    ctx.font = `700 11px ${typography.canvasBodyFamily}`;
    ctx.fillText('Preço', 28, 262);
    ctx.fillText('Contacto', 138, 262);
    ctx.fillStyle = primaryColor;
    ctx.font = `800 15px ${typography.canvasHeadingFamily}`;
    ctx.fillText(featuredOffering.priceFormatted, 28, 294);
    ctx.fillStyle = secondaryColor;
    ctx.font = `600 10px ${typography.canvasBodyFamily}`;
    ctx.fillText(contact.handle.slice(0, 13), 138, 292);

    const glare = ctx.createLinearGradient(0, 0, 240, 400);
    glare.addColorStop(0, 'rgba(255,255,255,0.22)');
    glare.addColorStop(0.45, 'rgba(255,255,255,0.02)');
    glare.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glare;
    ctx.fillRect(0, 0, 240, 400);
    ctx.restore();

    ctx.restore();
    return;
  }

  if (
    mockupId === 'vessel-packaging' &&
    !(sectorFocus === 'cosmetics' && variant.index !== 2) &&
    photoAssets.mug
  ) {
    const { scale, ox, oy } = drawCoverImage(ctx, photoAssets.mug, rx, ry, rw, rh);
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.globalAlpha = 0.92;
    ctx.translate(ox + 308 * scale, oy + 232 * scale);
    ctx.scale(scale, scale);

    if (isBrandTone) {
      ctx.fillStyle = hexWithAlpha(softBgColor, 0.85);
      ctx.strokeStyle = primaryColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-62, -46, 124, 94, 10);
      ctx.fill();
      ctx.stroke();
    }
    drawSymbolOnCtx(ctx, logoImg, iconName, 0, -22, 42, primaryColor);
    ctx.fillStyle = primaryColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `${typography.headingWeight} 16px ${typography.canvasHeadingFamily}`;
    ctx.fillText(displayName.slice(0, 15), 0, 18);
    ctx.fillStyle = '#475569';
    ctx.font = `500 8.5px ${typography.canvasBodyFamily}`;
    ctx.fillText(slogan.slice(0, 24), 0, 36);
    ctx.restore();

    ctx.restore();
    return;
  }

  // STUDIO VECTOR & ARCHITECTURAL SCENES (for all remaining mockups & photo fallback)
  drawSceneBackdrop(ctx, rx, ry, rw, rh, analysis, variant, lighting);

  const cx = rx + rw / 2;
  const cy = ry + rh / 2;
  const unit = Math.min(rw, rh);

  if (mockupId === 'business-cards' || mockupId === 'folder' || mockupId === 'envelope') {
    const cardW = unit * 0.72;
    const cardH = cardW * 0.6;

    // Back card
    ctx.save();
    ctx.translate(cx + unit * 0.12, cy + unit * 0.08);
    ctx.rotate(0.08);
    ctx.shadowColor = 'rgba(15,23,42,0.28)';
    ctx.shadowBlur = unit * 0.05;
    ctx.shadowOffsetY = unit * 0.02;
    ctx.fillStyle = '#FAF9F6';
    ctx.beginPath();
    ctx.roundRect(-cardW / 2, -cardH / 2, cardW, cardH, unit * 0.025);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = primaryColor;
    ctx.font = `700 ${Math.round(unit * 0.04)}px ${typography.canvasHeadingFamily}`;
    ctx.textAlign = 'left';
    ctx.fillText(displayName.slice(0, 18), -cardW * 0.4, -cardH * 0.22);
    ctx.fillStyle = '#475569';
    ctx.font = `500 ${Math.round(unit * 0.028)}px ${typography.canvasBodyFamily}`;
    ctx.fillText(contact.email, -cardW * 0.4, cardH * 0.04);
    ctx.fillText(contact.domain, -cardW * 0.4, cardH * 0.2);
    ctx.fillText(contact.phone, -cardW * 0.4, cardH * 0.36);
    ctx.restore();

    // Front card
    const frontBg = isBrandTone ? primaryColor : variant.surfaceTone === 'dark' ? '#111622' : '#FFFFFF';
    const frontFg = frontBg === '#FFFFFF' ? '#0F172A' : frontBg === primaryColor ? onPrimaryText : '#FFFFFF';
    const logoCol = frontBg === '#FFFFFF' ? primaryColor : accentColor;

    ctx.save();
    ctx.translate(cx - unit * 0.1, cy - unit * 0.06);
    ctx.rotate(-0.05);
    ctx.shadowColor = 'rgba(15,23,42,0.38)';
    ctx.shadowBlur = unit * 0.07;
    ctx.shadowOffsetY = unit * 0.03;
    ctx.fillStyle = frontBg;
    ctx.beginPath();
    ctx.roundRect(-cardW / 2, -cardH / 2, cardW, cardH, unit * 0.025);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    drawSymbolOnCtx(ctx, logoImg, iconName, 0, -cardH * 0.14, unit * 0.12, logoCol);
    ctx.fillStyle = frontFg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `${typography.headingWeight} ${Math.round(unit * 0.058)}px ${typography.canvasHeadingFamily}`;
    ctx.fillText(displayName.slice(0, 18), 0, cardH * 0.16);
    ctx.font = `500 ${Math.round(unit * 0.028)}px ${typography.canvasBodyFamily}`;
    ctx.fillText(slogan.slice(0, 32), 0, cardH * 0.33);
    ctx.restore();
  } else if (mockupId === 'letterhead' || mockupId === 'street-poster' || mockupId === 'rollup-banner') {
    const sheetW = unit * 0.56;
    const sheetH = sheetW * 1.38;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.shadowColor = 'rgba(15,23,42,0.3)';
    ctx.shadowBlur = unit * 0.06;
    ctx.shadowOffsetY = unit * 0.03;
    ctx.fillStyle = isBrandTone ? softBgColor : '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(-sheetW / 2, -sheetH / 2, sheetW, sheetH, unit * 0.015);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.fillStyle = primaryColor;
    ctx.fillRect(-sheetW / 2, -sheetH / 2, sheetW, sheetH * 0.14);
    drawSymbolOnCtx(ctx, logoImg, iconName, -sheetW * 0.32, -sheetH * 0.43, unit * 0.065, onPrimaryText);
    ctx.fillStyle = onPrimaryText;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `${typography.headingWeight} ${Math.round(unit * 0.036)}px ${typography.canvasHeadingFamily}`;
    ctx.fillText(displayName.slice(0, 16), -sheetW * 0.2, -sheetH * 0.43);

    ctx.fillStyle = '#0F172A';
    ctx.font = `700 ${Math.round(unit * 0.038)}px ${typography.canvasHeadingFamily}`;
    ctx.fillText(featuredOffering.title.slice(0, 22), -sheetW * 0.4, -sheetH * 0.12);
    ctx.fillStyle = '#64748B';
    ctx.font = `500 ${Math.round(unit * 0.025)}px ${typography.canvasBodyFamily}`;
    ctx.fillText(slogan.slice(0, 34), -sheetW * 0.4, -sheetH * 0.02);

    ctx.fillStyle = hexWithAlpha(primaryColor, 0.14);
    ctx.beginPath();
    ctx.roundRect(-sheetW * 0.4, sheetH * 0.08, sheetW * 0.8, sheetH * 0.2, unit * 0.015);
    ctx.fill();
    ctx.fillStyle = primaryColor;
    ctx.font = `800 ${Math.round(unit * 0.045)}px ${typography.canvasHeadingFamily}`;
    ctx.fillText(featuredOffering.priceFormatted, -sheetW * 0.34, sheetH * 0.18);

    ctx.fillStyle = '#64748B';
    ctx.font = `500 ${Math.round(unit * 0.022)}px ${typography.canvasBodyFamily}`;
    ctx.fillText(`${contact.email}  ·  ${contact.domain}`, -sheetW * 0.4, sheetH * 0.42);
    ctx.restore();
  } else if (mockupId === 'shopping-bag' || mockupId === 'hang-tag' || mockupId === 'vessel-packaging') {
    const objW = unit * 0.44;
    const objH = unit * 0.54;
    const bodyBg = isBrandTone ? primaryColor : isDark ? '#181A20' : '#F6F3EC';
    const bodyFg = bodyBg === primaryColor ? onPrimaryText : bodyBg === '#181A20' ? '#FFFFFF' : '#0F172A';
    const markCol = bodyBg === '#F6F3EC' ? primaryColor : accentColor;

    ctx.save();
    ctx.translate(cx, cy + unit * 0.03);
    ctx.strokeStyle = '#C4B7A6';
    ctx.lineWidth = unit * 0.02;
    ctx.beginPath();
    ctx.arc(0, -objH * 0.48, unit * 0.1, Math.PI, 0);
    ctx.stroke();

    ctx.shadowColor = 'rgba(15,23,42,0.3)';
    ctx.shadowBlur = unit * 0.06;
    ctx.shadowOffsetY = unit * 0.03;
    ctx.fillStyle = bodyBg;
    ctx.beginPath();
    ctx.roundRect(-objW / 2, -objH / 2, objW, objH, unit * 0.02);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    drawSymbolOnCtx(ctx, logoImg, iconName, 0, -unit * 0.06, unit * 0.13, markCol);
    ctx.fillStyle = bodyFg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `${typography.headingWeight} ${Math.round(unit * 0.052)}px ${typography.canvasHeadingFamily}`;
    ctx.fillText(displayName.slice(0, 16), 0, unit * 0.08);
    ctx.font = `500 ${Math.round(unit * 0.026)}px ${typography.canvasBodyFamily}`;
    ctx.fillText(slogan.slice(0, 28), 0, unit * 0.16);
    ctx.restore();
  } else if (
    mockupId === 'website-desktop' ||
    mockupId === 'digital-ad' ||
    mockupId === 'email-signature' ||
    mockupId === 'outdoor-billboard' ||
    mockupId === 'storefront' ||
    mockupId === 'illuminated-sign' ||
    mockupId === 'interior-wall' ||
    mockupId === 'window-decal'
  ) {
    const frameW = unit * 0.88;
    const frameH = unit * 0.56;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.shadowColor = 'rgba(15,23,42,0.36)';
    ctx.shadowBlur = unit * 0.07;
    ctx.shadowOffsetY = unit * 0.03;

    const frameBg =
      mockupId === 'illuminated-sign'
        ? '#111520'
        : isDark
        ? '#0F172A'
        : '#FFFFFF';
    ctx.fillStyle = frameBg;
    ctx.beginPath();
    ctx.roundRect(-frameW / 2, -frameH / 2, frameW, frameH, unit * 0.03);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.fillStyle = primaryColor;
    ctx.beginPath();
    ctx.roundRect(-frameW / 2, -frameH / 2, frameW, frameH * 0.24, [unit * 0.03, unit * 0.03, 0, 0]);
    ctx.fill();

    drawSymbolOnCtx(ctx, logoImg, iconName, -frameW * 0.38, -frameH * 0.38, unit * 0.07, onPrimaryText);
    ctx.fillStyle = onPrimaryText;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `${typography.headingWeight} ${Math.round(unit * 0.044)}px ${typography.canvasHeadingFamily}`;
    ctx.fillText(displayName.slice(0, 18), -frameW * 0.28, -frameH * 0.38);

    const innerFg = frameBg === '#FFFFFF' ? '#0F172A' : '#FFFFFF';
    ctx.fillStyle = innerFg;
    ctx.font = `${typography.headingWeight} ${Math.round(unit * 0.052)}px ${typography.canvasHeadingFamily}`;
    ctx.fillText(featuredOffering.title.slice(0, 22), -frameW * 0.4, -frameH * 0.04);
    ctx.fillStyle = frameBg === '#FFFFFF' ? '#475569' : '#CBD5E1';
    ctx.font = `500 ${Math.round(unit * 0.028)}px ${typography.canvasBodyFamily}`;
    ctx.fillText(slogan.slice(0, 38), -frameW * 0.4, frameH * 0.11);

    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.roundRect(-frameW * 0.4, frameH * 0.22, frameW * 0.3, frameH * 0.15, unit * 0.015);
    ctx.fill();
    ctx.fillStyle = onAccentText;
    ctx.textAlign = 'center';
    ctx.font = `700 ${Math.round(unit * 0.03)}px ${typography.canvasBodyFamily}`;
    ctx.fillText(featuredOffering.priceFormatted, -frameW * 0.25, frameH * 0.295);

    ctx.textAlign = 'right';
    ctx.fillStyle = frameBg === '#FFFFFF' ? '#64748B' : '#94A3B8';
    ctx.font = `500 ${Math.round(unit * 0.024)}px ${typography.canvasBodyFamily}`;
    ctx.fillText(contact.domain, frameW * 0.4, frameH * 0.3);
    ctx.restore();
  } else {
    // Apparel (Sweatshirt / Cap / Uniform / Fallback) & Social Post
    const cardS = unit * 0.68;
    const bg = isBrandTone ? primaryColor : isDark ? '#181A22' : primaryColor;
    const fg = bg === primaryColor ? onPrimaryText : '#FFFFFF';

    ctx.save();
    ctx.translate(cx, cy);
    ctx.shadowColor = 'rgba(15,23,42,0.34)';
    ctx.shadowBlur = unit * 0.06;
    ctx.shadowOffsetY = unit * 0.03;
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(-cardS / 2, -cardS / 2, cardS, cardS, unit * 0.04);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    drawSymbolOnCtx(ctx, logoImg, iconName, 0, -cardS * 0.14, unit * 0.15, fg === '#FFFFFF' ? accentColor : fg);
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `${typography.headingWeight} ${Math.round(unit * 0.056)}px ${typography.canvasHeadingFamily}`;
    ctx.fillText(displayName.slice(0, 16), 0, cardS * 0.14);
    ctx.font = `500 ${Math.round(unit * 0.028)}px ${typography.canvasBodyFamily}`;
    ctx.fillText(slogan.slice(0, 30), 0, cardS * 0.29);
    ctx.restore();
  }

  ctx.restore();
}

async function preloadSharedAssets(uploadedLogoUrl?: string) {
  const [logoImg, box, mug, phone, tshirt] = await Promise.all([
    loadImageAsync(uploadedLogoUrl),
    loadImageAsync('/assets/aistudio/image_73d79188.png'),
    loadImageAsync('/assets/aistudio/image_25f185b5.png'),
    loadImageAsync('/assets/aistudio/image_fd478866.png'),
    loadImageAsync('/assets/aistudio/image_a92336ca.png'),
  ]);
  return { logoImg, photoAssets: { box, mug, phone, tshirt } };
}

export async function exportStudioMockupPng(
  template: MockupTemplateDefinition,
  analysis: BrandAnalysisProfile,
  variant: MockupVariantConfig,
  lighting: 'light' | 'dark'
): Promise<MockupExportResult> {
  const width = 1440;
  const height = 1040;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return {
      ok: false,
      filename: 'mockup.png',
      error: 'Contexto gráfico 2D indisponível.',
    };
  }

  const { logoImg, photoAssets } = await preloadSharedAssets(analysis.uploadedLogoUrl);

  // Clean outer gallery frame
  ctx.fillStyle = '#0B111C';
  ctx.fillRect(0, 0, width, height);

  // Main studio stage (1440 x 880)
  await renderMockupIntoRect(
    ctx,
    template.id,
    analysis,
    variant,
    lighting,
    40,
    40,
    width - 80,
    840,
    logoImg,
    photoAssets
  );

  // Studio caption footer bar
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(40, 880, width - 80, 120);
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.lineWidth = 1;
  ctx.strokeRect(40, 880, width - 80, 120);

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `700 26px ${analysis.typography.canvasHeadingFamily}`;
  ctx.fillText(`${analysis.brandName} · ${template.title}`, 76, 926);

  ctx.fillStyle = '#94A3B8';
  ctx.font = `500 18px ${analysis.typography.canvasBodyFamily}`;
  ctx.fillText(
    `${template.materialSpec}  ·  ${template.dimensionsSpec}  ·  ${variant.label}`,
    76,
    964
  );

  // Official palette swatches in bottom-right
  analysis.palette.forEach((hex, idx) => {
    const sx = width - 260 + idx * 46;
    ctx.fillStyle = hex;
    ctx.beginPath();
    ctx.arc(sx, 940, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  const filename = `${sanitizeFilename(analysis.brandName, 'marca')}_mockup_${sanitizeFilename(
    template.id
  )}.png`;

  let dataUrl: string | undefined;
  try {
    dataUrl = canvas.toDataURL('image/png');
  } catch {
    dataUrl = undefined;
  }

  const res = await exportCanvasAsPng(canvas, filename);
  return {
    ok: res.ok,
    filename,
    dataUrl,
    error: res.error,
  };
}

export async function exportFullBrandPresentationPng(
  analysis: BrandAnalysisProfile,
  featuredTemplates: MockupTemplateDefinition[],
  variationById: Record<string, MockupVariantConfig>,
  lighting: 'light' | 'dark'
): Promise<MockupExportResult> {
  const width = 1600;
  const height = 2240;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return {
      ok: false,
      filename: 'apresentacao-identidade.png',
      error: 'Contexto gráfico 2D indisponível.',
    };
  }

  const { logoImg, photoAssets } = await preloadSharedAssets(analysis.uploadedLogoUrl);

  // Clean editorial paper canvas
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, width, height);

  // 1. HERO COVER BAND
  ctx.fillStyle = analysis.primaryColor;
  ctx.fillRect(0, 0, width, 420);

  drawSymbolOnCtx(
    ctx,
    logoImg,
    analysis.iconName,
    170,
    210,
    130,
    analysis.onPrimaryText
  );

  ctx.fillStyle = analysis.onPrimaryText;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `600 18px ${analysis.typography.canvasBodyFamily}`;
  ctx.fillText(
    `APRESENTAÇÃO DE IDENTIDADE VISUAL  ·  ${analysis.sectorFocusLabel.toUpperCase()}`,
    280,
    120
  );

  ctx.font = `${analysis.typography.headingWeight} 68px ${analysis.typography.canvasHeadingFamily}`;
  ctx.fillText(analysis.brandName, 280, 200);

  ctx.font = `500 26px ${analysis.typography.canvasBodyFamily}`;
  ctx.fillText(analysis.slogan, 280, 272);

  ctx.font = `500 18px ${analysis.typography.canvasBodyFamily}`;
  ctx.fillText(
    `Estilo: ${analysis.style}  ·  ${analysis.contact.domain}  ·  ${analysis.contact.email}`,
    280,
    338
  );

  // 2. IDENTITY SYSTEM BAR (Palette + Typography + Personality)
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(60, 460, width - 120, 230);
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.strokeRect(60, 460, width - 120, 230);

  ctx.fillStyle = '#0F172A';
  ctx.font = `700 22px ${analysis.typography.canvasBodyFamily}`;
  ctx.fillText('Sistema de Identidade Aplicado', 96, 510);

  analysis.palette.forEach((hex, idx) => {
    const sx = 96 + idx * 170;
    ctx.fillStyle = hex;
    ctx.beginPath();
    ctx.roundRect(sx, 548, 140, 68, 12);
    ctx.fill();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.font = '700 16px monospace';
    ctx.fillText(hex.toUpperCase(), sx, 642);
  });

  ctx.fillStyle = '#0F172A';
  ctx.font = `${analysis.typography.headingWeight} 38px ${analysis.typography.canvasHeadingFamily}`;
  ctx.fillText('Aa Bb Cc', 840, 578);
  ctx.fillStyle = '#475569';
  ctx.font = `600 18px ${analysis.typography.canvasBodyFamily}`;
  ctx.fillText(analysis.typography.label, 840, 628);

  ctx.fillStyle = '#64748B';
  ctx.font = `500 16px ${analysis.typography.canvasBodyFamily}`;
  ctx.fillText(analysis.personalityTraits.join('  ·  '), 840, 660);

  // 3. 2x3 CURATED STUDIO MOCKUPS GRID
  ctx.fillStyle = '#0F172A';
  ctx.font = `700 26px ${analysis.typography.canvasHeadingFamily}`;
  ctx.fillText('Aplicações Oficiais da Marca (Seleção para o Setor)', 60, 744);

  const items = featuredTemplates.slice(0, 6);
  const cols = 2;
  const gap = 36;
  const cardW = (width - 120 - gap) / cols;
  const cardH = 420;

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = 60 + col * (cardW + gap);
    const y = 784 + row * (cardH + gap);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x, y, cardW, cardH);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, cardW, cardH);

    const variant = variationById[item.id] || {
      index: 0,
      label: 'Estúdio Neutro',
      surfaceTone: 'neutral',
      angleLabel: 'Ângulo Principal',
    };

    await renderMockupIntoRect(
      ctx,
      item.id,
      analysis,
      variant,
      lighting,
      x + 12,
      y + 12,
      cardW - 24,
      cardH - 76,
      logoImg,
      photoAssets
    );

    ctx.fillStyle = '#0F172A';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `700 20px ${analysis.typography.canvasBodyFamily}`;
    ctx.fillText(item.title, x + 20, y + cardH - 36);

    ctx.fillStyle = '#64748B';
    ctx.textAlign = 'right';
    ctx.font = `500 15px ${analysis.typography.canvasBodyFamily}`;
    ctx.fillText(item.materialSpec, x + cardW - 20, y + cardH - 36);
  }

  // Footer
  ctx.fillStyle = '#64748B';
  ctx.textAlign = 'center';
  ctx.font = `500 16px ${analysis.typography.canvasBodyFamily}`;
  ctx.fillText(
    `Dossier de Identidade Visual · ${analysis.brandName} · StartBiz Branding Studio`,
    width / 2,
    height - 34
  );

  const filename = `${sanitizeFilename(
    analysis.brandName,
    'marca'
  )}_apresentacao_identidade_completa.png`;

  let dataUrl: string | undefined;
  try {
    dataUrl = canvas.toDataURL('image/png');
  } catch {
    dataUrl = undefined;
  }

  const res = await exportCanvasAsPng(canvas, filename);
  return {
    ok: res.ok,
    filename,
    dataUrl,
    error: res.error,
  };
}
