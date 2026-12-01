import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export interface StoredAuthUser {
  username: string;
  usernameKey: string;
  passwordSalt: string;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
  state: Record<string, unknown> | null;
}

export interface PublicAuthUser {
  username: string;
  createdAt: string;
}

export interface AuthTokenPayload {
  sub: string;
  username: string;
  jti: string;
  exp: number;
}

interface AccountsDatabaseFile {
  version: number;
  users: Record<string, StoredAuthUser>;
}

const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_COMPANIES_PER_ACCOUNT = 50;
const MAX_LOGIN_FAILURES_PER_USER = 8;
const USER_LOCKOUT_MS = 5 * 60 * 1000;
const DUMMY_SALT = '0123456789abcdef0123456789abcdef';
const DUMMY_HASH =
  '00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000';

const ALLOWED_LANGUAGES = new Set(['pt', 'en', 'es', 'fr', 'de']);

function isPlainRecord(val: unknown): val is Record<string, unknown> {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

export function normalizeUsernameKey(username: string): string {
  return username.trim().replace(/\s+/g, ' ').toLowerCase();
}

export function validateUsername(username: unknown): {
  ok: boolean;
  clean?: string;
  error?: string;
} {
  if (typeof username !== 'string') {
    return { ok: false, error: 'Indica um nome de utilizador ou e-mail válido.' };
  }
  const clean = username.trim().replace(/\s+/g, ' ');
  if (clean.length < 3 || clean.length > 64) {
    return {
      ok: false,
      error: 'O nome de utilizador ou e-mail deve ter entre 3 e 64 caracteres.',
    };
  }
  if (!/^[\p{L}\p{N}._@+\- ]+$/u.test(clean)) {
    return {
      ok: false,
      error:
        'Usa apenas letras, números, espaços ou os símbolos . _ - + @.',
    };
  }
  return { ok: true, clean };
}

export function validatePassword(password: unknown): {
  ok: boolean;
  error?: string;
} {
  if (typeof password !== 'string' || password.length < 4) {
    return {
      ok: false,
      error: 'A palavra-passe deve ter pelo menos 4 caracteres.',
    };
  }
  if (password.length > 128) {
    return {
      ok: false,
      error: 'A palavra-passe não pode exceder 128 caracteres.',
    };
  }
  return { ok: true };
}

export function sanitizeAccountSnapshot(
  raw: unknown
): { ok: true; snapshot: Record<string, unknown> } | { ok: false; error: string } {
  if (!isPlainRecord(raw)) {
    return { ok: false, error: 'Formato de estado inválido.' };
  }

  const rawWorkspace = raw.workspace;
  if (!isPlainRecord(rawWorkspace) || !Array.isArray(rawWorkspace.companies)) {
    return { ok: false, error: 'Estado do workspace inválido.' };
  }

  const validCompanies = rawWorkspace.companies
    .filter((c) => isPlainRecord(c))
    .slice(0, MAX_COMPANIES_PER_ACCOUNT);

  if (validCompanies.length === 0) {
    return { ok: false, error: 'O workspace precisa de pelo menos uma empresa válida.' };
  }

  const rawCoins = rawWorkspace.bizCoins;
  const bizCoins =
    typeof rawCoins === 'number' && Number.isFinite(rawCoins)
      ? Math.max(0, Math.floor(rawCoins))
      : 0;

  const purchasedStoreItemIds = Array.isArray(rawWorkspace.purchasedStoreItemIds)
    ? Array.from(
        new Set(
          rawWorkspace.purchasedStoreItemIds.filter(
            (id): id is string => typeof id === 'string' && id.length <= 80
          )
        )
      )
    : [];

  const activeCompanyId =
    typeof rawWorkspace.activeCompanyId === 'string' &&
    rawWorkspace.activeCompanyId.trim()
      ? rawWorkspace.activeCompanyId.trim().slice(0, 80)
      : typeof validCompanies[0].id === 'string'
      ? validCompanies[0].id
      : 'empresa-1';

  const sanitizedWorkspace: Record<string, unknown> = {
    version: 3,
    activeCompanyId,
    companies: validCompanies,
    bizCoins,
    purchasedStoreItemIds,
    ...(typeof rawWorkspace.lastBackupAt === 'string'
      ? { lastBackupAt: rawWorkspace.lastBackupAt }
      : {}),
  };

  const rawSettings = isPlainRecord(raw.settings) ? raw.settings : {};
  const sanitizedSettings = {
    language:
      typeof rawSettings.language === 'string' && ALLOWED_LANGUAGES.has(rawSettings.language)
        ? rawSettings.language
        : 'pt',
    theme: rawSettings.theme === 'dark' ? 'dark' : 'light',
    deviceMode: rawSettings.deviceMode === 'mobile' ? 'mobile' : 'desktop',
    experienceMode: rawSettings.experienceMode === 'kids' ? 'kids' : 'standard',
  };

  const lastView =
    typeof raw.lastView === 'string' && /^[a-z0-9_]{1,40}$/i.test(raw.lastView.trim())
      ? raw.lastView.trim()
      : 'home';

  return {
    ok: true,
    snapshot: {
      workspace: sanitizedWorkspace,
      settings: sanitizedSettings,
      lastView,
      isEditingCalendar: Boolean(raw.isEditingCalendar),
    },
  };
}

function hashPasswordWithSalt(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function verifyPasswordHash(
  password: string,
  salt: string,
  expectedHashHex: string
): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHashHex, 'hex');
  if (derived.length !== expected.length) {
    return false;
  }
  return crypto.timingSafeEqual(derived, expected);
}

