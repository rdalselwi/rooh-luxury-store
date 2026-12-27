import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Crown,
  Eye,
  EyeOff,
  LogOut,
  Mail,
  MapPin,
  Package,
  Phone,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/seedData';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import {
  customerAuthService,
  type CustomerAccount,
} from '../services/customerAuthService';

export function AccountModal() {
  const { lang, orders, settings, isAccountOpen, setIsAccountOpen, pushToast } =
    useStore();

  const [activeAccount, setActiveAccount] = useState<CustomerAccount | null>(() =>
    customerAuthService.getActiveAccount(),
  );
  const [mode, setMode] = useState<'register' | 'login'>('register');

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useBodyScrollLock(isAccountOpen);

  useEffect(() => {
    if (!isAccountOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsAccountOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAccountOpen, setIsAccountOpen]);

  const customerOrders = useMemo(() => {
    if (!activeAccount) return [];
    const targetEmail = activeAccount.email.toLowerCase();
    return orders.filter(
      (o) => o.customer.email.toLowerCase() === targetEmail,
    );
  }, [activeAccount, orders]);

  const resetForm = () => {
    setError('');
    setPassword('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      if (mode === 'register') {
        const res = await customerAuthService.register({
          name,
          email,
          phone,
          city,
          password,
        });
        if (!res.ok) {
          setError(lang === 'ar' ? res.errorAr : res.errorEn);
          return;
        }
        setActiveAccount(res.account);
        resetForm();
        pushToast({
          title:
            lang === 'ar'
              ? 'تم إنشاء حسابك بنجاح'
              : 'Account Created Successfully',
          subtitle: res.account.name,
          variant: 'emerald',
        });
      } else {
        const res = await customerAuthService.login(email, password);
        if (!res.ok) {
          setError(lang === 'ar' ? res.errorAr : res.errorEn);
          return;
        }
        setActiveAccount(res.account);
        resetForm();
        pushToast({
          title: lang === 'ar' ? 'أهلاً بعودتك' : 'Welcome Back',
          subtitle: res.account.name,
          variant: 'gold',
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    customerAuthService.logout();
    setActiveAccount(null);
    resetForm();
    pushToast({
      title: lang === 'ar' ? 'تم تسجيل الخروج' : 'Signed Out',
    });
  };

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
            className="relative z-10 w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-[#111111] border border-[#D4AF37]/35 p-6 sm:p-7 shadow-[0_24px_70px_rgba(0,0,0,0.9)]"
          >
            <button
              type="button"
              onClick={() => setIsAccountOpen(false)}
              aria-label="Close"
              className="absolute top-3.5 end-3.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#A3A3A3] hover:text-[#F3D578] transition cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>

            {activeAccount ? (
              /* Logged-in Customer Profile View */
              <div>
                <div className="w-12 h-12 rounded-2xl bg-gold-gradient text-[#090909] flex items-center justify-center font-bold text-lg">
                  {activeAccount.name.slice(0, 1).toUpperCase()}
                </div>

                <h3 className="mt-4 text-xl font-bold text-gold-gradient">
                  {activeAccount.name}
                </h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37]">
                  <Crown className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'ar' ? 'عضو رُوح الملكي' : 'ROOH Royal Member'}
                  </span>
                </p>

                <div className="mt-5 rounded-xl bg-[#161616] border border-[#D4AF37]/20 p-4 space-y-2.5 text-xs">
                  <div className="flex items-center gap-2.5 text-[#ECEAE2]">
                    <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" strokeWidth={1.3} />
                    <span dir="ltr">{activeAccount.email}</span>
                  </div>
                  {activeAccount.phone && (
                    <div className="flex items-center gap-2.5 text-[#ECEAE2]">
                      <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" strokeWidth={1.3} />
                      <span dir="ltr">{activeAccount.phone}</span>
                    </div>
                  )}
                  {activeAccount.city && (
                    <div className="flex items-center gap-2.5 text-[#ECEAE2]">
                      <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" strokeWidth={1.3} />
                      <span>{activeAccount.city}</span>
                    </div>
                  )}
                </div>

                {/* Live Customer Orders History */}
                <div className="mt-5">
                  <h4 className="text-xs font-bold text-[#D4AF37] mb-2.5 flex items-center gap-1.5">
                    <Package className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'ar'
                        ? `طلباتي (${customerOrders.length})`
                        : `My Orders (${customerOrders.length})`}
                    </span>
                  </h4>
                  {customerOrders.length === 0 ? (
                    <div className="rounded-xl bg-[#161616] border border-[#D4AF37]/15 p-4 text-center text-xs text-[#8E8E8E]">
                      {lang === 'ar'
                        ? 'لا توجد طلبات مسجلة لهذا الحساب بعد.'
                        : 'No orders linked to this account yet.'}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {customerOrders.slice(0, 4).map((ord) => (
                        <div
                          key={ord.id}
                          className="rounded-xl bg-[#161616] border border-[#D4AF37]/18 p-3 flex items-center justify-between text-xs"
                        >
                          <span className="font-mono font-bold text-[#F3D578] tabular-nums">
                            {ord.orderNumber}
                          </span>
                          <span className="font-bold text-[#F5F5F0] tabular-nums">
                            {formatPrice(ord.total, lang, settings.currency)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-6 min-h-[44px] w-full rounded-xl border border-red-500/35 bg-red-500/10 text-red-300 hover:bg-red-500/20 text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'تسجيل الخروج' : 'Sign Out'}</span>
                </button>
              </div>
            ) : (
              /* Register / Login View */
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/14 border border-[#D4AF37]/40 flex items-center justify-center text-[#F3D578]">
                  {mode === 'register' ? (
                    <UserPlus className="w-6 h-6" strokeWidth={1.3} />
                  ) : (
                    <User className="w-6 h-6" strokeWidth={1.3} />
                  )}
                </div>

                <h3 className="mt-4 text-xl font-bold text-gold-gradient">
                  {mode === 'register'
                    ? lang === 'ar'
                      ? 'إنشاء حساب خاص بك'
                      : 'Create Your Account'
                    : lang === 'ar'
                      ? 'تسجيل الدخول'
                      : 'Sign In'}
                </h3>
                <p className="mt-1 text-xs text-[#A3A3A3]">
                  {mode === 'register'
                    ? lang === 'ar'
                      ? 'سجّل حسابك لتتبع طلباتك وحفظ بياناتك لتجربة تسوق أسرع.'
                      : 'Register to track your orders and enjoy faster luxury checkout.'
                    : lang === 'ar'
                      ? 'أدخل بيانات حسابك للوصول إلى ملفك وطلباتك.'
                      : 'Sign in with your email and password.'}
                </p>

                {/* Switch Tabs */}
                <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#161616] border border-[#D4AF37]/20 p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('register');
                      resetForm();
                    }}
                    className={`min-h-[38px] rounded-lg text-xs font-bold transition cursor-pointer ${
                      mode === 'register'
                        ? 'bg-gold-gradient text-[#090909]'
                        : 'text-[#A3A3A3] hover:text-[#F5F5F0]'
                    }`}
                  >
                    {lang === 'ar' ? 'حساب جديد' : 'Sign Up'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      resetForm();
                    }}
                    className={`min-h-[38px] rounded-lg text-xs font-bold transition cursor-pointer ${
                      mode === 'login'
                        ? 'bg-gold-gradient text-[#090909]'
                        : 'text-[#A3A3A3] hover:text-[#F5F5F0]'
                    }`}
                  >
                    {lang === 'ar' ? 'دخول' : 'Sign In'}
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                  {mode === 'register' && (
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                      className="w-full min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] px-3.5 text-sm text-[#F5F5F0] placeholder:text-[#737373] focus:outline-none"
                    />
                  )}

                  <input
                    type="email"
                    dir="ltr"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={
                      lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'
                    }
                    className="w-full min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] px-3.5 text-sm text-[#F5F5F0] placeholder:text-[#737373] focus:outline-none"
                  />

                  {mode === 'register' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="tel"
                        dir="ltr"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={lang === 'ar' ? 'رقم الجوال' : 'Phone'}
                        className="w-full min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] px-3.5 text-sm text-[#F5F5F0] placeholder:text-[#737373] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder={lang === 'ar' ? 'المدينة' : 'City'}
                        className="w-full min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] px-3.5 text-sm text-[#F5F5F0] placeholder:text-[#737373] focus:outline-none"
                      />
                    </div>
                  )}

                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      dir="ltr"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={
                        lang === 'ar'
                          ? 'كلمة المرور (6 أحرف على الأقل)'
                          : 'Password (min 6 chars)'
                      }
                      className="w-full min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] ps-3.5 pe-12 text-sm text-[#F5F5F0] placeholder:text-[#737373] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute top-1/2 -translate-y-1/2 end-1 min-w-[40px] min-h-[40px] flex items-center justify-center text-[#A3A3A3] hover:text-[#F3D578] cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {error && (
                    <div className="rounded-xl bg-red-500/12 border border-red-500/35 px-3.5 py-2.5 text-xs text-red-300">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-shimmer min-h-[46px] w-full rounded-xl bg-gold-gradient text-[#090909] text-sm font-bold cursor-pointer disabled:opacity-60"
                  >
                    {submitting
                      ? lang === 'ar'
                        ? 'جارٍ المعالجة...'
                        : 'Processing...'
                      : mode === 'register'
                        ? lang === 'ar'
                          ? 'إنشاء الحساب'
                          : 'Create Account'
                        : lang === 'ar'
                          ? 'تسجيل الدخول'
                          : 'Sign In'}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
