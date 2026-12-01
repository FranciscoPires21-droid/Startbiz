/**
 * Utility for exporting crisp, high-resolution PNG images using HTML5 Canvas.
 * Generates true .png files for Brand Logos, Instagram Social Posts, and Business Cards.
 */

import { BrandStyle } from '../types';

export interface ExportBrandOptions {
  brandName: string;
  brandSlogan: string;
  iconName: string;
  colors: [string, string, string, string];
  style: BrandStyle;
  location?: string;
  phone?: string;
  email?: string;
  website?: string;
  uploadedLogoUrl?: string;
}

/**
 * Helper to draw uploaded logo image or fallback vector icon on canvas
 */
function drawLogoOnCanvas(
  ctx: CanvasRenderingContext2D,
  iconName: string,
  uploadedLogoUrl: string | undefined,
  centerX: number,
  centerY: number,
  size: number,
  color: string,
  lineWidth = 4
) {
  if (uploadedLogoUrl && uploadedLogoUrl.trim() !== '') {
    try {
      const img = new Image();
      img.src = uploadedLogoUrl;
      if (img.complete && img.naturalWidth > 0) {
        const aspect = img.naturalWidth / img.naturalHeight;
        let w = size;
        let h = size;
        if (aspect > 1) {
          h = size / aspect;
        } else {
          w = size * aspect;
        }
        ctx.drawImage(img, centerX - w / 2, centerY - h / 2, w, h);
        return;
      }
    } catch {
      // Fallback to vector icon
    }
  }
  drawCanvasIcon(ctx, iconName, centerX, centerY, size, color, lineWidth);
}

export interface ExportPngResult {
  ok: boolean;
  error?: string;
}

/**
 * Normalize Unicode accents and strip unsafe filesystem characters.
 */
export function sanitizeFilename(name: string, fallback = 'startbiz'): string {
  const normalized = (name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return normalized || fallback;
}

/**
 * Trigger browser download for a Blob
 */
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 15000);
}

/**
 * Convert a canvas into a PNG download and report errors cleanly instead of failing silently.
 */
export function exportCanvasAsPng(
  canvas: HTMLCanvasElement,
  filename: string
): Promise<ExportPngResult> {
  return new Promise((resolve) => {
    try {
      canvas.toBlob((blob) => {
        if (!blob) {
          resolve({
            ok: false,
            error: 'Não foi possível gerar a imagem PNG no navegador.',
          });
          return;
        }
        downloadBlob(blob, filename);
        resolve({ ok: true });
      }, 'image/png');
    } catch (err) {
      resolve({
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : 'Falha inesperada ao exportar imagem PNG.',
      });
    }
  });
}

/**
 * Draw a clean vector-like icon on a Canvas 2D context
 */
