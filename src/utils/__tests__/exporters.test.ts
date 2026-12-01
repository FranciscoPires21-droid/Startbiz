import { describe, expect, it } from 'vitest';
import { createFreshProfile } from '../storage';
import { sanitizeFilename } from '../pngExporter';
import { generatePresentationDeck } from '../presentationGenerator';
import {
  escapeHtml,
  generateWebsiteHtml,
  renderWebsiteBlocksBodyHtml,
  sanitizeHrefAnchor,
  sanitizeImageUrl,
} from '../websiteHtmlGenerator';
import { WebsiteBlock } from '../../types';

describe('sanitizeFilename', () => {
  it('preserves base ASCII characters after normalizing Portuguese diacritics', () => {
    expect(sanitizeFilename('Café & Pão Artesanal!')).toBe('cafe_pao_artesanal');
    expect(sanitizeFilename('Ação Estratégica — 2026')).toBe('acao_estrategica_2026');
  });

  it('uses fallback when name is empty or punctuation-only', () => {
    expect(sanitizeFilename('   ', 'marca')).toBe('marca');
    expect(sanitizeFilename('!!!')).toBe('startbiz');
  });
});

describe('websiteHtmlGenerator security', () => {
  it('escapes HTML tags and quotes cleanly', () => {
    expect(escapeHtml('<script>alert("xss")</script>')).toBe(
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'
    );
  });

  it('strips dangerous javascript: and data:text/html image URLs', () => {
    expect(sanitizeImageUrl('javascript:alert(1)')).toBe('');
    expect(sanitizeImageUrl('data:text/html,<script>alert(1)</script>')).toBe('');
    expect(sanitizeImageUrl('https://example.com/logo.png')).toBe('https://example.com/logo.png');
    expect(sanitizeImageUrl('data:image/png;base64,AAA=')).toBe('data:image/png;base64,AAA=');
  });

  it('sanitizes anchor href slugs and disallows injected CSS classes', () => {
    expect(sanitizeHrefAnchor('Sobre Nós & Preços')).toBe('sobre-nos-precos');

    const maliciousBlock: WebsiteBlock = {
      id: 'b1',
      type: 'title',
      content: {
        text: '<img src=x onerror=alert(1)>',
      },
      styles: {
        bg: 'bg-white" onclick="alert(1)',
        textColor: 'text-slate-900',
        align: 'center',
        paddingY: 'md',
      },
    };

    const bodyHtml = renderWebsiteBlocksBodyHtml([maliciousBlock]);
    expect(bodyHtml).not.toContain('<img src=x');
    expect(bodyHtml).not.toContain('onclick="alert(1)"');
    expect(bodyHtml).toContain('&lt;img src=x onerror=alert(1)&gt;');

    const fullHtml = generateWebsiteHtml([maliciousBlock], 'Marca <script>', 'Slogan "Teste"');
    expect(fullHtml).toContain('<title>Marca &lt;script&gt; - Website Oficial</title>');
    expect(fullHtml).toContain('content="Slogan &quot;Teste&quot;"');
  });
});

describe('generatePresentationDeck', () => {
  it('generates valid slides even with NaN/negative financials and empty fields', () => {
    const base = createFreshProfile();
    const profile = {
      ...base,
      name: '',
      financials: {
        ...base.financials,
        averagePrice: Number.NaN,
        expectedClients: -10,
        unitCost: Number.NEGATIVE_INFINITY,
        fixedCosts: Number.NaN,
      },
    };

    const slides = generatePresentationDeck(profile, { tone: 'investor' });
    expect(slides.length).toBeGreaterThanOrEqual(5);
    slides.forEach((slide) => {
      const joined = `${slide.title} ${slide.subtitle} ${slide.contentPoints.join(' ')}`;
      expect(joined).not.toContain('NaN');
      expect(joined).not.toContain('Infinity');
    });
  });
});
