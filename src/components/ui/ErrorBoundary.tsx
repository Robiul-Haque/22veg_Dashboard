import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error("ErrorBoundary caught an unhandled error:", error, errorInfo);
    }
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleGoHome = () => {
    const isSupplier = typeof window !== 'undefined' && window.location.pathname.includes('/supplier');
    window.location.href = isSupplier ? "/dashboard/supplier" : "/dashboard/venue";
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-[400px] w-full flex items-center justify-center p-6 font-cormorant text-left">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-neutral-200 shadow-sm text-center">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 mb-4">
              <AlertTriangle className="w-7 h-7 stroke-[2]" />
            </div>

            <h2 className="text-2xl font-bold text-neutral-900 mb-2 font-cormorant">
              Something went wrong
            </h2>

            <p className="text-neutral-600 text-sm mb-6 leading-relaxed font-cormorant">
              An unexpected issue occurred while rendering this section. You can try refreshing the page or returning to the dashboard.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center font-cormorant">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-forest-green text-white font-semibold text-sm hover:bg-[#1a3d10] transition-colors cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                Reload Page
              </button>

              <button
                type="button"
                onClick={this.handleGoHome}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-200 text-neutral-700 font-semibold text-sm hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                <Home className="w-4 h-4" />
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
