import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Lock, LogIn, User, UserPlus } from 'lucide-react';
import { StartBizLogo } from './StartBizLogo';
import { Button, Input, Modal, Tabs } from './ui';

export type AuthMode = 'login' | 'register';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: AuthMode;
  onClose: () => void;
  onSubmitLogin: (
    username: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  onSubmitRegister: (
    username: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  onContinueAsGuest?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode,
  onClose,
  onSubmitLogin,
  onSubmitRegister,
  onContinueAsGuest,
}) => {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setErrorMsg(null);
      setPassword('');
    }
  }, [isOpen, initialMode]);

  const isLogin = mode === 'login';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedUser = username.trim().replace(/\s+/g, ' ');
    if (trimmedUser.length < 3) {
      setErrorMsg('Indica pelo menos 3 caracteres no nome de utilizador ou e-mail.');
      return;
    }
    if (trimmedUser.length > 64) {
      setErrorMsg('O nome de utilizador ou e-mail não pode exceder 64 caracteres.');
      return;
    }
    if (!/^[\p{L}\p{N}._@+\- ]+$/u.test(trimmedUser)) {
      setErrorMsg(
        'Usa apenas letras, números, espaços ou os símbolos . _ - + @.'
      );
      return;
    }
    if (password.length < 4) {
      setErrorMsg('A palavra-passe deve ter pelo menos 4 caracteres.');
      return;
    }
    if (password.length > 128) {
      setErrorMsg('A palavra-passe não pode exceder 128 caracteres.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = isLogin
        ? await onSubmitLogin(trimmedUser, password)
        : await onSubmitRegister(trimmedUser, password);
      if (!res.ok) {
        setErrorMsg(
          res.error ||
            (isLogin
              ? 'Nome de utilizador ou palavra-passe incorretos.'
              : 'Não foi possível criar a conta.')
        );
      }
    } catch {
      setErrorMsg(
        isLogin
          ? 'Não foi possível iniciar sessão. Tenta novamente.'
          : 'Não foi possível criar a conta. Tenta novamente.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      preventClose={isSubmitting}
      testId="auth-modal"
      ariaLabel={isLogin ? 'Iniciar Sessão StartBiz' : 'Criar Conta StartBiz'}
      headerLeft={<StartBizLogo size="sm" theme="auto" showTagline={false} />}
    >
      <div className="space-y-5">
        <Tabs<AuthMode>
          value={mode}
          onChange={(nextMode) => {
            setMode(nextMode);
            setErrorMsg(null);
          }}
          fullWidth
          ariaLabel="Modo de acesso"
          items={[
            {
              id: 'login',
              label: 'Iniciar Sessão',
              icon: <LogIn className="w-3.5 h-3.5" />,
              testId: 'auth-tab-login',
            },
            {
              id: 'register',
              label: 'Criar Conta',
              icon: <UserPlus className="w-3.5 h-3.5" />,
              testId: 'auth-tab-register',
            },
          ]}
        />

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              {isLogin ? 'Bem-vindo de volta' : 'Cria a tua conta do zero'}
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {isLogin
                ? 'Entra com o teu nome de utilizador ou e-mail e palavra-passe para retomares exatamente onde ficaste.'
                : 'Usa um nome de utilizador, o teu nome ou e-mail e escolhe uma palavra-passe para guardar o teu negócio.'}
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              data-testid="auth-error-banner"
              className="px-3.5 py-2.5 rounded-lg bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-xs font-medium text-rose-700 dark:text-rose-200"
            >
              {errorMsg}
            </div>
          )}

          <div className="space-y-3.5">
            <Input
              id="auth-username-input"
              data-testid="auth-username-input"
              label="Nome de utilizador ou e-mail"
              type="text"
              autoComplete="username"
              maxLength={64}
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="ex: francisco.pires ou email@exemplo.com"
              hint={
                isLogin
                  ? undefined
                  : 'Aceita letras (com ou sem acento), números, espaços ou e-mail.'
              }
              leftIcon={<User className="w-4 h-4" />}
            />

            <Input
              id="auth-password-input"
              data-testid="auth-password-input"
              label="Palavra-passe"
              type={showPassword ? 'text' : 'password'}
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              maxLength={128}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="Mínimo 4 caracteres"
              leftIcon={<Lock className="w-4 h-4" />}
              rightAdornment={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'
                  }
                  className="p-1 rounded text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-100 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              }
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={isSubmitting}
            data-testid="auth-submit-button"
            leftIcon={
              isLogin ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />
            }
          >
            {isSubmitting
              ? isLogin
                ? 'A iniciar sessão...'
                : 'A criar conta...'
              : isLogin
              ? 'Iniciar Sessão e Retomar'
              : 'Criar Conta Nova (Começar no 0)'}
          </Button>

          {onContinueAsGuest && (
            <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 text-center">
              <button
                type="button"
                onClick={onContinueAsGuest}
                className="text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors cursor-pointer"
              >
                Continuar apenas neste navegador sem conta
              </button>
            </div>
          )}
        </form>
      </div>
    </Modal>
  );
};
