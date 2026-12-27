import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Eye, EyeOff, KeyRound, Lock, Mail, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import {
  authService,
  DEMO_ADMIN_CREDENTIALS,
  type AdminSession,
} from '../../services/authService';

interface AdminLoginProps {
  onSuccess: (session: AdminSession) => void;
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const { lang, isRtl, toggleLanguage, navigate } = useStore();
  const [email, setEmail] = useState<string>(DEMO_ADMIN_CREDENTIALS.email);
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = authService.authenticate(email, password, remember);
    if (!res.ok) {
      setError(lang === 'ar' ? res.errorAr : res.errorEn);
      return;
    }
    setError('');
    onSuccess(res.session);
  };

  const handleFillDemo = () => {
    setEmail(DEMO_ADMIN_CREDENTIALS.email);
    setPassword(DEMO_ADMIN_CREDENTIALS.password);
    setError('');
  };

  return (
    <div className="min-h-[100dvh] bg-[#090909] text-[#F5F5F0] relative overflow-hidden flex flex-col justify-between px-4 py-6 pt-[calc(1.5rem+env(safe-area-inset-top))] pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
      {/* Ambient Obsidian Gold Backglow */}
      <div
        className="pointer-events-none fixed inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(212,175,55,0.16) 0%, rgba(9,9,9,0) 60%)',
        }}
      />

      {/* Top Mini Utility Bar */}
      <div className="relative z-10 max-w-5xl w-full mx-auto flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate('storefront')}
          className="min-h-[44px] inline-flex items-center gap-2 text-xs font-medium text-[#A3A3A3] hover:text-[#F3D578] transition cursor-pointer"
        >
          {isRtl ? (
            <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
          ) : (
            <ArrowLeft className="w-4 h-4" strokeWidth={1.4} />
          )}
          <span>{lang === 'ar' ? 'العودة إلى المتجر' : 'Back to Storefront'}</span>
        </button>

        <button
          type="button"
          onClick={toggleLanguage}
          className="min-h-[44px] px-3 rounded-xl border border-[#D4AF37]/25 text-xs font-bold text-[#F3D578] font-luxury-en hover:bg-[#D4AF37]/10 transition cursor-pointer"
        >
          {lang === 'ar' ? 'EN' : 'AR'}
        </button>
      </div>

      {/* Centered Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[440px] mx-auto my-8 rounded-2xl bg-[#111111] border border-[#D4AF37]/28 p-6 sm:p-8 shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
      >
        {/* Brand Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center gap-3">
            <span className="text-3xl font-bold text-gold-gradient">رُوح</span>
            <span className="h-7 w-px bg-[#D4AF37]/45" />
            <span className="font-luxury-en text-lg tracking-[0.24em] text-[#E6C567]">
              ROOH ADMIN
            </span>
          </div>
          <h1 className="mt-4 text-xl font-bold text-[#F5F5F0]">
            {lang === 'ar' ? 'بوابة الإدارة التنفيذية' : 'Executive Control Gate'}
          </h1>
          <p className="mt-1.5 text-xs text-[#A3A3A3]">
            {lang === 'ar'
              ? 'سجّل الدخول لإدارة المنتجات والطلبات والبنرات بمزامنة فورية مع المتجر.'
              : 'Sign in to manage products, orders, banners, and settings with instant live sync.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label
              htmlFor="admin-email-input"
              className="block text-xs font-semibold text-[#D4D4CE] mb-1.5"
            >
              {lang === 'ar' ? 'البريد الإلكتروني' : 'Admin Email'}
            </label>
            <div className="relative">
              <Mail
                className="w-4 h-4 text-[#D4AF37]/75 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                strokeWidth={1.35}
              />
              <input
                id="admin-email-input"
                type="email"
                dir="ltr"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@roohluxury.com"
                className="w-full min-h-[48px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] ps-10 pe-4 text-sm text-[#F5F5F0] placeholder:text-[#666] focus:outline-none transition"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password-input"
              className="block text-xs font-semibold text-[#D4D4CE] mb-1.5"
            >
              {lang === 'ar' ? 'كلمة المرور' : 'Password'}
            </label>
            <div className="relative">
              <Lock
                className="w-4 h-4 text-[#D4AF37]/75 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                strokeWidth={1.35}
              />
              <input
                id="admin-password-input"
                type={showPassword ? 'text' : 'password'}
                dir="ltr"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full min-h-[48px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] ps-10 pe-12 text-sm text-[#F5F5F0] placeholder:text-[#666] focus:outline-none transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 -translate-y-1/2 end-1 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#A3A3A3] hover:text-[#F3D578] transition cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" strokeWidth={1.4} />
                ) : (
                  <Eye className="w-4 h-4" strokeWidth={1.4} />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="inline-flex items-center gap-2.5 text-xs text-[#C9C6BC] cursor-pointer select-none min-h-[44px]">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded accent-[#D4AF37] cursor-pointer"
              />
              <span>{lang === 'ar' ? 'تذكر جلستي على هذا الجهاز' : 'Remember session'}</span>
            </label>
          </div>

          {error && (
            <div className="rounded-xl bg-red-500/12 border border-red-500/35 px-3.5 py-2.5 text-xs text-red-300">
              {error}
            </div>
          )}

          <motion.button
            id="admin-login-submit-btn"
            type="submit"
            whileTap={{ scale: 0.98 }}
            className="btn-shimmer w-full min-h-[48px] rounded-xl bg-gold-gradient text-[#090909] font-bold text-sm shadow-[0_8px_28px_rgba(212,175,55,0.28)] cursor-pointer"
          >
            {lang === 'ar' ? 'تسجيل الدخول إلى لوحة التحكم' : 'Sign In to Dashboard'}
          </motion.button>
        </form>

        {/* Subtle Documented Demo Credentials Helper */}
        <div className="mt-6 rounded-xl bg-[#161616] border border-[#D4AF37]/18 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#D4AF37]">
              <KeyRound className="w-3.5 h-3.5" strokeWidth={1.4} />
              <span>
                {lang === 'ar' ? 'بيانات الدخول التجريبية السريعة' : 'Quick Demo Credentials'}
              </span>
            </div>
            <button
              id="admin-fill-demo-btn"
              type="button"
              onClick={handleFillDemo}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[11px] font-bold text-[#F3D578] hover:bg-[#D4AF37]/25 transition cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span>{lang === 'ar' ? 'تعبئة تلقائية' : 'Auto-fill'}</span>
            </button>
          </div>
          <div
            dir="ltr"
            className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#A3A3A3] font-mono"
          >
            <span>{DEMO_ADMIN_CREDENTIALS.email}</span>
            <span className="text-[#F3D578]">{DEMO_ADMIN_CREDENTIALS.password}</span>
          </div>
        </div>
      </motion.div>

      <p className="relative z-10 text-center text-[11px] text-[#666]">
        ROOH LUXURY STORE — Secure Executive Suite
      </p>
    </div>
  );
}
