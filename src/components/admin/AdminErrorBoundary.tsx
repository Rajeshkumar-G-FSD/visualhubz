import { Component, type ReactNode } from 'react';
import { AlertCircle, RotateCcw, X } from 'lucide-react';

/**
 * Keeps the public site alive if the admin portal fails to load (e.g. a
 * flaky connection, or an old tab after a new build was uploaded).
 */
export class AdminErrorBoundary extends Component<
  { onClose: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="fixed inset-0 z-[200] grid place-items-center bg-surface/95 px-gutter-lg" role="alertdialog" aria-modal="true">
        <div className="max-w-sm w-full rounded-2xl border border-outline bg-surface-container p-gutter-xl flex flex-col items-center gap-gutter-md text-center">
          <AlertCircle className="w-8 h-8 text-luxury-gold" aria-hidden="true" />
          <p className="font-body text-body-md text-on-surface">
            The admin portal couldn’t load. Check your connection and try again.
          </p>
          <div className="flex gap-gutter-sm">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-1.5 rounded-full bg-luxury-gold px-4 py-2 font-body text-label-lg text-on-accent"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" /> Retry
            </button>
            <button
              type="button"
              onClick={this.props.onClose}
              className="inline-flex items-center gap-1.5 rounded-full border border-outline px-4 py-2 font-body text-label-lg text-on-surface"
            >
              <X className="w-4 h-4" aria-hidden="true" /> Close
            </button>
          </div>
        </div>
      </div>
    );
  }
}
