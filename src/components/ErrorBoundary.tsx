import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  resetKey?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Ako jedna sekcija pukne, prikazuje poruku umjesto da cijeli sajt postane bijel.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[SPARTA] Greška u prikazu:', error, info.componentStack);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-24 text-center">
          <h2 className="font-display text-2xl uppercase text-[#0B0B0C]">
            Ovaj dio stranice se nije učitao
          </h2>
          <p className="mt-3 text-sm text-zinc-600">
            Osvježite stranicu ili se vratite na početnu.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-full bg-[#0B0B0C] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer"
            >
              Osvježi
            </button>
            <a
              href="#/"
              className="px-6 py-3 rounded-full border border-zinc-300 text-[#0B0B0C] text-xs font-semibold uppercase tracking-wider"
            >
              Početna
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
