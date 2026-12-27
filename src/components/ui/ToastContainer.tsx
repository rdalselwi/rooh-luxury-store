import { AnimatePresence, motion } from 'framer-motion';
import { Check, RotateCcw, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function ToastContainer() {
  const { isRtl, toasts, dismissToast } = useStore();

  return (
    <div
      aria-live="polite"
      className={`no-print fixed bottom-20 lg:bottom-5 ${
        isRtl ? 'left-4 sm:left-5' : 'right-4 sm:right-5'
      } z-[80] flex flex-col gap-2.5 max-w-[360px] w-[calc(100vw-2rem)] pointer-events-none pb-[env(safe-area-inset-bottom)]`}
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const isRose = toast.variant === 'rose';
          const isEmerald = toast.variant === 'emerald';
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.94 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl glass-panel border shadow-[0_14px_38px_rgba(0,0,0,0.78)] ${
                isRose
                  ? 'border-red-500/40'
                  : isEmerald
                    ? 'border-emerald-500/40'
                    : 'border-[#D4AF37]/45'
              }`}
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                  isRose
                    ? 'bg-red-500/20 text-red-400 border border-red-500/35'
                    : isEmerald
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/35'
                      : 'bg-gold-gradient text-[#090909]'
                }`}
              >
                {isRose ? (
                  <Trash2 className="w-3.5 h-3.5" strokeWidth={2} />
                ) : (
                  <Check className="w-4 h-4" strokeWidth={2.5} />
                )}
              </span>

              <div className="min-w-0 flex-1">
                <p
                  className={`text-xs font-bold ${
                    isRose
                      ? 'text-red-300'
                      : isEmerald
                        ? 'text-emerald-300'
                        : 'text-[#F3D578]'
                  }`}
                >
                  {toast.title}
                </p>
                {toast.subtitle && (
                  <p className="text-[11px] text-[#D4D4CE] truncate mt-0.5">
                    {toast.subtitle}
                  </p>
                )}
              </div>

              {toast.actionLabel && toast.onAction && (
                <button
                  type="button"
                  onClick={() => {
                    toast.onAction?.();
                    dismissToast(toast.id);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F3D578] hover:bg-[#D4AF37]/30 text-[11px] font-bold transition cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{toast.actionLabel}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="p-1.5 text-[#737373] hover:text-[#F5F5F0] transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
