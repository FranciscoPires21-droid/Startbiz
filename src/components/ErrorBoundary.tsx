import React from 'react';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';
import { Button, Card } from './ui';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Erro inesperado ao renderizar a interface.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('StartBiz ErrorBoundary caught an error:', error, info);
  }

  private handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-950 dark:text-zinc-50 flex items-center justify-center p-6">
          <Card padding="lg" className="max-w-md w-full space-y-4">
            <div className="w-10 h-10 rounded-lg bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-400 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                Ocorreu um erro inesperado
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Os teus dados guardados permanecem seguros. Podes tentar continuar ou recarregar a aplicação.
              </p>
              {this.state.errorMessage && (
                <p className="text-[11px] font-mono text-rose-600 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/20 rounded-lg px-2.5 py-1.5 mt-2 break-words">
                  {this.state.errorMessage}
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <Button
                variant="secondary"
                size="md"
                onClick={this.handleReset}
                leftIcon={<Home className="w-3.5 h-3.5" />}
              >
                Tentar Continuar
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={this.handleReload}
                leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
              >
                Recarregar Aplicação
              </Button>
            </div>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}
