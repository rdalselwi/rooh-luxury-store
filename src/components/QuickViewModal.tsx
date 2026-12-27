import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Minus, Plus, ShieldCheck, ShoppingCart, Star, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FALLBACK_PRODUCT_IMAGE, formatPrice } from '../data/seedData';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { StatusBadge } from './ui/StatusBadge';

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function QuickViewModal() {
  const {
    lang,
    copy,
    settings,
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [quantity, setQuantity] = useState(1);

  useBodyScrollLock(Boolean(quickViewProduct));

  useEffect(() => {
    setQuantity(1);
  }, [quickViewProduct?.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    if (quickViewProduct) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, setQuickViewProduct]);

  const outOfStock = quickViewProduct ? quickViewProduct.stock <= 0 : false;
  const lowStock = quickViewProduct ? quickViewProduct.stock > 0 && quickViewProduct.stock <= 5 : false;

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div
          id="quick-view-modal"
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewProduct(null)}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.38, ease: LUXURY_EASE }}
            className="relative z-10 w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-[#111111] border border-[#D4AF37]/35 shadow-[0_28px_80px_rgba(0,0,0,0.88)]"
          >
            <button
              id="close-quick-view-btn"
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close modal"
              className="absolute top-3.5 end-3.5 z-20 min-w-[44px] min-h-[44px] rounded-full bg-[#090909]/80 border border-[#D4AF37]/25 flex items-center justify-center text-[#A3A3A3] hover:text-[#F3D578] hover:border-[#D4AF37] transition cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Showcase Visual Stage */}
              <div className="md:col-span-5 relative bg-gradient-to-b from-[#171717] via-[#101010] to-[#0B0B0B] p-8 flex items-center justify-center min-h-[260px] border-b md:border-b-0 md:border-e border-[#D4AF37]/15">
                <div
                  className="absolute inset-8 rounded-full blur-3xl opacity-45 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(212,175,55,0.28) 0%, transparent 70%)',
                  }}
                />
                <motion.img
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: LUXURY_EASE }}
                  src={quickViewProduct.image || FALLBACK_PRODUCT_IMAGE}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                  }}
                  alt={quickViewProduct.name[lang]}
                  className="relative z-10 max-h-[240px] w-auto object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.85)]"
                />
              </div>

              {/* Specifications & Purchase Controls */}
              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="flex items-center gap-1.5 text-xs text-[#D4AF37]">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]"
                            strokeWidth={1.25}
                          />
                        ))}
                      </div>
                      <span className="font-semibold tabular-nums">
                        {quickViewProduct.rating.toFixed(1)}
                      </span>
                      <span className="text-[#737373] tabular-nums">
                        ({quickViewProduct.reviewsCount})
                      </span>
                    </div>

                    <StatusBadge
                      tone={outOfStock ? 'rose' : lowStock ? 'amber' : 'emerald'}
                      label={
                        outOfStock
                          ? copy.quickView.outOfStock
                          : lowStock
                            ? `${copy.quickView.lowStock} (${quickViewProduct.stock})`
                            : copy.quickView.inStock
                      }
                    />
                  </div>

                  <h3 className="mt-3 text-2xl font-bold text-[#F5F5F0]">
                    {quickViewProduct.name[lang]}
                  </h3>
                  <p className="mt-1 text-xs text-[#D4AF37]/90 font-medium">
                    {quickViewProduct.subtitle[lang]}
                  </p>

                  <p className="mt-4 text-sm text-[#B8B6AE] leading-relaxed">
                    {quickViewProduct.description[lang]}
                  </p>

                  {quickViewProduct.specs.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-[#D4AF37]/15">
                      <h4 className="text-xs font-semibold text-[#D4AF37] mb-3">
                        {copy.quickView.specsTitle}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {quickViewProduct.specs.map((spec, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl bg-[#161616] border border-[#D4AF37]/12 px-3 py-2"
                          >
                            <span className="block text-[10.5px] text-[#8E8E8E]">
                              {spec.label[lang]}
                            </span>
                            <span className="block text-xs font-medium text-[#ECEAE2] mt-0.5">
                              {spec.value[lang]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Price, Quantity & Add to Cart */}
                <div className="mt-6 pt-5 border-t border-[#D4AF37]/15">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-2xl font-extrabold text-gold-gradient tabular-nums">
                        {formatPrice(quickViewProduct.price * quantity, lang, settings.currency)}
                      </span>
                      {quickViewProduct.compareAtPrice &&
                        quickViewProduct.compareAtPrice > quickViewProduct.price && (
                          <span className="text-sm text-[#737373] line-through tabular-nums">
                            {formatPrice(
                              quickViewProduct.compareAtPrice * quantity,
                              lang,
                              settings.currency,
                            )}
                          </span>
                        )}
                    </div>

                    {!outOfStock && (
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs text-[#A3A3A3]">
                          {copy.quickView.quantity}
                        </span>
                        <div className="inline-flex items-center gap-2 rounded-xl bg-[#161616] border border-[#D4AF37]/25 px-1.5 py-1">
                          <button
                            type="button"
                            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#D4D4CE] hover:bg-[#D4AF37]/15 hover:text-[#F3D578] transition cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold text-[#F5F5F0] tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setQuantity((q) => Math.min(quickViewProduct.stock, q + 1))
                            }
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#D4D4CE] hover:bg-[#D4AF37]/15 hover:text-[#F3D578] transition cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <motion.button
                      id="quick-view-add-to-cart-btn"
                      type="button"
                      disabled={outOfStock}
                      whileTap={outOfStock ? undefined : { scale: 0.97 }}
                      onClick={() => {
                        addToCart(quickViewProduct, quantity);
                        setQuickViewProduct(null);
                      }}
                      className={`min-h-[48px] flex-1 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 ${
                        outOfStock
                          ? 'bg-white/5 border border-white/10 text-[#737373] cursor-not-allowed'
                          : 'btn-shimmer bg-gold-gradient text-[#090909] shadow-[0_8px_24px_rgba(212,175,55,0.28)] cursor-pointer'
                      }`}
                    >
                      <ShoppingCart className="w-4 h-4" strokeWidth={1.85} />
                      <span>
                        {outOfStock ? copy.bestSellers.outOfStock : copy.quickView.addToCart}
                      </span>
                    </motion.button>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(quickViewProduct)}
                      aria-label="Toggle wishlist"
                      className={`min-w-[48px] min-h-[48px] rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
                        isWishlisted(quickViewProduct.id)
                          ? 'bg-[#D4AF37]/18 border-[#D4AF37] text-[#F3D578]'
                          : 'bg-[#161616] border-[#D4AF37]/25 text-[#A3A3A3] hover:border-[#D4AF37]/65 hover:text-[#F3D578]'
                      }`}
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          isWishlisted(quickViewProduct.id)
                            ? 'fill-[#D4AF37] text-[#D4AF37]'
                            : ''
                        }`}
                        strokeWidth={1.35}
                      />
                    </button>
                  </div>

                  <div className="mt-3.5 flex items-center gap-2 text-[11px] text-[#8E8E8E]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" strokeWidth={1.35} />
                    <span>{copy.quickView.authenticityNote}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
