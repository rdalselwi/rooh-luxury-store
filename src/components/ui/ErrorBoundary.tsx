import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ROOH Dashboard ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[100dvh] bg-[#090909] text-[#F5F5F0] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-[#141414] border border-[#D4AF37]/30 p-8 text-center">
            <div className="w-14 h-14 rounded-2xl bg-red-500/15 border border-red-500/35 text-red-400 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-7 h-7" strokeWidth={1.4} />
            </div>
            <h2 className="mt-4 text-xl font-bold text-gold-gradient">
              حدث خطأ غير متوقع
            </h2>
            <p className="mt-2 text-xs text-[#A3A3A3] leading-relaxed">
              {this.state.message || 'تعذر تحميل واجهة لوحة التحكم مؤقتاً.'}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.reload();
              }}
              className="mt-6 min-h-[44px] px-6 rounded-xl bg-gold-gradient text-[#090909] text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>إعادة التحميل</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