function base64UrlEncode(input: string): string {
  return Buffer.from(input, 'utf8').toString('base64url');
}

function base64UrlDecode(input: string): string {
  return Buffer.from(input, 'base64url').toString('utf8');
}

export class AccountAuthService {
  private readonly storageDir: string;
  private readonly accountsFile: string;
  private readonly backupFile: string;
  private readonly secretFile: string;
  private readonly sessionSecret: string;
  private readonly revokedTokens: Map<string, number>;
  private readonly failedLogins: Map<string, { count: number; lockUntil: number }>;
  private writeQueue: Promise<void>;

  constructor(storageDir?: string, sessionSecret?: string) {
    const resolveWritableStorageDir = (): string => {
      if (storageDir) {
        return path.resolve(storageDir);
      }
      const primaryDir = path.resolve(path.join(process.cwd(), '.startbiz-data'));
      try {
        if (!fs.existsSync(primaryDir)) {
          fs.mkdirSync(primaryDir, { recursive: true, mode: 0o700 });
        }
        fs.accessSync(primaryDir, fs.constants.W_OK);
        return primaryDir;
      } catch {
        return path.resolve(path.join(os.tmpdir(), 'startbiz-data'));
      }
    };

    const resolvedDir = resolveWritableStorageDir();
    const resolvedFile = path.resolve(resolvedDir, 'accounts.json');
    const resolvedBackup = path.resolve(resolvedDir, 'accounts.json.bak');
    const resolvedSecret = path.resolve(resolvedDir, '.session-secret');
    if (
      !resolvedFile.startsWith(resolvedDir + path.sep) ||
      !resolvedBackup.startsWith(resolvedDir + path.sep) ||
      !resolvedSecret.startsWith(resolvedDir + path.sep)
    ) {
      throw new Error('Caminho de armazenamento inválido.');
    }

    this.storageDir = resolvedDir;
    this.accountsFile = resolvedFile;
    this.backupFile = resolvedBackup;
    this.secretFile = resolvedSecret;
    this.sessionSecret = this.resolveSessionSecret(sessionSecret);
    this.revokedTokens = new Map<string, number>();
    this.failedLogins = new Map<string, { count: number; lockUntil: number }>();
    this.writeQueue = Promise.resolve();
  }

