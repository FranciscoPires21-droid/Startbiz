import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import { AccountAuthService } from './server/authService.ts';
import type { AuthTokenPayload } from './server/authService.ts';

interface AuthenticatedRequest extends Request {
  auth?: AuthTokenPayload;
}

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const authService = new AccountAuthService();

// Sliding-window IP rate limiter with periodic cleanup
const authAttempts = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 120;

function checkAuthRateLimit(req: Request, res: Response, next: NextFunction): void {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();

  if (authAttempts.size > 500) {
    for (const [key, item] of authAttempts.entries()) {
      if (item.resetAt <= now) {
        authAttempts.delete(key);
      }
    }
  }

  const entry = authAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    authAttempts.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    next();
    return;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    res.status(429).json({
      error: 'Demasiadas tentativas seguidas. Aguarda alguns minutos e tenta novamente.',
    });
    return;
  }

  entry.count += 1;
  next();
}

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || typeof header !== 'string') return null;
  if (!header.startsWith('Bearer ')) return null;
  const token = header.slice(7).trim();
  return token || null;
}

function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const token = extractBearerToken(req);
  if (!token) {
    res.status(401).json({ error: 'Sessão não iniciada.' });
    return;
  }
  const payload = authService.verifyToken(token);
  if (!payload) {
    res.status(401).json({ error: 'Sessão expirada ou inválida. Inicia sessão novamente.' });
    return;
  }
  req.auth = payload;
  next();
}

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);

  app.use('/api', express.json({ limit: '5mb' }));

  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err && typeof err === 'object' && 'type' in err && err.type === 'entity.too.large') {
      res.status(413).json({ error: 'Os dados da conta excedem o limite de 5 MB.' });
      return;
    }
    if (err instanceof SyntaxError) {
      res.status(400).json({ error: 'Pedido JSON inválido.' });
      return;
    }
    next(err);
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/auth/register', checkAuthRateLimit, async (req: Request, res: Response) => {
    if (!isPlainObject(req.body)) {
      res.status(400).json({ error: 'Pedido inválido.' });
      return;
    }

    const { username, password, initialState } = req.body;
    const safeInitialState = isPlainObject(initialState) ? initialState : null;

    const result = await authService.register(username, password, safeInitialState);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }

    res.status(201).json({
      token: result.token,
      user: result.user,
      state: result.state,
    });
  });

  app.post('/api/auth/login', checkAuthRateLimit, (req: Request, res: Response) => {
    if (!isPlainObject(req.body)) {
      res.status(400).json({ error: 'Pedido inválido.' });
      return;
    }

    const { username, password } = req.body;
    const result = authService.login(username, password);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }

    res.json({
      token: result.token,
      user: result.user,
      state: result.state,
    });
  });

  app.post('/api/auth/logout', (req: Request, res: Response) => {
    const token = extractBearerToken(req);
    if (token) {
      authService.revokeToken(token);
    }
    res.json({ ok: true });
  });

  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const account = authService.getAccount(req.auth!.sub);
    if (!account) {
      res.status(404).json({ error: 'Conta não encontrada.' });
      return;
    }
    res.json(account);
  });

  app.put('/api/auth/state', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
    if (!isPlainObject(req.body)) {
      res.status(400).json({ error: 'Dados da conta inválidos.' });
      return;
    }

    const outcome = await authService.saveAccountState(req.auth!.sub, req.body);
    if (!outcome.ok) {
      res.status(outcome.status).json({ error: outcome.error });
      return;
    }

    res.json({ ok: true, savedAt: outcome.savedAt });
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Endpoint não encontrado.' });
  });

  if (!IS_PRODUCTION) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const indexPath = path.resolve(distDir, 'index.html');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`StartBiz server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start StartBiz server:', err);
  process.exit(1);
});
