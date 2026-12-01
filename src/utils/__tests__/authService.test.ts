import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AccountAuthService } from '../../../server/authService';
import { createFreshWorkspaceState } from '../workspaceRepository';

describe('AccountAuthService (username + password + state persistence)', () => {
  let tmpDir = '';
  let service: AccountAuthService;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'startbiz-auth-test-'));
    service = new AccountAuthService(tmpDir, 'test-secret-key-for-vitest-only');
  });

  afterEach(() => {
    if (tmpDir && fs.existsSync(tmpDir)) {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('registers a new account with scrypt password hashing and rejects duplicates', async () => {
    const freshWorkspace = createFreshWorkspaceState();
    const res1 = await service.register('Francisco.21', 'segredo123', {
      workspace: freshWorkspace,
      lastView: 'calendar_builder',
      isEditingCalendar: false,
    });

    expect(res1.ok).toBe(true);
    if (res1.ok) {
      expect(res1.user.username).toBe('Francisco.21');
      expect(res1.token).toContain('.');
      expect(res1.state?.lastView).toBe('calendar_builder');
    }

    // Stored file must not contain plaintext password
    const rawFile = fs.readFileSync(path.join(tmpDir, 'accounts.json'), 'utf8');
    expect(rawFile).not.toContain('segredo123');

    // Case-insensitive duplicate check
    const dup = await service.register('francisco.21', 'outraPass');
    expect(dup.ok).toBe(false);
    if (!dup.ok) {
      expect(dup.status).toBe(409);
    }
  });

  it('validates username/email format, supports accents and spaces, and enforces minimum password length', async () => {
    const shortUser = await service.register('ab', '1234');
    expect(shortUser.ok).toBe(false);

    const invalidChars = await service.register('user<script>', '1234');
    expect(invalidChars.ok).toBe(false);

    const shortPass = await service.register('valid_user', '123');
    expect(shortPass.ok).toBe(false);

    const emailReg = await service.register('FranciscoPires.21@hotmail.com', 'pass1234');
    expect(emailReg.ok).toBe(true);
    const emailLogin = service.login('franciscopires.21@hotmail.com', 'pass1234');
    expect(emailLogin.ok).toBe(true);

    const accentedReg = await service.register('João   Silva', 'pass1234');
    expect(accentedReg.ok).toBe(true);
    if (accentedReg.ok) {
      expect(accentedReg.user.username).toBe('João Silva');
    }
    const accentedLogin = service.login('joão silva', 'pass1234');
    expect(accentedLogin.ok).toBe(true);
  });

  it('saves and restores exact workspace, BizCoins, and lastView across sessions independently per account', async () => {
    const wsA = createFreshWorkspaceState();
    await service.register('maria.silva', 'passA', {
      workspace: wsA,
      lastView: 'calendar_builder',
      isEditingCalendar: false,
    });

    // Simulate Maria working in Finances with 120 BizCoins and custom company name
    wsA.companies[0].name = 'Pastelaria Maria';
    wsA.companies[0].isCalendarCompleted = true;
    wsA.bizCoins = 120;

    const saveRes = await service.saveAccountState('maria.silva', {
      workspace: wsA,
      lastView: 'finances',
      isEditingCalendar: false,
    });
    expect(saveRes.ok).toBe(true);

    // Create Account B -> must start completely fresh at 0
    const wsB = createFreshWorkspaceState();
    const regB = await service.register('joao.tech', 'passB', {
      workspace: wsB,
      lastView: 'calendar_builder',
      isEditingCalendar: false,
    });
    expect(regB.ok).toBe(true);
    if (regB.ok) {
      const bWorkspace = regB.state?.workspace as {
        bizCoins: number;
        companies: { name: string; isCalendarCompleted: boolean }[];
      };
      expect(bWorkspace.bizCoins).toBe(0);
      expect(bWorkspace.companies[0].name).toBe('');
      expect(bWorkspace.companies[0].isCalendarCompleted).toBe(false);
    }

    // Re-login as Maria (case-insensitive username) -> restores exact view & data
    const loginA = service.login('MARIA.SILVA', 'passA');
    expect(loginA.ok).toBe(true);
    if (loginA.ok) {
      expect(loginA.state?.lastView).toBe('finances');
      const restoredWs = loginA.state?.workspace as {
        bizCoins: number;
        companies: { name: string }[];
      };
      expect(restoredWs.bizCoins).toBe(120);
      expect(restoredWs.companies[0].name).toBe('Pastelaria Maria');
    }

    // Wrong password rejected
    const wrongPass = service.login('maria.silva', 'errada');
    expect(wrongPass.ok).toBe(false);
  });

  it('rejects tampered tokens and revokes tokens on logout', async () => {
    const reg = await service.register('teste.user', 'pass1234');
    expect(reg.ok).toBe(true);
    if (!reg.ok) return;

    expect(service.verifyToken(reg.token)?.sub).toBe('teste.user');
    expect(service.verifyToken(`${reg.token}tamper`)).toBeNull();

    service.revokeToken(reg.token);
    expect(service.verifyToken(reg.token)).toBeNull();
  });

  it('persists auto-generated session secret across service restarts and recovers from corrupted accounts.json using .bak', async () => {
    const persistentSvc1 = new AccountAuthService(tmpDir);
    const ws = createFreshWorkspaceState();
    await persistentSvc1.register('pedro.persist', 'segredo1', {
      workspace: ws,
      lastView: 'home',
      isEditingCalendar: false,
    });
    ws.bizCoins = 50;
    const saved = await persistentSvc1.saveAccountState('pedro.persist', {
      workspace: ws,
      lastView: 'store',
      isEditingCalendar: false,
    });
    expect(saved.ok).toBe(true);

    // Simulate server restart in same directory (reuses .session-secret)
    const persistentSvc2 = new AccountAuthService(tmpDir);
    const loginAfterRestart = persistentSvc2.login('pedro.persist', 'segredo1');
    expect(loginAfterRestart.ok).toBe(true);
    if (loginAfterRestart.ok) {
      expect(persistentSvc2.verifyToken(loginAfterRestart.token)?.sub).toBe('pedro.persist');
    }

    // Corrupt primary accounts.json -> .bak must preserve account data instead of wiping it
    fs.writeFileSync(path.join(tmpDir, 'accounts.json'), '{broken_json!!', 'utf8');
    const recoveredLogin = persistentSvc2.login('pedro.persist', 'segredo1');
    expect(recoveredLogin.ok).toBe(true);
  });

  it('sanitizes snapshot payloads and throttles repeated failed logins per username', async () => {
    const ws = createFreshWorkspaceState();
    await service.register('ana.segura', 'passeForte', {
      workspace: ws,
      lastView: 'home',
      isEditingCalendar: false,
    });

    // Reject empty/invalid workspace state
    const badSave = await service.saveAccountState('ana.segura', {
      workspace: { companies: [] },
    });
    expect(badSave.ok).toBe(false);
    if (!badSave.ok) expect(badSave.status).toBe(400);

    // Sanitize negative coins and invalid settings cleanly
    const weirdSave = await service.saveAccountState('ana.segura', {
      workspace: { ...ws, bizCoins: -999 },
      settings: { language: 'zz', theme: 'neon', deviceMode: 'watch' },
      lastView: 'home',
      isEditingCalendar: false,
    });
    expect(weirdSave.ok).toBe(true);
    const account = service.getAccount('ana.segura');
    expect((account?.state?.workspace as { bizCoins: number }).bizCoins).toBe(0);
    expect((account?.state?.settings as { language: string }).language).toBe('pt');

    // Trigger per-user lockout after 8 failed logins
    for (let i = 0; i < 8; i++) {
      const attempt = service.login('ana.segura', `wrong-${i}`);
      expect(attempt.ok).toBe(false);
    }
    const locked = service.login('ana.segura', 'passeForte');
    expect(locked.ok).toBe(false);
    if (!locked.ok) expect(locked.status).toBe(429);
  });
});