  private resolveSessionSecret(explicit?: string): string {
    const provided = (explicit || process.env.SESSION_SECRET || '').trim();
    if (provided) return provided;

    try {
      this.ensureDir();
      if (fs.existsSync(this.secretFile)) {
        const stored = fs.readFileSync(this.secretFile, 'utf8').trim();
        if (stored.length >= 32) {
          return stored;
        }
      }
      const generated = crypto.randomBytes(32).toString('hex');
      fs.writeFileSync(this.secretFile, generated, {
        encoding: 'utf8',
        mode: 0o600,
      });
      return generated;
    } catch {
      return crypto.randomBytes(32).toString('hex');
    }
  }

  private ensureDir(): void {
    if (!fs.existsSync(this.storageDir)) {
      fs.mkdirSync(this.storageDir, { recursive: true, mode: 0o700 });
    }
  }

  private parseDatabaseFile(filePath: string): AccountsDatabaseFile | null {
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, 'utf8');
    if (!raw.trim()) return { version: 1, users: {} };
    const parsed = JSON.parse(raw) as Partial<AccountsDatabaseFile>;
    if (parsed && isPlainRecord(parsed.users)) {
      return {
        version: 1,
        users: parsed.users as Record<string, StoredAuthUser>,
      };
    }
    return null;
  }

  private readDatabase(): AccountsDatabaseFile {
    this.ensureDir();
    if (!fs.existsSync(this.accountsFile)) {
      return { version: 1, users: {} };
    }

    try {
      const primary = this.parseDatabaseFile(this.accountsFile);
      if (primary) return primary;
    } catch {
      // Fall through to backup recovery
    }

    try {
      const backup = this.parseDatabaseFile(this.backupFile);
      if (backup) {
        return backup;
      }
    } catch {
      // Handled below
    }

    throw new Error('Base de dados de contas corrompida ou ilegível.');
  }

  private enqueueWrite(task: () => void): Promise<void> {
    const run = this.writeQueue.then(() => {
      task();
    });
    this.writeQueue = run.catch(() => undefined);
    return run;
  }

  private writeDatabaseSync(db: AccountsDatabaseFile): void {
    this.ensureDir();
    const tmpFile = path.resolve(
      this.storageDir,
      `accounts.${process.pid}.${Date.now()}.tmp`
    );
    if (!tmpFile.startsWith(this.storageDir + path.sep)) {
      throw new Error('Caminho temporário inválido.');
    }

    if (fs.existsSync(this.accountsFile)) {
      try {
        const existingValid = this.parseDatabaseFile(this.accountsFile);
        if (existingValid) {
          fs.copyFileSync(this.accountsFile, this.backupFile);
          fs.chmodSync(this.backupFile, 0o600);
        }
      } catch {
        // Keep existing backup untouched if primary is corrupt
      }
    }

    fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), {
      encoding: 'utf8',
      mode: 0o600,
    });
    fs.renameSync(tmpFile, this.accountsFile);
  }

  private signToken(user: StoredAuthUser): string {
    const payload: AuthTokenPayload = {
      sub: user.usernameKey,
      username: user.username,
      jti: crypto.randomUUID(),
      exp: Date.now() + TOKEN_TTL_MS,
    };
    const encodedPayload = base64UrlEncode(JSON.stringify(payload));
    const sig = crypto
      .createHmac('sha256', this.sessionSecret)
      .update(encodedPayload)
      .digest('base64url');
    return `${encodedPayload}.${sig}`;
  }

  verifyToken(token: string): AuthTokenPayload | null {
    if (!token || typeof token !== 'string') return null;
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [encodedPayload, providedSig] = parts;
    if (!encodedPayload || !providedSig) return null;

    const expectedSig = crypto
      .createHmac('sha256', this.sessionSecret)
      .update(encodedPayload)
      .digest('base64url');

    const providedBuf = Buffer.from(providedSig, 'utf8');
    const expectedBuf = Buffer.from(expectedSig, 'utf8');
    if (providedBuf.length !== expectedBuf.length) {
      return null;
    }
    if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) {
      return null;
    }

    try {
      const payload = JSON.parse(
        base64UrlDecode(encodedPayload)
      ) as AuthTokenPayload;
      if (
        !payload ||
        typeof payload.sub !== 'string' ||
        typeof payload.jti !== 'string' ||
        typeof payload.exp !== 'number'
      ) {
        return null;
      }
      if (Date.now() > payload.exp) {
        return null;
      }
      if (this.revokedTokens.has(payload.jti)) {
        return null;
      }
      return payload;
    } catch {
      return null;
    }
  }

  revokeToken(token: string): void {
    const payload = this.verifyToken(token);
    if (!payload) return;
    this.revokedTokens.set(payload.jti, payload.exp);
    const now = Date.now();
    for (const [jti, exp] of this.revokedTokens.entries()) {
      if (exp < now) {
        this.revokedTokens.delete(jti);
      }
    }
  }

  private recordFailedAttempt(usernameKey: string): void {
    const now = Date.now();
    for (const [key, info] of this.failedLogins.entries()) {
      if (info.lockUntil > 0 && info.lockUntil < now - USER_LOCKOUT_MS) {
        this.failedLogins.delete(key);
      }
    }
    const existing = this.failedLogins.get(usernameKey);
    const nextCount = (existing?.count || 0) + 1;
    const lockUntil =
      nextCount >= MAX_LOGIN_FAILURES_PER_USER ? now + USER_LOCKOUT_MS : 0;
    this.failedLogins.set(usernameKey, { count: nextCount, lockUntil });
  }

  async register(
    rawUsername: unknown,
    rawPassword: unknown,
    initialState?: Record<string, unknown> | null
  ): Promise<
    | {
        ok: true;
        token: string;
        user: PublicAuthUser;
        state: Record<string, unknown> | null;
      }
    | { ok: false; status: number; error: string }
  > {
    const userCheck = validateUsername(rawUsername);
    if (!userCheck.ok || !userCheck.clean) {
      return {
        ok: false,
        status: 400,
        error: userCheck.error || 'Nome de utilizador inválido.',
      };
    }

    const passCheck = validatePassword(rawPassword);
    if (!passCheck.ok) {
      return {
        ok: false,
        status: 400,
        error: passCheck.error || 'Palavra-passe inválida.',
      };
    }

    let safeState: Record<string, unknown> | null = null;
    if (initialState !== undefined && initialState !== null) {
      const sanitized = sanitizeAccountSnapshot(initialState);
      if (!sanitized.ok) {
        return { ok: false, status: 400, error: sanitized.error };
      }
      safeState = sanitized.snapshot;
    }

    const username = userCheck.clean;
    const usernameKey = normalizeUsernameKey(username);
    const password = rawPassword as string;

    let result:
      | {
          ok: true;
          token: string;
          user: PublicAuthUser;
          state: Record<string, unknown> | null;
        }
      | { ok: false; status: number; error: string } = {
      ok: false,
      status: 500,
      error: 'Erro interno ao criar conta.',
    };

    try {
      await this.enqueueWrite(() => {
        const db = this.readDatabase();
        if (db.users[usernameKey]) {
          result = {
            ok: false,
            status: 409,
            error:
              'Esse nome de utilizador já existe. Escolhe outro ou inicia sessão.',
          };
          return;
        }

        const now = new Date().toISOString();
        const salt = crypto.randomBytes(16).toString('hex');
        const passwordHash = hashPasswordWithSalt(password, salt);

        const record: StoredAuthUser = {
          username,
          usernameKey,
          passwordSalt: salt,
          passwordHash,
          createdAt: now,
          updatedAt: now,
          state: safeState ? { ...safeState, savedAt: now } : null,
        };

        db.users[usernameKey] = record;
        this.writeDatabaseSync(db);

        result = {
          ok: true,
          token: this.signToken(record),
          user: { username: record.username, createdAt: record.createdAt },
          state: record.state,
        };
      });
    } catch {
      return {
        ok: false,
        status: 500,
        error: 'Não foi possível aceder ao armazenamento de contas.',
      };
    }

    return result;
  }

  login(
    rawUsername: unknown,
    rawPassword: unknown
  ):
    | {
        ok: true;
        token: string;
        user: PublicAuthUser;
        state: Record<string, unknown> | null;
      }
    | { ok: false; status: number; error: string } {
    if (
      typeof rawUsername !== 'string' ||
      typeof rawPassword !== 'string' ||
      !rawUsername.trim() ||
      !rawPassword
    ) {
      return {
        ok: false,
        status: 400,
        error: 'Preenche o nome de utilizador e a palavra-passe.',
      };
    }

    const usernameKey = normalizeUsernameKey(rawUsername);
    const lockInfo = this.failedLogins.get(usernameKey);
    if (lockInfo && lockInfo.lockUntil > Date.now()) {
      return {
        ok: false,
        status: 429,
        error:
          'Demasiadas tentativas falhadas para esta conta. Aguarda alguns minutos.',
      };
    }

    let db: AccountsDatabaseFile;
    try {
      db = this.readDatabase();
    } catch {
      return {
        ok: false,
        status: 500,
        error: 'Erro interno ao ler os dados da conta.',
      };
    }

    const record = db.users[usernameKey];

    if (!record) {
      verifyPasswordHash(rawPassword, DUMMY_SALT, DUMMY_HASH);
      this.recordFailedAttempt(usernameKey);
      return {
        ok: false,
        status: 401,
        error: 'Nome de utilizador ou palavra-passe incorretos.',
      };
    }

    const valid = verifyPasswordHash(
      rawPassword,
      record.passwordSalt,
      record.passwordHash
    );
    if (!valid) {
      this.recordFailedAttempt(usernameKey);
      return {
        ok: false,
        status: 401,
        error: 'Nome de utilizador ou palavra-passe incorretos.',
      };
    }

    this.failedLogins.delete(usernameKey);

    return {
      ok: true,
      token: this.signToken(record),
      user: { username: record.username, createdAt: record.createdAt },
      state: record.state,
    };
  }

  getAccount(
    usernameKey: string
  ): { user: PublicAuthUser; state: Record<string, unknown> | null } | null {
    try {
      const db = this.readDatabase();
      const record = db.users[usernameKey];
      if (!record) return null;
      return {
        user: { username: record.username, createdAt: record.createdAt },
        state: record.state,
      };
    } catch {
      return null;
    }
  }

  async saveAccountState(
    usernameKey: string,
    rawSnapshot: unknown
  ): Promise<{ ok: true; savedAt: string } | { ok: false; status: number; error: string }> {
    const validated = sanitizeAccountSnapshot(rawSnapshot);
    if (!validated.ok) {
      return { ok: false, status: 400, error: validated.error };
    }

    let outcome:
      | { ok: true; savedAt: string }
      | { ok: false; status: number; error: string } = {
      ok: false,
      status: 404,
      error: 'Conta não encontrada.',
    };

    try {
      await this.enqueueWrite(() => {
        const db = this.readDatabase();
        const existing = db.users[usernameKey];
        if (!existing) {
          outcome = { ok: false, status: 404, error: 'Conta não encontrada.' };
          return;
        }

        const now = new Date().toISOString();
        db.users[usernameKey] = {
          ...existing,
          updatedAt: now,
          state: {
            ...validated.snapshot,
            savedAt: now,
          },
        };
        this.writeDatabaseSync(db);
        outcome = { ok: true, savedAt: now };
      });
    } catch {
      return {
        ok: false,
        status: 500,
        error: 'Não foi possível gravar o estado da conta no servidor.',
      };
    }

    return outcome;
  }
}
