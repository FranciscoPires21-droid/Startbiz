import { AppLanguage, CompanyProfile } from '../types';
import { COLOR_PRESETS } from '../data/brandTemplates';
import {
  CALENDAR_COLOR_STYLES,
  WEEK_DAYS,
  getTaskBlockDefinition,
  getTimeSlotsForRange,
} from '../data/calendarTasks';
import { t } from '../i18n/translations';
import { ACHIEVEMENT_DEFINITIONS, CompanyProgressReport } from './progressEngine';
import { exportCanvasAsPng, sanitizeFilename } from './pngExporter';

export interface ExportCompanyBackupPngOptions {
  profile: CompanyProfile;
  progressReport: CompanyProgressReport;
  bizCoins: number;
  purchasedCount: number;
  language: AppLanguage;
}

export interface ExportCompanyBackupPngResult {
  ok: boolean;
  filename: string;
  dataUrl: string;
  pageCount: number;
  error?: string;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 3
): string[] {
  const clean = (text || '').trim();
  if (!clean) return ['—'];
  const words = clean.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length >= maxLines) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
    const last = lines[maxLines - 1];
    lines[maxLines - 1] = last.length > 3 ? `${last.slice(0, -3)}...` : `${last}...`;
  }
  return lines;
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 3
): number {
  const lines = wrapLines(ctx, text, maxWidth, maxLines);
  lines.forEach((line, idx) => {
    ctx.fillText(line, x, y + idx * lineHeight);
  });
  return y + lines.length * lineHeight;
}

function drawSectionHeading(
  ctx: CanvasRenderingContext2D,
  title: string,
  x: number,
  y: number,
  w: number
) {
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 20px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(title, x, y);

  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, y + 30);
  ctx.lineTo(x + w, y + 30);
  ctx.stroke();
}

