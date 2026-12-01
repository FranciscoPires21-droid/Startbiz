import { describe, expect, it } from 'vitest';
import { BIZ_STORE_ITEMS } from '../../data/bizStoreItems';
import { COLOR_PRESETS } from '../../data/brandTemplates';

describe('BIZ_STORE_ITEMS catalog integrity', () => {
  it('contains unique IDs, valid categories, and positive BizCoins prices', () => {
    expect(BIZ_STORE_ITEMS.length).toBeGreaterThanOrEqual(8);
    const ids = new Set(BIZ_STORE_ITEMS.map((item) => item.id));
    expect(ids.size).toBe(BIZ_STORE_ITEMS.length);

    BIZ_STORE_ITEMS.forEach((item) => {
      expect(item.price).toBeGreaterThan(0);
      expect(item.title.trim().length).toBeGreaterThan(0);
      expect(item.description.trim().length).toBeGreaterThan(0);
    });
  });

  it('provides valid ColorPresetId and populated payload per category', () => {
    BIZ_STORE_ITEMS.forEach((item) => {
      if (item.category === 'tips_pack') {
        expect(item.tipsContent && item.tipsContent.length).toBeGreaterThan(0);
      } else if (item.category === 'brand_identity') {
        expect(item.brandPreset).toBeDefined();
        expect(COLOR_PRESETS[item.brandPreset!.colors]).toBeDefined();
        expect(item.brandPreset!.slogan.trim().length).toBeGreaterThan(0);
      } else if (item.category === 'business_kit') {
        expect(item.kitHighlights && item.kitHighlights.length).toBeGreaterThan(0);
      }
    });
  });
});
