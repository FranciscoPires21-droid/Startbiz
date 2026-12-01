import { useCallback, useEffect, useRef, useState } from 'react';
import { AccountSnapshot, AuthSession } from '../types';
import {
  loginAccount,
  logoutAccount,
  registerAccount,
  saveAccountSnapshot,
} from '../utils/authClient';

interface UseAuthSyncOptions {
  snapshot: AccountSnapshot;
  onSyncError: (message: string, unauthorized: boolean, retry: () => void) => void;
}

export function useAuthSync({ snapshot, onSyncError }: UseAuthSyncOptions) {
  const [authSession, setAuthSession] = useState<AuthSession | null>(null);
  const authSessionRef = useRef<AuthSession | null>(null);
  const latestSnapshotRef = useRef<AccountSnapshot>(snapshot);
  const lastSyncErrorAtRef = useRef<number>(0);

  authSessionRef.current = authSession;
  latestSnapshotRef.current = snapshot;

  const syncSnapshotNow = useCallback(
    async (token: string, targetSnapshot: AccountSnapshot, keepalive = false) => {
      const res = await saveAccountSnapshot(token, targetSnapshot, keepalive);
      if (!res.ok && !keepalive) {
        const now = Date.now();
        if (now - lastSyncErrorAtRef.current > 8000 || res.unauthorized) {
          lastSyncErrorAtRef.current = now;
          onSyncError(
            res.error || 'Não foi possível guardar os dados na conta.',
            Boolean(res.unauthorized),
            () => {
              const current = authSessionRef.current;
              if (current) {
                void syncSnapshotNow(current.token, latestSnapshotRef.current, false);
              }
            }
          );
        }
      }
      return res;
    },
    [onSyncError]
  );

  // Debounced auto-save when authenticated
  useEffect(() => {
    if (!authSession) return;
    const timer = window.setTimeout(() => {
      void syncSnapshotNow(authSession.token, snapshot, false);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [authSession, snapshot, syncSnapshotNow]);

  // Flush immediately on tab close or backgrounding
  useEffect(() => {
    const flushNow = () => {
      const session = authSessionRef.current;
      if (!session) return;
      void saveAccountSnapshot(session.token, latestSnapshotRef.current, true);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushNow();
      }
    };

    window.addEventListener('pagehide', flushNow);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.removeEventListener('pagehide', flushNow);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const register = useCallback(
    async (username: string, password: string, initialState: AccountSnapshot) => {
      const res = await registerAccount(username, password, initialState);
      if (!res.ok || !res.token || !res.user) {
        return { ok: false as const, error: res.error };
      }
      setAuthSession({ token: res.token, user: res.user });
      return { ok: true as const, user: res.user };
    },
    []
  );

  const login = useCallback(async (username: string, password: string) => {
    const res = await loginAccount(username, password);
    if (!res.ok || !res.token || !res.user) {
      return { ok: false as const, error: res.error };
    }
    setAuthSession({ token: res.token, user: res.user });
    return {
      ok: true as const,
      user: res.user,
      state: res.state ?? null,
    };
  }, []);

  const logout = useCallback(async () => {
    const current = authSessionRef.current;
    if (current) {
      await saveAccountSnapshot(current.token, latestSnapshotRef.current, true);
      await logoutAccount(current.token);
    }
    setAuthSession(null);
  }, []);

  return {
    authSession,
    register,
    login,
    logout,
  };
}
