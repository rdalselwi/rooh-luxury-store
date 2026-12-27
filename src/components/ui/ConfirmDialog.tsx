import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel: string;
  variant?: 'danger' | 'gold';
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel,
  variant = 'danger',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md rounded-2xl bg-[#141414] border border-[#D4AF37]/30 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.9)]"
          >
            <button
              type="button"
              onClick={onCancel}
              aria-label={cancelLabel}
              className="absolute top-3.5 end-3.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#A3A3A3] hover:text-[#F5F5F0] transition cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                variant === 'danger'
                  ? 'bg-red-500/12 border-red-500/35 text-red-400'
                  : 'bg-[#D4AF37]/15 border-[#D4AF37]/40 text-[#F3D578]'
              }`}
            >
              <AlertTriangle className="w-6 h-6" strokeWidth={1.4} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-[#F5F5F0]">{title}</h3>
            <p className="mt-2 text-sm text-[#A3A3A3] leading-relaxed">
              {description}
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="min-h-[44px] px-5 rounded-xl border border-[#D4AF37]/25 text-sm font-medium text-[#D4D4CE] hover:bg-white/5 transition cursor-pointer"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className={`min-h-[44px] px-5 rounded-xl text-sm font-bold transition cursor-pointer ${
                  variant === 'danger'
                    ? 'bg-red-500/90 hover:bg-red-500 text-white shadow-[0_6px_20px_rgba(239,68,68,0.28)]'
                    : 'bg-gold-gradient text-[#090909] shadow-[0_6px_20px_rgba(212,175,55,0.28)]'
                }`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
