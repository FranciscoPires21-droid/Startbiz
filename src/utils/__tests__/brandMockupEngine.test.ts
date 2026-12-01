import { describe, expect, it } from 'vitest';
import { createFreshProfile } from '../storage';
import {
  analyzeBrandIdentity,
  detectSectorFocus,
  getCuratedMockupsForBrand,
  getMockupVariationConfig,
  MOCKUP_CATEGORIES,
  MOCKUP_TEMPLATES,
} from '../brandMockupEngine';

describe('brandMockupEngine', () => {
  it('contains 24 mockup templates distributed across 6 categories (4 each)', () => {
    expect(MOCKUP_CATEGORIES).toHaveLength(6);
    expect(MOCKUP_TEMPLATES).toHaveLength(24);

    const uniqueIds = new Set(MOCKUP_TEMPLATES.map((tpl) => tpl.id));
    expect(uniqueIds.size).toBe(24);

    MOCKUP_CATEGORIES.forEach((cat) => {
      const count = MOCKUP_TEMPLATES.filter((t) => t.category === cat.id).length;
      expect(count).toBe(4);
    });
  });

  it('detects sector focus accurately from business area and description', () => {
    const fashion = createFreshProfile();
    fashion.name = 'Atelier Sol';
    fashion.businessArea = 'Loja';
    fashion.productService = 'Vestuário sustentável e streetwear';
    expect(detectSectorFocus(fashion).focus).toBe('fashion');

    const food = createFreshProfile();
    food.name = 'Forno da Vila';
    food.businessArea = 'Restaurante';
    food.productService = 'Pizza artesanal e pastelaria';
    expect(detectSectorFocus(food).focus).toBe('food');

    const tech = createFreshProfile();
    tech.name = 'NuvemData';
    tech.businessArea = 'Tecnologia';
    tech.productService = 'Plataforma SaaS de gestão';
    expect(detectSectorFocus(tech).focus).toBe('tech');

    const cosmetics = createFreshProfile();
    cosmetics.name = 'Brisa Botânica';
    cosmetics.businessArea = 'Beleza';
    cosmetics.productService = 'Sérum natural e cremes de skincare';
    expect(detectSectorFocus(cosmetics).focus).toBe('cosmetics');

    const agency = createFreshProfile();
    agency.name = 'Eixo Criativo';
    agency.businessArea = 'Serviços';
    agency.productService = 'Agência de marketing e design';
    expect(detectSectorFocus(agency).focus).toBe('agency');
  });

  it('preserves exact brand colors, slogan, logo, and typography without inventing colors', () => {
    const profile = createFreshProfile();
    profile.name = 'Nordic Studio';
    profile.brand.style = 'Elegante';
    profile.brand.slogan = 'Arquitetura intemporal';
    profile.brand.logoIcon = 'Gem';
    const customPalette: [string, string, string, string] = [
      '#1E293B',
      '#64748B',
      '#D97706',
      '#FEF3C7',
    ];
    profile.brand.customPalette = customPalette;
    profile.brand.uploadedLogoUrl = 'data:image/png;base64,AAAA';

    const analysis = analyzeBrandIdentity(profile);
    expect(analysis.brandName).toBe('Nordic Studio');
    expect(analysis.slogan).toBe('Arquitetura intemporal');
    expect(analysis.palette).toEqual(customPalette);
    expect(analysis.primaryColor).toBe('#1E293B');
    expect(analysis.accentColor).toBe('#D97706');
    expect(analysis.onPrimaryText).toBe('#FFFFFF');
    expect(analysis.typography.isSerif).toBe(true);
    expect(analysis.uploadedLogoUrl).toBe('data:image/png;base64,AAAA');
  });

  it('computes dark WCAG contrast text when primary color is bright', () => {
    const profile = createFreshProfile();
    profile.name = 'Sol Claro';
    const analysis = analyzeBrandIdentity(profile, {
      colors: ['#FDE047', '#FACC15', '#0F172A', '#FEFCE8'],
    });
    expect(analysis.onPrimaryText).toBe('#0F172A');
  });

  it('prioritizes sector-appropriate mockups at the top of curated recommendations', () => {
    const fashionProfile = createFreshProfile();
    fashionProfile.businessArea = 'Loja';
    fashionProfile.productService = 'Moda urbana e t-shirts';
    const fashionTopIds = getCuratedMockupsForBrand(
      analyzeBrandIdentity(fashionProfile)
    )
      .slice(0, 5)
      .map((item) => item.template.id);
    expect(fashionTopIds).toContain('tshirt-flatlay');
    expect(fashionTopIds).toContain('hang-tag');

    const techProfile = createFreshProfile();
    techProfile.businessArea = 'Tecnologia';
    techProfile.productService = 'Aplicação móvel e plataforma web';
    const techTopIds = getCuratedMockupsForBrand(
      analyzeBrandIdentity(techProfile)
    )
      .slice(0, 5)
      .map((item) => item.template.id);
    expect(techTopIds).toContain('website-desktop');
    expect(techTopIds).toContain('mobile-app');

    const foodProfile = createFreshProfile();
    foodProfile.businessArea = 'Restaurante';
    foodProfile.productService = 'Café e padaria artesanal';
    const foodTopIds = getCuratedMockupsForBrand(
      analyzeBrandIdentity(foodProfile)
    )
      .slice(0, 6)
      .map((item) => item.template.id);
    expect(foodTopIds).toContain('storefront');
    expect(foodTopIds).toContain('uniform');
  });

  it('cycles through studio variation configs cleanly', () => {
    const v0Light = getMockupVariationConfig(0, 'light');
    const v0Dark = getMockupVariationConfig(0, 'dark');
    const v1 = getMockupVariationConfig(1, 'light');
    const v2 = getMockupVariationConfig(2, 'light');

    expect(v0Light.surfaceTone).toBe('neutral');
    expect(v0Dark.surfaceTone).toBe('dark');
    expect(v1.surfaceTone).toBe('brand');
    expect(v2.surfaceTone).toBe('dark');
  });
});