function drawCanvasIcon(
  ctx: CanvasRenderingContext2D,
  iconName: string,
  centerX: number,
  centerY: number,
  size: number,
  color: string,
  lineWidth = 4
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const r = size / 2;

  switch (iconName.toLowerCase()) {
    case 'leaf':
    case 'sprout': {
      // Natural leaf shape
      ctx.beginPath();
      ctx.moveTo(centerX, centerY + r * 0.8);
      ctx.quadraticCurveTo(centerX + r * 0.9, centerY, centerX, centerY - r * 0.8);
      ctx.quadraticCurveTo(centerX - r * 0.9, centerY, centerX, centerY + r * 0.8);
      ctx.stroke();

      // Leaf middle vein
      ctx.beginPath();
      ctx.moveTo(centerX, centerY + r * 0.8);
      ctx.quadraticCurveTo(centerX + r * 0.1, centerY, centerX, centerY - r * 0.7);
      ctx.stroke();

      // Small secondary veins
      ctx.beginPath();
      ctx.moveTo(centerX, centerY + r * 0.2);
      ctx.lineTo(centerX + r * 0.4, centerY - r * 0.1);
      ctx.moveTo(centerX, centerY - r * 0.1);
      ctx.lineTo(centerX - r * 0.4, centerY - r * 0.35);
      ctx.stroke();
      break;
    }

    case 'feather': {
      // Feather outline & quill
      ctx.beginPath();
      ctx.moveTo(centerX - r * 0.4, centerY + r * 0.8);
      ctx.quadraticCurveTo(centerX + r * 0.6, centerY - r * 0.1, centerX + r * 0.4, centerY - r * 0.8);
      ctx.quadraticCurveTo(centerX - r * 0.3, centerY - r * 0.3, centerX - r * 0.4, centerY + r * 0.8);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(centerX - r * 0.5, centerY + r * 0.9);
      ctx.lineTo(centerX + r * 0.4, centerY - r * 0.7);
      ctx.stroke();
      break;
    }

    case 'shirt': {
      // T-shirt shape
      ctx.beginPath();
      ctx.moveTo(centerX - r * 0.3, centerY - r * 0.7);
      // Neckline
      ctx.quadraticCurveTo(centerX, centerY - r * 0.45, centerX + r * 0.3, centerY - r * 0.7);
      // Right sleeve
      ctx.lineTo(centerX + r * 0.8, centerY - r * 0.3);
      ctx.lineTo(centerX + r * 0.6, centerY - r * 0.05);
      ctx.lineTo(centerX + r * 0.4, centerY - r * 0.15);
      // Right body side
      ctx.lineTo(centerX + r * 0.45, centerY + r * 0.8);
      // Bottom hem
      ctx.lineTo(centerX - r * 0.45, centerY + r * 0.8);
      // Left body side
      ctx.lineTo(centerX - r * 0.4, centerY - r * 0.15);
      // Left sleeve
      ctx.lineTo(centerX - r * 0.6, centerY - r * 0.05);
      ctx.lineTo(centerX - r * 0.8, centerY - r * 0.3);
      ctx.closePath();
      ctx.stroke();
      break;
    }

    case 'recycle': {
      // 3-arrow recycling loop
      for (let i = 0; i < 3; i++) {
        const angle = (i * 2 * Math.PI) / 3 - Math.PI / 2;
        const nextAngle = ((i + 1) * 2 * Math.PI) / 3 - Math.PI / 2;
        const x1 = centerX + Math.cos(angle) * (r * 0.7);
        const y1 = centerY + Math.sin(angle) * (r * 0.7);
        const x2 = centerX + Math.cos(nextAngle) * (r * 0.7);
        const y2 = centerY + Math.sin(nextAngle) * (r * 0.7);

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Arrow head
        ctx.beginPath();
        ctx.arc(x2, y2, lineWidth * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'globe': {
      // Globe circle and meridians
      ctx.beginPath();
      ctx.arc(centerX, centerY, r * 0.75, 0, Math.PI * 2);
      ctx.stroke();

      // Equator
      ctx.beginPath();
      ctx.moveTo(centerX - r * 0.75, centerY);
      ctx.lineTo(centerX + r * 0.75, centerY);
      ctx.stroke();

      // Vertical oval
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, r * 0.35, r * 0.75, 0, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case 'gem': {
      // Diamond shape
      ctx.beginPath();
      ctx.moveTo(centerX - r * 0.7, centerY - r * 0.2);
      ctx.lineTo(centerX - r * 0.4, centerY - r * 0.7);
      ctx.lineTo(centerX + r * 0.4, centerY - r * 0.7);
      ctx.lineTo(centerX + r * 0.7, centerY - r * 0.2);
      ctx.lineTo(centerX, centerY + r * 0.8);
      ctx.closePath();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(centerX - r * 0.4, centerY - r * 0.7);
      ctx.lineTo(centerX, centerY + r * 0.8);
      ctx.lineTo(centerX + r * 0.4, centerY - r * 0.7);
      ctx.stroke();
      break;
    }

    case 'sparkles':
    case 'zap': {
      // Energy lightning bolt
      ctx.beginPath();
      ctx.moveTo(centerX + r * 0.1, centerY - r * 0.8);
      ctx.lineTo(centerX - r * 0.5, centerY);
      ctx.lineTo(centerX, centerY);
      ctx.lineTo(centerX - r * 0.1, centerY + r * 0.8);
      ctx.lineTo(centerX + r * 0.5, centerY);
      ctx.lineTo(centerX, centerY);
      ctx.closePath();
      ctx.fill();
      break;
    }

    default: {
      // Elegant circular monogram badge with letter
      ctx.beginPath();
      ctx.arc(centerX, centerY, r * 0.75, 0, Math.PI * 2);
      ctx.stroke();

      ctx.font = `bold ${Math.round(size * 0.6)}px Poppins, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(iconName.charAt(0).toUpperCase(), centerX, centerY);
      break;
    }
  }

  ctx.restore();
}

/**
 * 1. Export High-Resolution Brand Logo as PNG (1000x1000)
 */
export function exportBrandLogoPng(
  options: ExportBrandOptions
): Promise<ExportPngResult> {
  const { brandName, brandSlogan, iconName, colors, style } = options;
  const width = 1000;
  const height = 1000;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return Promise.resolve({
      ok: false,
      error: 'Contexto gráfico 2D indisponível para exportar o logótipo.',
    });
  }

  const primaryColor = colors[0] || '#1B5E20';
  const secondaryColor = colors[1] || '#4CAF50';
  const accentColor = colors[2] || '#A5D6A7';
  const bgColor = colors[3] || '#F1F8E9';

  // 1. Background Fill according to Style
  if (style === 'Minimalista') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    // Fine minimalist border frame
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.strokeRect(60, 60, width - 120, height - 120);
  } else if (style === 'Jovem') {
    ctx.fillStyle = '#FFFDF5';
    ctx.fillRect(0, 0, width, height);

    // Neo-brutalist thick offset border
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 8;
    ctx.strokeRect(50, 50, width - 100, height - 100);

    // Hard drop shadow corner accent
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(width - 50, 60, 10, height - 100);
    ctx.fillRect(60, height - 50, width - 100, 10);
  } else if (style === 'Elegante') {
    // Elegant warm gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#FAF8F5');
    grad.addColorStop(1, '#F4EDE4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Gilded double hairline border
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 2;
    ctx.strokeRect(50, 50, width - 100, height - 100);
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.4)';
    ctx.lineWidth = 1;
    ctx.strokeRect(62, 62, width - 124, height - 124);
  } else if (style === 'Divertido') {
    ctx.fillStyle = '#FFFBEB';
    ctx.fillRect(0, 0, width, height);

    // Playful dashed border
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 6;
    ctx.setLineDash([16, 12]);
    ctx.strokeRect(50, 50, width - 100, height - 100);
    ctx.setLineDash([]);
  } else if (style === 'Profissional') {
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, width, height);

    // Solid corporate double frame
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 4;
    ctx.strokeRect(50, 50, width - 100, height - 100);
  } else {
    // Moderno default: Soft pastel background with subtle radial gradient
    const grad = ctx.createRadialGradient(width / 2, height / 2, 100, width / 2, height / 2, 600);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(1, bgColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  // 2. Icon Badge
  const iconY = 360;
  const iconBadgeSize = 140;

  if (style === 'Jovem') {
    // Sticker badge with rotation
    ctx.save();
    ctx.translate(width / 2, iconY);
    ctx.rotate(-0.06);
    ctx.fillStyle = accentColor;
    ctx.fillRect(-iconBadgeSize / 2, -iconBadgeSize / 2, iconBadgeSize, iconBadgeSize);
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 6;
    ctx.strokeRect(-iconBadgeSize / 2, -iconBadgeSize / 2, iconBadgeSize, iconBadgeSize);
    drawLogoOnCanvas(ctx, iconName, options.uploadedLogoUrl, 0, 0, 90, '#0F172A', 6);
    ctx.restore();
  } else if (style === 'Minimalista') {
    // Floating ultra-fine icon, no heavy background
    drawLogoOnCanvas(ctx, iconName, options.uploadedLogoUrl, width / 2, iconY, 110, primaryColor, 3);
  } else if (style === 'Elegante') {
    // Diamond medallion
    ctx.save();
    ctx.translate(width / 2, iconY);
    ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 3;
    ctx.strokeRect(-60, -60, 120, 120);
    ctx.restore();
    drawLogoOnCanvas(ctx, iconName, options.uploadedLogoUrl, width / 2, iconY, 80, primaryColor, 3.5);
  } else {
    // Rounded squircle container
    ctx.fillStyle = primaryColor;
    ctx.beginPath();
    ctx.roundRect(width / 2 - iconBadgeSize / 2, iconY - iconBadgeSize / 2, iconBadgeSize, iconBadgeSize, 36);
    ctx.fill();
    drawLogoOnCanvas(ctx, iconName, options.uploadedLogoUrl, width / 2, iconY, 80, '#FFFFFF', 5);
  }

  // 3. Brand Name Typography according to Style
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (style === 'Minimalista') {
    ctx.fillStyle = '#0F172A';
    ctx.font = '300 52px Poppins, sans-serif';
    // Spaced out letters
    const spacedName = brandName.toUpperCase().split('').join(' ');
    ctx.fillText(spacedName, width / 2, 560);

    ctx.fillStyle = '#64748B';
    ctx.font = '400 18px Poppins, sans-serif';
    ctx.fillText(brandSlogan.toUpperCase(), width / 2, 630);
  } else if (style === 'Elegante') {
    ctx.fillStyle = primaryColor;
    ctx.font = 'italic 700 68px "Playfair Display", Georgia, serif';
    ctx.fillText(brandName, width / 2, 560);

    ctx.fillStyle = '#78350F';
    ctx.font = 'italic 400 24px "Playfair Display", Georgia, serif';
    ctx.fillText(`“${brandSlogan}”`, width / 2, 630);
  } else if (style === 'Jovem') {
    ctx.fillStyle = '#0F172A';
    ctx.font = '900 76px Poppins, sans-serif';
    ctx.fillText(brandName.toUpperCase(), width / 2, 560);

    // Pill badge for slogan
    ctx.font = '800 20px Poppins, sans-serif';
    const textWidth = ctx.measureText(brandSlogan).width;
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.roundRect(width / 2 - (textWidth + 40) / 2, 615, textWidth + 40, 44, 22);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(brandSlogan, width / 2, 637);
  } else if (style === 'Profissional') {
    ctx.fillStyle = primaryColor;
    ctx.font = '700 60px Poppins, sans-serif';
    ctx.fillText(brandName, width / 2, 560);

    // Structural rule
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 150, 605);
    ctx.lineTo(width / 2 + 150, 605);
    ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.font = '600 18px Poppins, sans-serif';
    ctx.fillText(brandSlogan.toUpperCase(), width / 2, 635);
  } else if (style === 'Divertido') {
    ctx.fillStyle = primaryColor;
    ctx.font = '800 70px Poppins, sans-serif';
    ctx.fillText(brandName, width / 2, 560);

    ctx.fillStyle = '#B45309';
    ctx.font = '700 22px Poppins, sans-serif';
    ctx.fillText(`✨ ${brandSlogan} ✨`, width / 2, 630);
  } else {
    // Moderno default
    ctx.fillStyle = primaryColor;
    ctx.font = '800 66px Poppins, sans-serif';
    ctx.fillText(brandName, width / 2, 560);

    ctx.fillStyle = '#475569';
    ctx.font = '500 22px Poppins, sans-serif';
    ctx.fillText(brandSlogan, width / 2, 630);
  }

  // 4. Color Swatches Dots at the bottom
  const startDotX = width / 2 - ((colors.length - 1) * 36) / 2;
  colors.forEach((col, idx) => {
    ctx.beginPath();
    ctx.arc(startDotX + idx * 36, 750, 12, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3;
    ctx.stroke();
  });

  // Footer branding
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 14px Poppins, sans-serif';
  ctx.fillText(`Identidade Visual Oficial • Criado com StartBiz`, width / 2, 910);

  // Convert to Blob and Download
  return exportCanvasAsPng(
    canvas,
    `${sanitizeFilename(brandName, 'marca')}_logo_oficial.png`
  );
}

/**
 * 2. Export Instagram Square Social Post as PNG (1080x1080)
 */
export function exportSocialPostPng(
  options: ExportBrandOptions
): Promise<ExportPngResult> {
  const { brandName, brandSlogan, iconName, colors, style } = options;
  const size = 1080;

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return Promise.resolve({
      ok: false,
      error: 'Contexto gráfico 2D indisponível para exportar o post social.',
    });
  }

  const primaryColor = colors[0] || '#1B5E20';
  const secondaryColor = colors[1] || '#4CAF50';
  const accentColor = colors[2] || '#A5D6A7';

  // 1. Background
  if (style === 'Minimalista') {
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, size, size);
  } else if (style === 'Jovem') {
    ctx.fillStyle = primaryColor;
    ctx.fillRect(0, 0, size, size);

    // Fun geometric pattern overlay
    ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
    for (let x = 0; x < size; x += 120) {
      ctx.fillRect(x, 0, 40, size);
    }
  } else {
    // Rich gradient
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, primaryColor);
    grad.addColorStop(1, secondaryColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  // Subtle watermark leaf icon in background
  ctx.save();
  ctx.globalAlpha = 0.12;
  drawCanvasIcon(ctx, iconName, size * 0.8, size * 0.7, 480, '#FFFFFF', 14);
  ctx.restore();

  // 2. Top Header with Icon & Brand Name
  const topY = 120;
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = '700 32px Poppins, sans-serif';

  // Mini logo icon
  ctx.save();
  ctx.fillStyle = accentColor;
  ctx.beginPath();
  ctx.arc(120, topY, 28, 0, Math.PI * 2);
  ctx.fill();
  drawCanvasIcon(ctx, iconName, 120, topY, 32, primaryColor, 3);
  ctx.restore();

  ctx.fillText(brandName, 165, topY);

  // Top Right Tag
  ctx.textAlign = 'right';
  ctx.font = '500 18px Poppins, sans-serif';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.fillText(`@${brandName.toLowerCase().replace(/\s+/g, '')}`, size - 100, topY);

  // 3. Central Headline message
  ctx.textAlign = 'left';
  let headline = `Moda sustentável de hoje para um futuro melhor.`;
  if (style === 'Minimalista') headline = `Menos excesso.\nMais consciência.\nEscolhe durabilidade.`;
  if (style === 'Jovem') headline = `O FUTURO É AGORA.\nVESTE A MUDANÇA!`;
  if (style === 'Elegante') headline = `A distinção de vestir\npeças com alma\ne propósito consciente.`;
  if (style === 'Profissional') headline = `Compromisso com a qualidade,\ntransparência e sustentabilidade.`;
  if (style === 'Divertido') headline = `Sente-te bem,\nveste com alegria! ✨`;

  const lines = headline.split('\n');
  let startY = 480 - (lines.length - 1) * 45;

  ctx.fillStyle = '#FFFFFF';
  ctx.font = style === 'Jovem' ? '900 68px Poppins, sans-serif' : '800 56px Poppins, sans-serif';

  lines.forEach((line) => {
    ctx.fillText(line, 100, startY);
    startY += 80;
  });

  // Secondary subtext
  ctx.fillStyle = accentColor;
  ctx.font = '500 26px Poppins, sans-serif';
  ctx.fillText(`"${brandSlogan}"`, 100, startY + 20);

  // 4. Bottom Footer Bar
  const bottomY = size - 140;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(100, bottomY);
  ctx.lineTo(size - 100, bottomY);
  ctx.stroke();

  // CTA Button
  const btnWidth = 260;
  const btnHeight = 56;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(100, bottomY + 30, btnWidth, btnHeight, 28);
  ctx.fill();

  ctx.fillStyle = primaryColor;
  ctx.font = '700 20px Poppins, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Descobre a Coleção →', 100 + btnWidth / 2, bottomY + 30 + btnHeight / 2);

  // Website watermark on right
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.font = '600 20px Poppins, sans-serif';
  ctx.fillText(`www.${brandName.toLowerCase().replace(/\s+/g, '')}.pt`, size - 100, bottomY + 58);

  // Convert to Blob and Download
  return exportCanvasAsPng(
    canvas,
    `${sanitizeFilename(brandName, 'marca')}_post_instagram_1080x1080.png`
  );
}

/**
 * 3. Export Business Card Realistic Mockup as PNG (1200x700)
 */
export function exportBusinessCardPng(
  options: ExportBrandOptions
): Promise<ExportPngResult> {
  const { brandName, brandSlogan, iconName, colors, style, location, phone, email, website } = options;
  const width = 1200;
  const height = 700;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return Promise.resolve({
      ok: false,
      error: 'Contexto gráfico 2D indisponível para exportar o cartão de visita.',
    });
  }

  const primaryColor = colors[0] || '#1B5E20';
  const accentColor = colors[2] || '#A5D6A7';

  // Studio Table Background
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#F1F5F9');
  bgGrad.addColorStop(1, '#E2E8F0');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Card 1: Backside (Light side with contact info)
  ctx.save();
  ctx.translate(240, 160);
  ctx.rotate(0.05);

  // Shadow
  ctx.shadowColor = 'rgba(15, 23, 42, 0.15)';
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 15;

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(0, 0, 520, 310, 16);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // Card 1 Border
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Contact details
  ctx.fillStyle = primaryColor;
  ctx.font = '700 24px Poppins, sans-serif';
  ctx.fillText(brandName, 40, 60);

  ctx.fillStyle = '#64748B';
  ctx.font = '400 13px Poppins, sans-serif';
  ctx.fillText(brandSlogan, 40, 85);

  ctx.fillStyle = '#334155';
  ctx.font = '500 14px Poppins, sans-serif';
  ctx.fillText(`📧  ${email || `geral@${brandName.toLowerCase().replace(/\s+/g, '')}.pt`}`, 40, 160);
  ctx.fillText(`📞  ${phone || '+351 912 345 678'}`, 40, 195);
  ctx.fillText(`🌐  ${website || `www.${brandName.toLowerCase().replace(/\s+/g, '')}.pt`}`, 40, 230);
  ctx.fillText(`📍  ${location || 'Lisboa & Loja Online'}`, 40, 265);

  ctx.restore();

  // Card 2: Front side (Dark prominent primary card with logo)
  ctx.save();
  ctx.translate(560, 220);
  ctx.rotate(-0.04);

  // Shadow
  ctx.shadowColor = 'rgba(15, 23, 42, 0.25)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 20;

  ctx.fillStyle = primaryColor;
  ctx.beginPath();
  ctx.roundRect(0, 0, 520, 310, 16);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // Front card content
  drawLogoOnCanvas(ctx, iconName, options.uploadedLogoUrl, 260, 110, 64, '#FFFFFF', 4.5);

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.font = style === 'Minimalista' ? '300 32px Poppins, sans-serif' : '800 34px Poppins, sans-serif';
  ctx.fillText(brandName, 260, 185);

  ctx.fillStyle = accentColor;
  ctx.font = '500 14px Poppins, sans-serif';
  ctx.fillText(brandSlogan, 260, 225);

  ctx.restore();

  // Footer info
  ctx.fillStyle = '#64748B';
  ctx.font = '500 14px Poppins, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Cartão de Visita • ${brandName} • Dimensões standard (85x55mm)`, width / 2, 650);

  // Convert to Blob and Download
  return exportCanvasAsPng(
    canvas,
    `${sanitizeFilename(brandName, 'marca')}_cartao_visita.png`
  );
}

/**
 * 4. Export Tote Bag / Product Mockup as PNG (1000x1000)
 */
export function exportProductMockupPng(
  options: ExportBrandOptions
): Promise<ExportPngResult> {
  const { brandName, brandSlogan, iconName, colors } = options;
  const size = 1000;

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return Promise.resolve({
      ok: false,
      error: 'Contexto gráfico 2D indisponível para exportar o mockup.',
    });
  }

  const primaryColor = colors[0] || '#1B5E20';

  // Studio wooden/linen background
  ctx.fillStyle = '#EFE9E0';
  ctx.fillRect(0, 0, size, size);

  // Tote Bag Handles
  ctx.strokeStyle = '#D1C7BA';
  ctx.lineWidth = 26;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(380, 400);
  ctx.bezierCurveTo(380, 140, 620, 140, 620, 400);
  ctx.stroke();

  // Tote Bag Body (Organic Cotton Canvas fabric)
  ctx.fillStyle = '#FAF6EE';
  ctx.shadowColor = 'rgba(70, 50, 30, 0.18)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 25;
  ctx.beginPath();
  ctx.roundRect(260, 320, 480, 540, 24);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // Subtle fabric stitching
  ctx.strokeStyle = '#E2D8C9';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(280, 340, 440, 500);
  ctx.setLineDash([]);

  // Print on Bag
  drawLogoOnCanvas(ctx, iconName, options.uploadedLogoUrl, 500, 520, 96, primaryColor, 5);

  ctx.fillStyle = primaryColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 40px Poppins, sans-serif';
  ctx.fillText(brandName, 500, 610);

  ctx.fillStyle = '#665C50';
  ctx.font = '500 18px Poppins, sans-serif';
  ctx.fillText(brandSlogan, 500, 660);

  ctx.fillStyle = '#9C8E7E';
  ctx.font = '600 13px Poppins, sans-serif';
  ctx.fillText('100% ALGODÃO BIOLÓGICO • PRODUÇÃO ÉTICA', 500, 715);

  // Footer label
  ctx.fillStyle = '#78716C';
  ctx.font = '500 15px Poppins, sans-serif';
  ctx.fillText(`Mockup de Produto Sustentável • ${brandName}`, size / 2, 940);

  // Convert to Blob and Download
  return exportCanvasAsPng(
    canvas,
    `${sanitizeFilename(brandName, 'marca')}_mockup_produto.png`
  );
}

/**
 * 5. Download Full Brand Image Kit (Sequential PNG downloads)
 */
export async function exportAllBrandKitPng(
  options: ExportBrandOptions
): Promise<ExportPngResult> {
  const first = await exportBrandLogoPng(options);
  if (!first.ok) return first;
  setTimeout(() => void exportSocialPostPng(options), 350);
  setTimeout(() => void exportBusinessCardPng(options), 700);
  setTimeout(() => void exportProductMockupPng(options), 1050);
  return { ok: true };
}