export async function exportCompanyBackupPng({
  profile,
  progressReport,
  bizCoins,
  purchasedCount,
  language,
}: ExportCompanyBackupPngOptions): Promise<ExportCompanyBackupPngResult> {
  const strings = t(language);
  const companyName = profile.name.trim() || 'Empresa Sem Nome';
  const slug = sanitizeFilename(companyName, 'empresa');
  const filename = `startbiz-copia-seguranca-${slug}.png`;

  const canvasW = 1240;
  const marginX = 48;
  const pageW = canvasW - marginX * 2; // 1144
  const pageH = 1480;
  const pageGap = 44;
  const topPad = 40;
  const pageCount = 4;
  const canvasH = topPad * 2 + pageCount * pageH + (pageCount - 1) * pageGap;

  const canvas = document.createElement('canvas');
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    return {
      ok: false,
      filename,
      dataUrl: '',
      pageCount,
      error: 'Não foi possível inicializar a criação da imagem PNG.',
    };
  }

  // Backdrop neutral slate
  ctx.fillStyle = '#CBD5E1';
  ctx.fillRect(0, 0, canvasW, canvasH);

  const exportDateStr = new Date().toLocaleString('pt-PT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const startPage = (pageIndex: number, pageSubtitle: string): { x: number; y: number; bodyTop: number; w: number } => {
    const px = marginX;
    const py = topPad + pageIndex * (pageH + pageGap);

    // Subtle page drop shadow
    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
    drawRoundedRect(ctx, px + 4, py + 8, pageW, pageH, 24);
    ctx.fill();

    // White Page Card
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, px, py, pageW, pageH, 24);
    ctx.fill();

    // Header Banner
    ctx.fillStyle = '#071A15';
    drawRoundedRect(ctx, px, py, pageW, 132, 24);
    ctx.fill();
    ctx.fillRect(px, py + 96, pageW, 36);

    ctx.fillStyle = '#3EE984';
    ctx.font = '800 14px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('STARTBIZ · CÓPIA DE SEGURANÇA OFICIAL DA EMPRESA', px + 40, py + 28);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 32px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(companyName, px + 40, py + 54, pageW - 300);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '600 15px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(pageSubtitle, px + 40, py + 96);

    // Page Badge on right
    ctx.fillStyle = '#0F2E24';
    drawRoundedRect(ctx, px + pageW - 210, py + 34, 170, 60, 14);
    ctx.fill();
    ctx.strokeStyle = '#3EE984';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#3EE984';
    ctx.font = '800 16px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`Página ${pageIndex + 1} / ${pageCount}`, px + pageW - 125, py + 44);
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '600 12px "Plus Jakarta Sans", monospace';
    ctx.fillText(exportDateStr, px + pageW - 125, py + 68);

    // Footer stamp
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px + 40, py + pageH - 56);
    ctx.lineTo(px + pageW - 40, py + pageH - 56);
    ctx.stroke();

    ctx.fillStyle = '#64748B';
    ctx.font = '600 12px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(
      `StartBiz · Backup Integral (${companyName}) · Gerado em ${exportDateStr}`,
      px + 40,
      py + pageH - 38
    );
    ctx.textAlign = 'right';
    ctx.fillText(`Página ${pageIndex + 1} de ${pageCount}`, px + pageW - 40, py + pageH - 38);
    ctx.textAlign = 'left';

    return {
      x: px + 40,
      y: py,
      bodyTop: py + 166,
      w: pageW - 80,
    };
  };

  // ==========================================================
  // PÁGINA 1: IDENTIDADE DA EMPRESA, MARCA E FINANÇAS REAIS
  // ==========================================================
  {
    const p1 = startPage(0, 'Identidade da Empresa, Marca Visual e Resumo Financeiro');
    let curY = p1.bodyTop;

    drawSectionHeading(ctx, '1. Identidade & Proposta de Valor', p1.x, curY, p1.w);
    curY += 46;

    // Identity summary card
    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, p1.x, curY, p1.w, 340, 16);
    ctx.fill();
    ctx.stroke();

    const colW = (p1.w - 60) / 2;
    const fieldsLeft: [string, string][] = [
      ['Nome da Empresa', companyName],
      ['Setor de Atividade', profile.businessArea || '—'],
      ['Localização / Mercado', profile.location.trim() || '—'],
      ['Contactos', [profile.contactEmail, profile.contactPhone].filter(Boolean).join(' · ') || '—'],
    ];
    const fieldsRight: [string, string][] = [
      ['Produto / Serviço Principal', profile.productService.trim() || '—'],
      ['Público-Alvo Ideal', profile.targetAudience.trim() || '—'],
      ['Problema que Resolve', profile.problemSolved.trim() || '—'],
      ['Estado Atual', `${progressReport.businessStatus} (${progressReport.overallProgress}% concluído)`],
    ];

    fieldsLeft.forEach(([label, value], idx) => {
      const fy = curY + 22 + idx * 78;
      ctx.fillStyle = '#64748B';
      ctx.font = '700 12px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText(label.toUpperCase(), p1.x + 24, fy);
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 15px "Plus Jakarta Sans", Arial, sans-serif';
      drawWrappedText(ctx, value, p1.x + 24, fy + 20, colW, 20, 2);
    });

    fieldsRight.forEach(([label, value], idx) => {
      const fy = curY + 22 + idx * 78;
      const rx = p1.x + 36 + colW;
      ctx.fillStyle = '#64748B';
      ctx.font = '700 12px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText(label.toUpperCase(), rx, fy);
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 15px "Plus Jakarta Sans", Arial, sans-serif';
      drawWrappedText(ctx, value, rx, fy + 20, colW, 20, 2);
    });

    curY += 374;

    // 2. Identidade da Marca
    drawSectionHeading(ctx, '2. Identidade Visual & Marca', p1.x, curY, p1.w);
    curY += 46;

    const preset = COLOR_PRESETS[profile.brand.colors];
    const palette =
      profile.brand.customPalette && profile.brand.customPalette.length === 4
        ? profile.brand.customPalette
        : preset?.paletteColors || ['#0B7A46', '#10B981', '#3EE984', '#ECFDF5'];

    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#E2E8F0';
    drawRoundedRect(ctx, p1.x, curY, p1.w, 220, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#64748B';
    ctx.font = '700 12px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('SLOGAN OFICIAL', p1.x + 24, curY + 22);
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 22px "Plus Jakarta Sans", Arial, sans-serif';
    drawWrappedText(
      ctx,
      profile.brand.slogan.trim() ? `"${profile.brand.slogan.trim()}"` : 'Sem slogan definido',
      p1.x + 24,
      curY + 44,
      p1.w - 48,
      28,
      2
    );

    ctx.fillStyle = '#64748B';
    ctx.font = '700 12px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('ESTILO VISUAL', p1.x + 24, curY + 116);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 16px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(
      `${profile.brand.style} · Ícone: ${profile.brand.logoIcon || 'Building2'} · Paleta: ${preset?.name || profile.brand.colors}`,
      p1.x + 24,
      curY + 136
    );

    // Draw 4 color swatches
    ctx.fillStyle = '#64748B';
    ctx.font = '700 12px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('PALETA DE CORES DA MARCA', p1.x + 560, curY + 116);
    palette.forEach((hex, idx) => {
      const sx = p1.x + 560 + idx * 124;
      const sy = curY + 140;
      ctx.fillStyle = hex;
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.5;
      drawRoundedRect(ctx, sx, sy, 48, 36, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#334155';
      ctx.font = '700 12px "Plus Jakarta Sans", monospace';
      ctx.fillText(hex.toUpperCase(), sx + 54, sy + 11);
    });

    curY += 256;

    // 3. Finanças & Simulador
    drawSectionHeading(ctx, '3. Dados Financeiros & Movimento Real', p1.x, curY, p1.w);
    curY += 46;

    const finCards = [
      {
        label: 'Receitas Registadas',
        val: `${progressReport.realFinancials.totalRevenue.toLocaleString('pt-PT')}€`,
        color: '#059669',
      },
      {
        label: 'Despesas Registadas',
        val: `${progressReport.realFinancials.totalExpenses.toLocaleString('pt-PT')}€`,
        color: '#DC2626',
      },
      {
        label: 'Saldo Líquido Real',
        val: `${progressReport.realFinancials.netCashflow >= 0 ? '+' : ''}${progressReport.realFinancials.netCashflow.toLocaleString('pt-PT')}€`,
        color: progressReport.realFinancials.netCashflow >= 0 ? '#059669' : '#DC2626',
      },
      {
        label: 'Vendas Totais',
        val: `${progressReport.realFinancials.salesCount} vendas (${progressReport.realFinancials.salesTotalRevenue.toLocaleString('pt-PT')}€)`,
        color: '#0F172A',
      },
      {
        label: 'Preço Médio / Custo Unit.',
        val: `${profile.financials.averagePrice}€ / ${profile.financials.unitCost}€`,
        color: '#0F172A',
      },
      {
        label: 'Custos Fixos / Inv. Inicial',
        val: `${profile.financials.fixedCosts}€ / ${profile.financials.initialInvestment}€`,
        color: '#0F172A',
      },
    ];

    const fCardW = (p1.w - 32) / 3;
    finCards.forEach((fc, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const fx = p1.x + col * (fCardW + 16);
      const fy = curY + row * 110;

      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#E2E8F0';
      drawRoundedRect(ctx, fx, fy, fCardW, 94, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#64748B';
      ctx.font = '700 12px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText(fc.label.toUpperCase(), fx + 18, fy + 18);

      ctx.fillStyle = fc.color;
      ctx.font = '800 22px "Plus Jakarta Sans", monospace';
      ctx.fillText(fc.val, fx + 18, fy + 46, fCardW - 36);
    });
  }

  // ==========================================================
  // PÁGINA 2: CALENDÁRIO SEMANAL DE TAREFAS COMPLETO
  // ==========================================================
  {
    const p2 = startPage(1, 'Calendário Semanal de Tarefas & Execução');
    let curY = p2.bodyTop;

    const blocks = profile.weeklyCalendar || [];
    const calSettings = profile.calendarSettings || { startHour: 8, endHour: 20 };
    const slots = getTimeSlotsForRange(calSettings.startHour, calSettings.endHour);

    drawSectionHeading(
      ctx,
      `Agenda Semanal (${blocks.length} blocos · ${progressReport.weeklyCalendarStats.completed} concluídos · ${progressReport.weeklyCalendarStats.percent}%)`,
      p2.x,
      curY,
      p2.w
    );
    curY += 46;

    const tableH = Math.min(1140, 48 + slots.length * 76);
    const headerH = 48;
    const rowH = (tableH - headerH) / Math.max(1, slots.length);
    const timeColW = 86;
    const dayColW = (p2.w - timeColW) / 7;

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, p2.x, curY, p2.w, tableH, 16);
    ctx.fill();
    ctx.stroke();

    // Header row
    ctx.fillStyle = '#F1F5F9';
    ctx.fillRect(p2.x + 1, curY + 1, p2.w - 2, headerH);

    ctx.fillStyle = '#334155';
    ctx.font = '800 13px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(strings.hourCol, p2.x + timeColW / 2, curY + headerH / 2);

    WEEK_DAYS.forEach((day, dIdx) => {
      const dx = p2.x + timeColW + dIdx * dayColW;
      ctx.strokeStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.moveTo(dx, curY);
      ctx.lineTo(dx, curY + tableH);
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.fillText(strings.daysFull[day.index], dx + dayColW / 2, curY + headerH / 2);
    });

    slots.forEach((slot, rIdx) => {
      const ry = curY + headerH + rIdx * rowH;
      ctx.strokeStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.moveTo(p2.x, ry);
      ctx.lineTo(p2.x + p2.w, ry);
      ctx.stroke();

      ctx.fillStyle = '#64748B';
      ctx.font = '700 12px "Plus Jakarta Sans", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(slot, p2.x + timeColW / 2, ry + rowH / 2);

      for (let d = 0; d < 7; d++) {
        const cellBlocks = blocks.filter((b) => b.dayIndex === d && b.timeSlot === slot);
        if (cellBlocks.length === 0) continue;

        const cx = p2.x + timeColW + d * dayColW;
        const maxVis = Math.min(2, cellBlocks.length);
        const itemH = (rowH - 10 - (maxVis - 1) * 4) / maxVis;

        cellBlocks.slice(0, 2).forEach((blk, bIdx) => {
          const def = getTaskBlockDefinition(blk.taskTypeId);
          const hex = blk.categoryColor
            ? CALENDAR_COLOR_STYLES[blk.categoryColor].hex
            : def
            ? CALENDAR_COLOR_STYLES[def.defaultColor].hex
            : CALENDAR_COLOR_STYLES.indigo.hex;

          const bx = cx + 5;
          const by = ry + 5 + bIdx * (itemH + 4);
          const bw = dayColW - 10;

          ctx.fillStyle = hex.bg;
          ctx.strokeStyle = hex.border;
          ctx.lineWidth = 1.25;
          drawRoundedRect(ctx, bx, by, bw, itemH, 7);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = hex.text;
          ctx.font = '700 11px "Plus Jakarta Sans", Arial, sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          const label =
            blk.taskTypeId === 'custom'
              ? blk.customTitle || 'Tarefa'
              : strings.taskTitles[blk.taskTypeId] || def?.title || 'Tarefa';
          const prefix = blk.completed ? '✓ ' : '';
          ctx.fillText(`${prefix}${label}`, bx + 7, by + itemH / 2, bw - 14);
        });
      }
    });

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
  }

  // ==========================================================
  // PÁGINA 3: PROGRESSO, BIZCOINS, CONQUISTAS & OBJETIVOS
  // ==========================================================
  {
    const p3 = startPage(2, 'Progresso dos Departamentos, BizCoins, Conquistas & Metas');
    let curY = p3.bodyTop;

    drawSectionHeading(
      ctx,
      `1. Progresso Global (${progressReport.overallProgress}%) & Carteira StartBiz`,
      p3.x,
      curY,
      p3.w
    );
    curY += 46;

    // Top summary row
    const topBoxW = (p3.w - 32) / 3;
    const summaryBoxes = [
      { label: 'Progresso Global', value: `${progressReport.overallProgress}%`, sub: progressReport.businessStatus },
      { label: 'Saldo BizCoins', value: `${bizCoins} BizCoins`, sub: `${purchasedCount} itens na Loja StartBiz` },
      {
        label: 'Conquistas Desbloqueadas',
        value: `${Object.keys(profile.unlockedAchievements || {}).length} / ${ACHIEVEMENT_DEFINITIONS.length}`,
        sub: 'Marcos da empresa atingidos',
      },
    ];
    summaryBoxes.forEach((sb, idx) => {
      const bx = p3.x + idx * (topBoxW + 16);
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#E2E8F0';
      drawRoundedRect(ctx, bx, curY, topBoxW, 96, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#64748B';
      ctx.font = '700 12px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText(sb.label.toUpperCase(), bx + 18, curY + 16);
      ctx.fillStyle = '#0B7A46';
      ctx.font = '800 24px "Plus Jakarta Sans", monospace';
      ctx.fillText(sb.value, bx + 18, curY + 40);
      ctx.fillStyle = '#475569';
      ctx.font = '600 12px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText(sb.sub, bx + 18, curY + 72);
    });

    curY += 120;

    // 8 Departments
    drawSectionHeading(ctx, '2. Evolução nos 8 Departamentos', p3.x, curY, p3.w);
    curY += 44;

    const deptW = (p3.w - 20) / 2;
    progressReport.departments.forEach((dept, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const dx = p3.x + col * (deptW + 20);
      const dy = curY + row * 72;

      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#E2E8F0';
      drawRoundedRect(ctx, dx, dy, deptW, 60, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 14px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText(dept.name, dx + 16, dy + 12);

      ctx.fillStyle = '#0B7A46';
      ctx.font = '800 14px "Plus Jakarta Sans", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${dept.percent}% (${dept.completedSteps}/${dept.totalSteps})`, dx + deptW - 16, dy + 12);
      ctx.textAlign = 'left';

      // Progress bar
      ctx.fillStyle = '#E2E8F0';
      drawRoundedRect(ctx, dx + 16, dy + 38, deptW - 32, 8, 4);
      ctx.fill();
      if (dept.percent > 0) {
        ctx.fillStyle = '#10B981';
        drawRoundedRect(
          ctx,
          dx + 16,
          dy + 38,
          Math.max(10, ((deptW - 32) * dept.percent) / 100),
          8,
          4
        );
        ctx.fill();
      }
    });

    curY += 312;

    // Conquistas
    drawSectionHeading(ctx, '3. Conquistas & Objetivos Estratégicos', p3.x, curY, p3.w);
    curY += 44;

    const unlockedMap = profile.unlockedAchievements || {};
    const achW = (p3.w - 24) / 4;
    ACHIEVEMENT_DEFINITIONS.forEach((ach, idx) => {
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      const ax = p3.x + col * (achW + 8);
      const ay = curY + row * 76;
      const isUnlocked = Boolean(unlockedMap[ach.id]);

      ctx.fillStyle = isUnlocked ? '#ECFDF5' : '#F8FAFC';
      ctx.strokeStyle = isUnlocked ? '#34D399' : '#E2E8F0';
      drawRoundedRect(ctx, ax, ay, achW, 66, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isUnlocked ? '#065F46' : '#64748B';
      ctx.font = '800 12px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText(isUnlocked ? `✓ ${ach.title}` : `• ${ach.title}`, ax + 10, ay + 12, achW - 20);

      ctx.fillStyle = isUnlocked ? '#047857' : '#94A3B8';
      ctx.font = '700 11px "Plus Jakarta Sans", monospace';
      ctx.fillText(
        `+${ach.coinReward} BizCoins · ${isUnlocked ? 'Desbloqueada' : 'Bloqueada'}`,
        ax + 10,
        ay + 36,
        achW - 20
      );
    });

    curY += 326;

    // Objetivos da empresa
    const goals = profile.goals || [];
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 16px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(`Objetivos Ativos (${goals.length})`, p3.x, curY);
    curY += 28;

    if (goals.length === 0) {
      ctx.fillStyle = '#64748B';
      ctx.font = '600 13px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText('Ainda sem objetivos mensuráveis definidos.', p3.x, curY);
    } else {
      goals.slice(0, 4).forEach((g, idx) => {
        const gy = curY + idx * 34;
        ctx.fillStyle = '#F8FAFC';
        drawRoundedRect(ctx, p3.x, gy, p3.w, 28, 8);
        ctx.fill();
        ctx.fillStyle = g.isCompleted ? '#059669' : '#0F172A';
        ctx.font = '700 13px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.fillText(
          `${g.isCompleted ? '✓' : '○'} ${g.title} — ${g.currentValue}/${g.targetValue} ${g.unit} (Prazo: ${g.deadline})`,
          p3.x + 12,
          gy + 6,
          p3.w - 24
        );
      });
    }
  }

  // ==========================================================
  // PÁGINA 4: PRODUTOS, CLIENTES, EQUIPA & HISTÓRICO COMPLETO
  // ==========================================================
  {
    const p4 = startPage(3, 'Catálogo, Clientes, Equipa, Marketing & Histórico de Atividades');
    let curY = p4.bodyTop;

    const halfW = (p4.w - 24) / 2;

    // Left: Produtos & Stock
    drawSectionHeading(
      ctx,
      `1. Produtos & Stock (${(profile.products || []).length})`,
      p4.x,
      curY,
      halfW
    );
    // Right: Clientes
    drawSectionHeading(
      ctx,
      `2. Base de Clientes (${(profile.clients || []).length})`,
      p4.x + halfW + 24,
      curY,
      halfW
    );

    const listTop = curY + 42;
    const products = profile.products || [];
    const clients = profile.clients || [];

    if (products.length === 0) {
      ctx.fillStyle = '#64748B';
      ctx.font = '600 13px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText('Sem produtos registados.', p4.x, listTop);
    } else {
      products.slice(0, 6).forEach((prod, idx) => {
        const py = listTop + idx * 38;
        ctx.fillStyle = '#F8FAFC';
        drawRoundedRect(ctx, p4.x, py, halfW, 32, 8);
        ctx.fill();
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 13px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.fillText(
          `${prod.name} (${prod.type}) · ${prod.price}€ · Stock: ${prod.type === 'Serviço' ? '∞' : prod.stock}`,
          p4.x + 12,
          py + 8,
          halfW - 24
        );
      });
    }

    if (clients.length === 0) {
      ctx.fillStyle = '#64748B';
      ctx.font = '600 13px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText('Sem clientes registados.', p4.x + halfW + 24, listTop);
    } else {
      clients.slice(0, 6).forEach((cli, idx) => {
        const cy = listTop + idx * 38;
        const cx = p4.x + halfW + 24;
        ctx.fillStyle = '#F8FAFC';
        drawRoundedRect(ctx, cx, cy, halfW, 32, 8);
        ctx.fill();
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 13px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.fillText(
          `${cli.name} (${cli.category}) · ${cli.totalSpent || 0}€`,
          cx + 12,
          cy + 8,
          halfW - 24
        );
      });
    }

    curY += 290;

    // Equipa & Marketing row
    drawSectionHeading(
      ctx,
      `3. Equipa (${(profile.team || []).length}) & Marketing (${(profile.campaigns || []).length} campanhas)`,
      p4.x,
      curY,
      p4.w
    );
    curY += 44;

    const team = profile.team || [];
    const campaigns = profile.campaigns || [];
    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#E2E8F0';
    drawRoundedRect(ctx, p4.x, curY, p4.w, 128, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0F172A';
    ctx.font = '700 13px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(
      `Equipa: ${team.length > 0 ? team.slice(0, 4).map((m) => `${m.name} (${m.role})`).join(' · ') : 'Fundador a operar individualmente'}`,
      p4.x + 18,
      curY + 20,
      p4.w - 36
    );
    ctx.fillText(
      `Canais de Marketing: ${profile.marketingChannels.length > 0 ? profile.marketingChannels.join(', ') : 'Ainda não definidos'}`,
      p4.x + 18,
      curY + 52,
      p4.w - 36
    );
    ctx.fillText(
      `Campanhas Registadas: ${campaigns.length > 0 ? campaigns.slice(0, 3).map((c) => `${c.name} (${c.budget}€)`).join(' · ') : 'Nenhuma campanha lançada ainda'}`,
      p4.x + 18,
      curY + 84,
      p4.w - 36
    );

    curY += 156;

    // Histórico cronológico
    const history = profile.activityHistory || [];
    drawSectionHeading(
      ctx,
      `4. Histórico Recente de Atividades (${history.length} registos)`,
      p4.x,
      curY,
      p4.w
    );
    curY += 46;

    if (history.length === 0) {
      ctx.fillStyle = '#64748B';
      ctx.font = '600 13px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText('Ainda sem atividades registadas no histórico.', p4.x, curY);
    } else {
      history.slice(0, 14).forEach((entry, idx) => {
        const hy = curY + idx * 44;
        ctx.fillStyle = idx % 2 === 0 ? '#F8FAFC' : '#FFFFFF';
        ctx.strokeStyle = '#E2E8F0';
        drawRoundedRect(ctx, p4.x, hy, p4.w, 38, 8);
        ctx.fill();
        ctx.stroke();

        const ts = new Date(entry.timestamp).toLocaleString('pt-PT', {
          day: '2-digit',
          month: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        });

        ctx.fillStyle = '#64748B';
        ctx.font = '700 12px "Plus Jakarta Sans", monospace';
        ctx.fillText(ts, p4.x + 14, hy + 11);

        ctx.fillStyle = '#0B7A46';
        ctx.font = '800 11px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.fillText(entry.category.toUpperCase(), p4.x + 132, hy + 12);

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 13px "Plus Jakarta Sans", Arial, sans-serif';
        const lineText = entry.detail ? `${entry.title} — ${entry.detail}` : entry.title;
        ctx.fillText(lineText, p4.x + 245, hy + 11, p4.w - 265);
      });
    }
  }

  let dataUrl = '';
  try {
    dataUrl = canvas.toDataURL('image/png');
  } catch {
    dataUrl = '';
  }

  const dlRes = await exportCanvasAsPng(canvas, filename);
  return {
    ok: dlRes.ok || Boolean(dataUrl),
    filename,
    dataUrl,
    pageCount,
    error: dlRes.ok ? undefined : dlRes.error,
  };
}
