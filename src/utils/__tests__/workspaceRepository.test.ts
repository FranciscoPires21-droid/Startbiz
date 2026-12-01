import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  NOTES_STORAGE_KEY,
  STORAGE_KEY,
  createFreshProfile,
} from '../storage';
import {
  WORKSPACE_STORAGE_KEY,
  workspaceRepository,
} from '../workspaceRepository';

function createMemoryStorage() {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  };
}

describe('workspaceRepository', () => {
  let memoryStorage: ReturnType<typeof createMemoryStorage>;

  beforeEach(() => {
    memoryStorage = createMemoryStorage();
    vi.stubGlobal('localStorage', memoryStorage);
    workspaceRepository.clearLastSaveError();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('recovers safely when stored JSON is corrupted', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    memoryStorage.setItem(WORKSPACE_STORAGE_KEY, '{corrupted_json!!');

    const state = workspaceRepository.loadWorkspace();
    expect(state.version).toBe(3);
    expect(state.companies).toHaveLength(1);
    expect(state.activeCompanyId).toBe(state.companies[0].id);
    expect(errorSpy).toHaveBeenCalled();
  });

  it('migrates legacy v2 profile and notes cleanly into v3 workspace', () => {
    const legacyProfile = {
      ...createFreshProfile(),
      id: 'legacy-1',
      name: 'Oficina Alfa',
    };
    const legacyNotes = [
      {
        id: 'note-legacy',
        title: 'Nota Antiga',
        content: 'Conteúdo preservado',
        category: 'Geral' as const,
        colorTag: 'indigo' as const,
        isPinned: false,
        createdAt: '2026-01-01T00:00:00.000Z',
        updatedAt: '2026-01-01T00:00:00.000Z',
      },
    ];
    memoryStorage.setItem(STORAGE_KEY, JSON.stringify(legacyProfile));
    memoryStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(legacyNotes));

    const migrated = workspaceRepository.loadWorkspace();
    expect(migrated.companies).toHaveLength(1);
    expect(migrated.companies[0].id).toBe('legacy-1');
    expect(migrated.companies[0].name).toBe('Oficina Alfa');
    expect(migrated.companies[0].notes).toHaveLength(1);
    expect(memoryStorage.getItem(WORKSPACE_STORAGE_KEY)).not.toBeNull();
  });

  it('isolates multiple companies across create, switch, update, and delete', () => {
    const initial = workspaceRepository.loadWorkspace();
    const updatedInitial = workspaceRepository.updateCompany(
      initial,
      initial.activeCompanyId,
      (c) => ({ ...c, name: 'Empresa Um' })
    );

    const { nextState: withTwo, newCompany } = workspaceRepository.createCompany(
      updatedInitial,
      { name: 'Empresa Dois' }
    );

    expect(withTwo.companies).toHaveLength(2);
    expect(withTwo.activeCompanyId).toBe(newCompany.id);
    expect(withTwo.companies[0].name).toBe('Empresa Um');

    const switched = workspaceRepository.switchCompany(withTwo, initial.activeCompanyId);
    expect(switched.activeCompanyId).toBe(initial.activeCompanyId);

    const afterDeleteOne = workspaceRepository.deleteCompany(switched, initial.activeCompanyId);
    expect(afterDeleteOne.companies).toHaveLength(1);
    expect(afterDeleteOne.activeCompanyId).toBe(newCompany.id);

    const afterDeleteLast = workspaceRepository.deleteCompany(afterDeleteOne, newCompany.id);
    expect(afterDeleteLast.companies).toHaveLength(1);
    expect(afterDeleteLast.companies[0].id).not.toBe(newCompany.id);
  });

  it('exports and merges backup JSON without overwriting unrelated companies and rejects malformed JSON', () => {
    const initial = workspaceRepository.loadWorkspace();
    const stateA = workspaceRepository.updateCompany(initial, initial.activeCompanyId, (c) => ({
      ...c,
      name: 'Existente Local',
    }));

    const externalCompany = {
      ...createFreshProfile(),
      id: 'ext-company-99',
      name: 'Importada Externa',
    };
    const backupJson = workspaceRepository.exportCompanyJson(externalCompany);

    const okResult = workspaceRepository.importBackupJson(backupJson, stateA);
    expect(okResult.ok).toBe(true);
    if (okResult.ok) {
      expect(okResult.importedCount).toBe(1);
      expect(okResult.nextState.companies).toHaveLength(2);
      expect(okResult.nextState.companies.some((c) => c.name === 'Existente Local')).toBe(true);
      expect(okResult.nextState.companies.some((c) => c.name === 'Importada Externa')).toBe(true);
    }

    const badResult = workspaceRepository.importBackupJson('not json at all', stateA);
    expect(badResult.ok).toBe(false);
  });

  it('surfaces QuotaExceededError via getLastSaveError and clears cleanly', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const state = workspaceRepository.loadWorkspace();
    vi.spyOn(memoryStorage, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });

    const saveResult = workspaceRepository.saveWorkspace(state);
    expect(saveResult.ok).toBe(false);
    expect(saveResult.error).toContain('armazenamento');
    expect(workspaceRepository.getLastSaveError()).toBe(saveResult.error);

    workspaceRepository.clearLastSaveError();
    expect(workspaceRepository.getLastSaveError()).toBeNull();
    expect(errorSpy).toHaveBeenCalled();
  });

  it('preserves BizCoins and purchased store items when importing a single-company backup and sanitizes invalid numeric fields', () => {
    const base = workspaceRepository.loadWorkspace();
    const stateWithCoins = {
      ...base,
      bizCoins: 175,
      purchasedStoreItemIds: ['pack-vendas-1', 'brand-eco'],
    };

    const companyJson = JSON.stringify({
      format: 'startbiz-company-v3',
      company: {
        id: 'imported-safe-1',
        name: 'Loja Segura',
        financials: {
          averagePrice: Number.NaN,
          expectedClients: -12,
          unitCost: 5,
          fixedCosts: 100,
          initialInvestment: 200,
          monthlySalesTarget: 500,
        },
      },
    });

    const imported = workspaceRepository.importBackupJson(companyJson, stateWithCoins);
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.nextState.bizCoins).toBe(175);
      expect(imported.nextState.purchasedStoreItemIds).toEqual([
        'pack-vendas-1',
        'brand-eco',
      ]);
      const added = imported.nextState.companies.find((c) => c.id === 'imported-safe-1');
      expect(added?.financials.averagePrice).toBe(0);
      expect(added?.financials.expectedClients).toBe(0);
    }

    const emptyRes = workspaceRepository.importBackupJson('   ', stateWithCoins);
    expect(emptyRes.ok).toBe(false);
  });
});
