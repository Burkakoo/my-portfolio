import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('Section failed to render:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section
          className="border-y border-slate-200 bg-slate-100/80 px-6 py-24 dark:border-white/10 dark:bg-slate-900/50"
          role="alert"
        >
          <div className="mx-auto max-w-6xl text-slate-600 dark:text-slate-400">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
              Something went wrong.
            </h2>
            <p className="mt-3 text-sm leading-6">
              This section couldn&apos;t be loaded. Please refresh the page — the rest of the
              portfolio still works.
            </p>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}
