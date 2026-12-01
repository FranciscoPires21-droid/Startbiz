import PptxGenJS from 'pptxgenjs';
import { CompanyProfile } from '../types';
import { sanitizeFilename } from './pngExporter';

export interface PresentationSlide {
  id: string;
  slideNumber: number;
  category: string;
  title: string;
  subtitle: string;
  contentPoints: string[];
  metrics?: Array<{ label: string; value: string; note?: string }>;
  callout?: { label: string; text: string };
  layoutType: 'cover' | 'problem' | 'solution' | 'market' | 'brand' | 'finances' | 'marketing' | 'conclusion';
}

function cleanHex(color: string, fallback: string): string {
  const safeFallback = fallback.replace('#', '').trim();
  if (!color || typeof color !== 'string') return safeFallback;
  const c = color.replace('#', '').trim();
  return /^[0-9a-fA-F]{6}$/.test(c) ? c.toUpperCase() : safeFallback;
}

export async function exportPitchDeckToPptx(
  profile: CompanyProfile,
  slides: PresentationSlide[],
  brandColorPalette: { primary: string; secondary: string; accent: string; bgLight: string }
): Promise<void> {
  const pres = new PptxGenJS();
  pres.author = 'StartBiz — Da ideia ao negócio';
  pres.company = profile.name || 'StartBiz';
  pres.title = `${profile.name || 'Empresa'} — Pitch Deck & Apresentação`;
  pres.subject = 'Apresentação Comercial e Estratégica';
  pres.layout = 'LAYOUT_16x9';

  const primary = cleanHex(brandColorPalette.primary, '4F46E5');
  const secondary = cleanHex(brandColorPalette.secondary, '6366F1');
  const dark = '0F172A';
  const textBody = '334155';
  const textMuted = '64748B';
  const bgCard = 'F8FAFC';
  const white = 'FFFFFF';
  const borderLight = 'E2E8F0';

  slides.forEach((slideData) => {
    const slide = pres.addSlide();

    // 1. SLIDE DE CAPA
    if (slideData.layoutType === 'cover') {
      // Fundo escuro com barra lateral de cor da marca
      slide.background = { color: dark };

      // Barra de destaque superior
      slide.addShape(pres.ShapeType.rect, {
        x: 0,
        y: 0,
        w: 13.33,
        h: 0.25,
        fill: { color: primary },
      });

      // Tag de boas-vindas / StartBiz
      slide.addText('STARTBIZ • PITCH DECK OFICIAL', {
        x: 1.0,
        y: 1.5,
        w: 11.0,
        h: 0.4,
        fontSize: 12,
        bold: true,
        color: secondary,
        fontFace: 'Arial',
      });

      // Nome da Empresa
      slide.addText(slideData.title, {
        x: 1.0,
        y: 2.1,
        w: 11.0,
        h: 1.4,
        fontSize: 44,
        bold: true,
        color: white,
        fontFace: 'Arial',
      });

      // Slogan / Subtítulo
      slide.addText(slideData.subtitle, {
        x: 1.0,
        y: 3.6,
        w: 11.0,
        h: 0.8,
        fontSize: 20,
        color: '94A3B8',
        fontFace: 'Arial',
      });

      // Caixa de Metadados / Resumo
      slide.addShape(pres.ShapeType.roundRect, {
        x: 1.0,
        y: 4.8,
        w: 11.33,
        h: 1.5,
        rectRadius: 0.1,
        fill: { color: '1E293B' },
        line: { color: '334155', width: 1 },
      });

      const bulletsText = slideData.contentPoints.map((pt) => `• ${pt}`).join('\n');
      slide.addText(bulletsText, {
        x: 1.3,
        y: 5.0,
        w: 10.7,
        h: 1.1,
        fontSize: 14,
        color: 'E2E8F0',
        fontFace: 'Arial',
        lineSpacing: 22,
      });

      // Rodapé
      slide.addText(`Gerado por StartBiz • ${new Date().toLocaleDateString('pt-PT')}`, {
        x: 1.0,
        y: 6.8,
        w: 11.0,
        h: 0.3,
        fontSize: 10,
        color: '64748B',
        fontFace: 'Arial',
      });

      return;
    }

    // 2. SLIDES INTERNOS (Layout Corporativo Premium)
    slide.background = { color: white };

    // Barra de topo com branding
    slide.addShape(pres.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 13.33,
      h: 0.15,
      fill: { color: primary },
    });

    // Categoria do slide
    slide.addText(`${slideData.category.toUpperCase()} • SLIDE ${slideData.slideNumber} DE ${slides.length}`, {
      x: 0.8,
      y: 0.4,
      w: 9.0,
      h: 0.3,
      fontSize: 10,
      bold: true,
      color: primary,
      fontFace: 'Arial',
    });

    // Nome da Empresa no canto superior direito
    slide.addText(profile.name || 'StartBiz', {
      x: 9.8,
      y: 0.4,
      w: 2.7,
      h: 0.3,
      fontSize: 11,
      bold: true,
      align: 'right',
      color: textMuted,
      fontFace: 'Arial',
    });

    // Título Principal do Slide
    slide.addText(slideData.title, {
      x: 0.8,
      y: 0.75,
      w: 11.7,
      h: 0.7,
      fontSize: 26,
      bold: true,
      color: dark,
      fontFace: 'Arial',
    });

    // Subtítulo descritivo
    slide.addText(slideData.subtitle, {
      x: 0.8,
      y: 1.45,
      w: 11.7,
      h: 0.4,
      fontSize: 13,
      color: textMuted,
      fontFace: 'Arial',
    });

    // Linha divisória sutil
    slide.addShape(pres.ShapeType.line, {
      x: 0.8,
      y: 1.95,
      w: 11.7,
      h: 0,
      line: { color: borderLight, width: 1 },
    });

    // Conteúdo dos Pontos Principais (Caixa à Esquerda)
    const hasRightColumn = !!(slideData.metrics && slideData.metrics.length > 0) || !!slideData.callout;
    const leftWidth = hasRightColumn ? 7.2 : 11.7;

    // Caixa de fundo para pontos
    slide.addShape(pres.ShapeType.roundRect, {
      x: 0.8,
      y: 2.15,
      w: leftWidth,
      h: 4.4,
      rectRadius: 0.1,
      fill: { color: bgCard },
      line: { color: borderLight, width: 1 },
    });

    // Pontos com marcadores
    const bulletItems = slideData.contentPoints.map((point) => ({
      text: `${point}\n`,
      options: {
        fontSize: 14,
        color: textBody,
        fontFace: 'Arial',
        lineSpacing: 24,
        bullet: true,
      },
    }));

    slide.addText(bulletItems, {
      x: 1.1,
      y: 2.4,
      w: leftWidth - 0.6,
      h: 3.9,
    });

    // Coluna Direita (se houver Métricas ou Callout)
    if (hasRightColumn) {
      const rightX = 8.3;
      const rightWidth = 4.2;

      // Métricas (ex: Finanças ou Mercado)
      if (slideData.metrics && slideData.metrics.length > 0) {
        let currentY = 2.15;
        const metricHeight = 4.4 / slideData.metrics.length;

        slideData.metrics.forEach((metric) => {
          slide.addShape(pres.ShapeType.roundRect, {
            x: rightX,
            y: currentY,
            w: rightWidth,
            h: metricHeight - 0.15,
            rectRadius: 0.1,
            fill: { color: 'F1F5F9' },
            line: { color: borderLight, width: 1 },
          });

          slide.addText(metric.label.toUpperCase(), {
            x: rightX + 0.3,
            y: currentY + 0.15,
            w: rightWidth - 0.6,
            h: 0.25,
            fontSize: 10,
            bold: true,
            color: textMuted,
            fontFace: 'Arial',
          });

          slide.addText(metric.value, {
            x: rightX + 0.3,
            y: currentY + 0.38,
            w: rightWidth - 0.6,
            h: 0.45,
            fontSize: 22,
            bold: true,
            color: primary,
            fontFace: 'Arial',
          });

          if (metric.note) {
            slide.addText(metric.note, {
              x: rightX + 0.3,
              y: currentY + 0.85,
              w: rightWidth - 0.6,
              h: 0.3,
              fontSize: 10,
              color: textMuted,
              fontFace: 'Arial',
            });
          }

          currentY += metricHeight;
        });
      } else if (slideData.callout) {
        // Callout de destaque
        slide.addShape(pres.ShapeType.roundRect, {
          x: rightX,
          y: 2.15,
          w: rightWidth,
          h: 4.4,
          rectRadius: 0.1,
          fill: { color: 'EEF2FF' },
          line: { color: 'C7D2FE', width: 1.5 },
        });

        slide.addText(slideData.callout.label.toUpperCase(), {
          x: rightX + 0.4,
          y: 2.5,
          w: rightWidth - 0.8,
          h: 0.3,
          fontSize: 11,
          bold: true,
          color: primary,
          fontFace: 'Arial',
        });

        slide.addText(slideData.callout.text, {
          x: rightX + 0.4,
          y: 3.0,
          w: rightWidth - 0.8,
          h: 3.0,
          fontSize: 14,
          color: '1E1B4B',
          fontFace: 'Arial',
          lineSpacing: 22,
        });
      }
    }

    // Rodapé de todos os slides
    slide.addText(`${profile.name || 'StartBiz'} • Apresentação de Negócio • Slide ${slideData.slideNumber}`, {
      x: 0.8,
      y: 6.85,
      w: 8.0,
      h: 0.3,
      fontSize: 9,
      color: '94A3B8',
      fontFace: 'Arial',
    });

    slide.addText('StartBiz — Da ideia ao negócio', {
      x: 8.8,
      y: 6.85,
      w: 3.7,
      h: 0.3,
      fontSize: 9,
      align: 'right',
      color: '94A3B8',
      fontFace: 'Arial',
    });
  });

  const fileNameSafe = sanitizeFilename(profile.name || '', 'Empresa');
  await pres.writeFile({ fileName: `Apresentacao_${fileNameSafe}.pptx` });
}
