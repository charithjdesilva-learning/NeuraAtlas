import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-screen w-screen items-center justify-center bg-[#0B0E14] p-6 text-slate-100">
          <div className="max-w-md rounded-2xl border border-white/10 bg-[#141822] p-6 text-center shadow-2xl">
            <h2 className="font-serif text-xl font-bold text-white">NeuraAtlas recovered from an error</h2>
            <p className="mt-2 text-xs text-slate-400">{this.state.message}</p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="mt-4 rounded-lg bg-slate-100 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-white"
            >
              Restore Workspace
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
