import { describe, expect, it } from 'vitest';
import {
  INSTANT_NICHES,
  buildCompanyFromInstantPreview,
  generateInstantCompanyPreview,
} from '../instantStarter';
import { ESSENTIAL_TASK_IDS } from '../../data/calendarTasks';
import { computeMicroWinJourney } from '../../hooks/useMicroWins';
import { createFreshProfile } from '../storage';

describe('instantStarter', () => {
  it('exposes non-empty valid instant niches', () => {
    expect(INSTANT_NICHES.length).toBeGreaterThanOrEqual(5);
    INSTANT_NICHES.forEach((niche) => {
      expect(niche.id.length).toBeGreaterThan(0);
      expect(niche.label.length).toBeGreaterThan(0);
      expect(niche.sampleNames.length).toBeGreaterThan(0);
      expect(niche.sampleSlogans.length).toBeGreaterThan(0);
      expect(niche.averagePrice).toBeGreaterThan(0);
      expect(niche.expectedClients).toBeGreaterThan(0);
    });
  });

  it('generates deterministic previews and respects custom idea & variationSeed', () => {
    const p1 = generateInstantCompanyPreview('Pastelaria Doce Lua', undefined, 0);
    const p2 = generateInstantCompanyPreview('Pastelaria Doce Lua', undefined, 1);

    expect(p1.nicheId).toBe('cafe-bakery');
    expect(p1.companyName).toBe('Pastelaria Doce Lua');
    expect(p1.productName).toBe('Pastelaria Doce Lua');
    expect(p1.palette).toHaveLength(4);
    expect(p1.monthlyRevenue).toBeGreaterThan(0);
    expect(p1.miniPlanPoints).toHaveLength(3);

    // Variation seed deterministically cycles slogan/social headline
    expect(p1.slogan).not.toBe(p2.slogan);
    expect(p1.variationIndex).toBe(0);
    expect(p2.variationIndex).toBe(1);

    const sameAsP2 = generateInstantCompanyPreview('Pastelaria Doce Lua', undefined, 1);
    expect(sameAsP2.slogan).toBe(p2.slogan);
    expect(sameAsP2.sampleSocialHeadline).toBe(p2.sampleSocialHeadline);
  });

  it('builds a full CompanyProfile with calendar essentials, product, financials, and activityLog', () => {
    const preview = generateInstantCompanyPreview('', 'tech-saas', 2);
    const profile = buildCompanyFromInstantPreview(preview);

    expect(profile.name).toBe(preview.companyName);
    expect(profile.businessArea).toBe('Tecnologia');
    expect(profile.isCalendarCompleted).toBe(true);
    expect(profile.calendarSetupRewarded).toBe(true);

    const scheduledIds = new Set((profile.weeklyCalendar || []).map((b) => b.taskTypeId));
    ESSENTIAL_TASK_IDS.forEach((essentialId) => {
      expect(scheduledIds.has(essentialId)).toBe(true);
    });

    const products = profile.products || [];
    expect(products).toHaveLength(1);
    expect(products[0].name).toBe(preview.productName);
    expect(products[0].price).toBeGreaterThan(0);

    expect(profile.financials.averagePrice).toBeGreaterThan(0);
    expect(profile.financials.expectedClients).toBeGreaterThan(0);
    expect((profile.activityHistory || []).length).toBeGreaterThanOrEqual(1);
  });
});

describe('computeMicroWinJourney', () => {
  it('starts low on a fresh profile and advances sharply on an instant-built profile', () => {
    const fresh = createFreshProfile();
    const freshJourney = computeMicroWinJourney(fresh);

    expect(freshJourney.steps).toHaveLength(7);
    expect(freshJourney.completedCount).toBe(0);
    expect(freshJourney.percent).toBe(0);
    expect(freshJourney.currentStep.id).toBe('idea');
    expect(freshJourney.nextStep).not.toBeNull();

    const preview = generateInstantCompanyPreview('Loja Eco Verde', 'eco-shop', 0);
    const instantProfile = buildCompanyFromInstantPreview(preview);
    const instantJourney = computeMicroWinJourney(instantProfile);

    expect(instantJourney.completedCount).toBeGreaterThanOrEqual(5);
    expect(instantJourney.percent).toBeGreaterThanOrEqual(70);
    expect(instantJourney.steps.find((s) => s.id === 'idea')?.completed).toBe(true);
    expect(instantJourney.steps.find((s) => s.id === 'brand')?.completed).toBe(true);
    expect(instantJourney.steps.find((s) => s.id === 'produtos')?.completed).toBe(true);
    expect(instantJourney.steps.find((s) => s.id === 'client')?.completed).toBe(true);
    expect(instantJourney.steps.find((s) => s.id === 'finances')?.completed).toBe(true);
    expect(instantJourney.currentStep.id).toBe('marketing');
  });
});
