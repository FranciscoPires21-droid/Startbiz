import { AccountSnapshot, AuthUser } from '../types';

export interface AuthResponse {
  ok: boolean;
  status?: number;
  token?: string;
  user?: AuthUser;
  state?: AccountSnapshot | null;
  error?: string;
}

export interface SaveSnapshotResponse {
  ok: boolean;
  status?: number;
  unauthorized?: boolean;
  savedAt?: string;
  error?: string;
}

const DEFAULT_TIMEOUT_MS = 20000;

export function formatAccountHandle(username: string): string {
  const clean = username.trim();
  if (!clean) return '';
  if (clean.includes('@') || clean.includes(' ')) {
    return clean;
  }
  return `@${clean}`;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = DEFAULT_TIMEOUT_MS
): Promise<Response> {
  if (init.keepalive || typeof AbortController === 'undefined') {
    return fetch(url, init);
  }
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    globalThis.clearTimeout(timer);
  }
}

export async function registerAccount(
  username: string,
  password: string,
  initialState: AccountSnapshot
): Promise<AuthResponse> {
  try {
    const res = await fetchWithTimeout('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, initialState }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      token?: string;
      user?: AuthUser;
      state?: AccountSnapshot | null;
      error?: string;
    };
    if (!res.ok || !data.token || !data.user) {
      const fallbackError =
        res.status >= 500 || res.status === 404
          ? 'O servidor de contas não respondeu corretamente. Tenta novamente dentro de instantes.'
          : 'Não foi possível criar a conta. Verifica os dados e tenta novamente.';
      return {
        ok: false,
        status: res.status,
        error: data.error || fallbackError,
      };
    }
    return {
      ok: true,
      status: res.status,
      token: data.token,
      user: data.user,
      state: data.state || initialState,
    };
  } catch (err) {
    const isTimeout = err instanceof DOMException && err.name === 'AbortError';
    return {
      ok: false,
      error: isTimeout
        ? 'O pedido demorou demasiado tempo. Tenta novamente.'
        : 'Erro de ligação ao servidor. Tenta novamente.',
    };
  }
}

export async function loginAccount(
  username: string,
  password: string
): Promise<AuthResponse> {
  try {
    const res = await fetchWithTimeout('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      token?: string;
      user?: AuthUser;
      state?: AccountSnapshot | null;
      error?: string;
    };
    if (!res.ok || !data.token || !data.user) {
      const fallbackError =
        res.status >= 500 || res.status === 404
          ? 'O servidor de contas não respondeu corretamente. Tenta novamente dentro de instantes.'
          : 'Nome de utilizador ou palavra-passe incorretos.';
      return {
        ok: false,
        status: res.status,
        error: data.error || fallbackError,
      };
    }
    return {
      ok: true,
      status: res.status,
      token: data.token,
      user: data.user,
      state: data.state ?? null,
    };
  } catch (err) {
    const isTimeout = err instanceof DOMException && err.name === 'AbortError';
    return {
      ok: false,
      error: isTimeout
        ? 'O pedido demorou demasiado tempo. Tenta novamente.'
        : 'Erro de ligação ao servidor. Tenta novamente.',
    };
  }
}

export async function logoutAccount(token: string): Promise<void> {
  try {
    await fetchWithTimeout('/api/auth/logout', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch {
    // Ignore network failures during logout
  }
}

export async function saveAccountSnapshot(
  token: string,
  snapshot: AccountSnapshot,
  keepalive = false
): Promise<SaveSnapshotResponse> {
  try {
    const res = await fetchWithTimeout('/api/auth/state', {
      method: 'PUT',
      keepalive,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(snapshot),
    });
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      return {
        ok: false,
        status: res.status,
        unauthorized: res.status === 401,
        error: data.error || 'Não foi possível guardar os dados na conta.',
      };
    }
    const data = (await res.json().catch(() => ({ ok: true }))) as {
      ok?: boolean;
      savedAt?: string;
    };
    return { ok: true, status: res.status, savedAt: data.savedAt };
  } catch {
    return {
      ok: false,
      error: 'Erro de ligação ao guardar a sessão.',
    };
  }
}
