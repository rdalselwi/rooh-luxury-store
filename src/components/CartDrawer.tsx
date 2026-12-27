import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Gift,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FALLBACK_PRODUCT_IMAGE, formatPrice } from '../data/seedData';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function CartDrawer() {
  const {
    lang,
    isRtl,
    copy,
    cart,
    cartCount,
    cartSubtotal,
    cartShippingFee,
    cartTaxAmount,
    cartTotal,
    settings,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    createOrderFromCheckout,
  } = useStore();

  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [orderRef, setOrderRef] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [checkoutError, setCheckoutError] = useState('');

  useBodyScrollLock(isCartOpen);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  const handleClose = () => {
    setIsCartOpen(false);
    setCheckoutError('');
    window.setTimeout(() => {
      if (step === 'success') setStep('cart');
    }, 350);
  };

  const handleConfirmOrder = () => {
    const cleanName = customerName.trim() || (lang === 'ar' ? 'عميل رُوح الملكي' : 'ROOH VIP Guest');
    const cleanPhone = customerPhone.trim() || '+966 55 000 0000';
    const cleanCity = customerCity.trim() || (lang === 'ar' ? 'الرياض' : 'Riyadh');

    if (customerName.trim().length > 0 && customerName.trim().length < 2) {
      setCheckoutError(lang === 'ar' ? 'يرجى إدخال اسم صحيح.' : 'Please enter a valid name.');
      return;
    }

    const order = createOrderFromCheckout({
      name: cleanName,
      email: `${cleanName.toLowerCase().replace(/\s+/g, '.')}@rooh-vip.sa`,
      phone: cleanPhone,
      city: cleanCity,
      address: `${cleanCity} — ${lang === 'ar' ? 'توصيل ملكي مباشر' : 'White-Glove Courier'}`,
    });

    setOrderRef(order.orderNumber);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerCity('');
    setCheckoutError('');
    setStep('success');
  };

  const drawerSide = isRtl ? 'left-0 border-r' : 'right-0 border-l';
  const hiddenX = isRtl ? '-100%' : '100%';

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50"
          />

          <motion.aside
            id="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={copy.cart.title}
            initial={{ x: hiddenX }}
            animate={{ x: 0 }}
            exit={{ x: hiddenX }}
            transition={{ duration: 0.42, ease: LUXURY_EASE }}
            className={`fixed top-0 bottom-0 ${drawerSide} w-full max-w-[440px] bg-[#0D0D0D] border-[#D4AF37]/25 shadow-[0_0_60px_rgba(0,0,0,0.9)] z-50 flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]`}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-[#D4AF37]/15 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                  <ShoppingBag className="w-4 h-4" strokeWidth={1.4} />
                </span>
                <div>
                  <h2 className="text-base font-bold text-[#F5F5F0]">
                    {step === 'checkout' ? copy.cart.checkoutTitle : copy.cart.title}
                  </h2>
                  {step !== 'success' && (
                    <p className="text-xs text-[#A3A3A3] tabular-nums">
                      {cartCount} {copy.cart.itemsLabel}
                    </p>
                  )}
                </div>
              </div>

              <button
                id="close-cart-drawer-btn"
                type="button"
                onClick={handleClose}
                aria-label="Close cart"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#A3A3A3] hover:text-[#F3D578] hover:bg-white/5 transition cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.4} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {step === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-10"
                >
                  <div className="w-16 h-16 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/50 flex items-center justify-center text-[#F3D578] shadow-[0_0_32px_rgba(212,175,55,0.28)]">
                    <CheckCircle2 className="w-8 h-8" strokeWidth={1.4} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-gold-gradient">
                    {copy.cart.orderSuccessTitle}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#A3A3A3] max-w-xs leading-relaxed">
                    {copy.cart.orderSuccessMsg}
                  </p>
                  <div className="mt-6 px-5 py-3 rounded-xl bg-[#141414] border border-[#D4AF37]/25">
                    <span className="block text-[11px] text-[#A3A3A3]">
                      {copy.cart.orderRef}
                    </span>
                    <span className="font-luxury-en text-sm font-semibold tracking-widest text-[#F3D578] tabular-nums">
                      {orderRef}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-8 min-h-[44px] px-6 py-3 rounded-xl bg-gold-gradient text-[#090909] text-sm font-bold cursor-pointer"
                  >
                    {copy.cart.continueShopping}
                  </button>
                </motion.div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#141414] border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]/70">
                    <ShoppingBag className="w-6 h-6" strokeWidth={1.25} />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#F5F5F0]">
                    {copy.cart.emptyTitle}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#A3A3A3] max-w-[260px] leading-relaxed">
                    {copy.cart.emptySubtitle}
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 min-h-[44px] px-6 py-2.5 rounded-xl border border-[#D4AF37]/50 text-xs font-semibold text-[#F3D578] hover:bg-[#D4AF37]/10 transition cursor-pointer"
                  >
                    {copy.cart.continueShopping}
                  </button>
                </div>
              ) : step === 'checkout' ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <p className="text-xs text-[#A3A3A3] leading-relaxed">
                    {copy.cart.checkoutSubtitle}
                  </p>

                  {/* Recipient inputs synced to Admin Orders */}
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={copy.cart.customerName}
                      className="w-full min-h-[44px] rounded-xl bg-[#141414] border border-[#D4AF37]/25 focus:border-[#D4AF37] px-3.5 text-sm text-[#F5F5F0] placeholder:text-[#737373] focus:outline-none"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder={copy.cart.customerPhone}
                        className="w-full min-h-[44px] rounded-xl bg-[#141414] border border-[#D4AF37]/25 focus:border-[#D4AF37] px-3.5 text-sm text-[#F5F5F0] placeholder:text-[#737373] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={customerCity}
                        onChange={(e) => setCustomerCity(e.target.value)}
                        placeholder={copy.cart.customerCity}
                        className="w-full min-h-[44px] rounded-xl bg-[#141414] border border-[#D4AF37]/25 focus:border-[#D4AF37] px-3.5 text-sm text-[#F5F5F0] placeholder:text-[#737373] focus:outline-none"
                      />
                    </div>
                    {checkoutError && (
                      <p className="text-xs text-red-400">{checkoutError}</p>
                    )}
                  </div>

                  <div className="rounded-xl bg-[#141414] border border-[#D4AF37]/20 p-4 space-y-3">
                    {cart.map(({ product, quantity }) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-6 h-6 rounded-md bg-[#090909] border border-[#D4AF37]/20 flex items-center justify-center text-[11px] font-bold text-[#D4AF37] shrink-0 tabular-nums">
                            {quantity}×
                          </span>
                          <span className="text-[#F5F5F0] truncate">
                            {product.name[lang]}
                          </span>
                        </div>
                        <span className="text-[#F3D578] font-semibold tabular-nums shrink-0">
                          {formatPrice(product.price * quantity, lang, settings.currency)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl bg-[#141414] border border-[#D4AF37]/20 p-4 space-y-2.5 text-xs">
                    <div className="flex items-center gap-2 text-[#E6C567]">
                      <Gift className="w-4 h-4 shrink-0" strokeWidth={1.35} />
                      <span>{copy.cart.packagingLabel}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#A3A3A3]">
                      <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" strokeWidth={1.35} />
                      <span>{copy.quickView.authenticityNote}</span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence initial={false}>
                    {cart.map(({ product, quantity }) => (
                      <motion.div
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.28 }}
                        className="flex gap-3.5 p-3.5 rounded-xl bg-[#131313] border border-[#D4AF37]/18 hover:border-[#D4AF37]/38 transition-colors"
                      >
                        <div className="w-20 h-20 rounded-xl bg-[#090909] border border-[#D4AF37]/15 p-2 flex items-center justify-center shrink-0">
                          <img
                            src={product.image || FALLBACK_PRODUCT_IMAGE}
                            onError={(e) => {
                              e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                            }}
                            alt={product.name[lang]}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="text-sm font-bold text-[#F5F5F0] truncate">
                                {product.name[lang]}
                              </h3>
                              <p className="text-[11px] text-[#A3A3A3] truncate mt-0.5">
                                {product.subtitle[lang]}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id)}
                              aria-label="Remove item"
                              className="p-2 text-[#737373] hover:text-red-400 transition cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A0A0A] border border-[#D4AF37]/20 px-1 py-1">
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.id, -1)}
                                aria-label="Decrease quantity"
                                className="w-8 h-8 rounded-md flex items-center justify-center text-[#D4D4CE] hover:bg-[#D4AF37]/15 hover:text-[#F3D578] transition cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-6 text-center text-xs font-bold text-[#F5F5F0] tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.id, 1)}
                                aria-label="Increase quantity"
                                className="w-8 h-8 rounded-md flex items-center justify-center text-[#D4D4CE] hover:bg-[#D4AF37]/15 hover:text-[#F3D578] transition cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <span className="text-sm font-bold text-[#F3D578] tabular-nums">
                              {formatPrice(product.price * quantity, lang, settings.currency)}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer Totals & Checkout Actions */}
            {cart.length > 0 && step !== 'success' && (
              <div className="px-6 py-5 bg-[#101010] border-t border-[#D4AF37]/18 space-y-3">
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-[#A3A3A3]">
                    <span>{copy.cart.subtotal}</span>
                    <span className="text-[#F5F5F0] tabular-nums">
                      {formatPrice(cartSubtotal, lang, settings.currency)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#A3A3A3]">
                    <span>{copy.cart.packagingLabel}</span>
                    <span className="text-[#D4AF37] font-medium">{copy.cart.free}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#A3A3A3]">
                    <span>{copy.cart.shippingLabel}</span>
                    <span className="text-[#D4AF37] font-medium tabular-nums">
                      {cartShippingFee === 0
                        ? copy.cart.free
                        : formatPrice(cartShippingFee, lang, settings.currency)}
                    </span>
                  </div>
                  {settings.taxEnabled && (
                    <div className="flex items-center justify-between text-[#A3A3A3]">
                      <span>
                        {copy.cart.taxLabel} ({settings.taxRate}%)
                      </span>
                      <span className="text-[#F5F5F0] tabular-nums">
                        {formatPrice(cartTaxAmount, lang, settings.currency)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[#D4AF37]/15 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#F5F5F0]">
                    {copy.cart.total}
                  </span>
                  <span className="text-lg font-extrabold text-gold-gradient tabular-nums">
                    {formatPrice(cartTotal, lang, settings.currency)}
                  </span>
                </div>

                {step === 'cart' ? (
                  <motion.button
                    id="cart-proceed-checkout-btn"
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setStep('checkout')}
                    className="btn-shimmer min-h-[48px] w-full py-3.5 rounded-xl bg-gold-gradient text-[#090909] font-bold text-sm shadow-[0_8px_24px_rgba(212,175,55,0.28)] cursor-pointer"
                  >
                    {copy.cart.checkoutBtn}
                  </motion.button>
                ) : (
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStep('cart')}
                      className="min-h-[48px] px-4 rounded-xl border border-[#D4AF37]/35 text-xs font-semibold text-[#D4D4CE] hover:text-[#F3D578] transition cursor-pointer"
                    >
                      {copy.cart.backToCart}
                    </button>
                    <motion.button
                      id="cart-confirm-order-btn"
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={handleConfirmOrder}
                      className="btn-shimmer min-h-[48px] flex-1 py-3.5 rounded-xl bg-gold-gradient text-[#090909] font-bold text-sm shadow-[0_8px_24px_rgba(212,175,55,0.28)] cursor-pointer"
                    >
                      {copy.cart.confirmOrder}
                    </motion.button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
