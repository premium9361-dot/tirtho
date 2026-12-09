import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center px-6">
          <div className="max-w-lg w-full rounded-2xl border border-white/10 bg-[#101014] p-8 text-center">
            <h1 className="text-2xl font-bold tracking-tight mb-3">
              Something Interrupted This View
            </h1>
            <p className="text-sm text-[#A5A5A5] mb-6 leading-relaxed">
              We encountered an unexpected error while loading this section. Please reload the page
              or return to the homepage.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.assign('/')}
                className="px-5 py-2.5 rounded-full bg-[#145BFF] text-white text-sm font-semibold hover:bg-[#287BFF] transition-colors cursor-pointer"
              >
                Return Home
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 rounded-full border border-white/15 text-white text-sm font-medium hover:border-white/35 transition-colors cursor-pointer"
              >
                Reload Page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
