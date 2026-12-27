import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Crown, LayoutDashboard, PhoneCall, ShieldCheck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export function AccountModal() {
  const { copy, settings, navigate, isAccountOpen, setIsAccountOpen } = useStore();

  useBodyScrollLock(isAccountOpen);

  useEffect(() => {
    if (!isAccountOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsAccountOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAccountOpen, setIsAccountOpen]);

  return (
    <AnimatePresence>
      {isAccountOpen && (
        <div
          id="account-modal"
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAccountOpen(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md rounded-2xl bg-[#111111] border border-[#D4AF37]/35 p-7 shadow-[0_24px_70px_rgba(0,0,0,0.9)]"
          >
            <button
              type="button"
              onClick={() => setIsAccountOpen(false)}
              aria-label="Close"
              className="absolute top-3.5 end-3.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#A3A3A3] hover:text-[#F3D578] transition cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/14 border border-[#D4AF37]/40 flex items-center justify-center text-[#F3D578]">
              <Crown className="w-6 h-6" strokeWidth={1.3} />
            </div>

            <h3 className="mt-4 text-xl font-bold text-gold-gradient">
              {copy.account.title}
            </h3>
            <p className="mt-1 text-xs font-semibold text-[#D4AF37]">
              {copy.account.tier}
            </p>
            <p className="mt-3 text-sm text-[#B8B6AE] leading-relaxed">
              {copy.account.subtitle}
            </p>

            <div className="mt-5 rounded-xl bg-[#161616] border border-[#D4AF37]/20 p-4 space-y-2.5 text-xs">
              <div className="flex items-center gap-2.5 text-[#ECEAE2]">
                <PhoneCall className="w-4 h-4 text-[#D4AF37] shrink-0" strokeWidth={1.3} />
                <span className="font-medium">
                  {copy.account.conciergeLine}: <span dir="ltr">{settings.phone}</span>
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-[#A3A3A3]">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" strokeWidth={1.3} />
                <span>{copy.quickView.authenticityNote}</span>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setIsAccountOpen(false);
                  navigate('admin');
                }}
                className="min-h-[46px] w-full rounded-xl bg-gold-gradient text-[#090909] text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <LayoutDashboard className="w-4 h-4" strokeWidth={1.8} />
                <span>{copy.account.openAdmin}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsAccountOpen(false)}
                className="min-h-[44px] w-full rounded-xl border border-[#D4AF37]/25 text-xs font-semibold text-[#D4D4CE] hover:bg-white/5 transition cursor-pointer"
              >
                {copy.account.close}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
