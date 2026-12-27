import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingCart, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FALLBACK_PRODUCT_IMAGE, formatPrice } from '../data/seedData';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function WishlistDrawer() {
  const {
    lang,
    isRtl,
    copy,
    products,
    settings,
    wishlist,
    toggleWishlist,
    addToCart,
    isWishlistOpen,
    setIsWishlistOpen,
    setQuickViewProduct,
  } = useStore();

  useBodyScrollLock(isWishlistOpen);

  useEffect(() => {
    if (!isWishlistOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsWishlistOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isWishlistOpen, setIsWishlistOpen]);

  const savedProducts = products.filter((p) => p.isVisible && wishlist.includes(p.id));
  const drawerSide = isRtl ? 'left-0 border-r' : 'right-0 border-l';
  const hiddenX = isRtl ? '-100%' : '100%';

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsWishlistOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50"
          />

          <motion.aside
            id="wishlist-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={copy.wishlist.title}
            initial={{ x: hiddenX }}
            animate={{ x: 0 }}
            exit={{ x: hiddenX }}
            transition={{ duration: 0.4, ease: LUXURY_EASE }}
            className={`fixed top-0 bottom-0 ${drawerSide} w-full max-w-[400px] bg-[#0D0D0D] border-[#D4AF37]/25 shadow-[0_0_60px_rgba(0,0,0,0.9)] z-50 flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]`}
          >
            <div className="px-6 py-4 border-b border-[#D4AF37]/15 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                  <Heart className="w-4 h-4" strokeWidth={1.4} />
                </span>
                <h2 className="text-base font-bold text-[#F5F5F0]">
                  {copy.wishlist.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsWishlistOpen(false)}
                aria-label="Close wishlist"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#A3A3A3] hover:text-[#F3D578] hover:bg-white/5 transition cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.4} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {savedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#141414] border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]/65">
                    <Heart className="w-6 h-6" strokeWidth={1.25} />
                  </div>
                  <p className="mt-4 text-sm text-[#A3A3A3] max-w-[240px]">
                    {copy.wishlist.empty}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {savedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex gap-3.5 p-3.5 rounded-xl bg-[#131313] border border-[#D4AF37]/18"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setIsWishlistOpen(false);
                          setQuickViewProduct(product);
                        }}
                        className="w-18 h-18 rounded-xl bg-[#090909] border border-[#D4AF37]/15 p-2 flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <img
                          src={product.image || FALLBACK_PRODUCT_IMAGE}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                          }}
                          alt={product.name[lang]}
                          className="max-w-full max-h-full object-contain"
                        />
                      </button>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold text-[#F5F5F0] truncate">
                            {product.name[lang]}
                          </h3>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(product)}
                            aria-label="Remove from wishlist"
                            className="p-2 text-[#737373] hover:text-red-400 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.4} />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#F3D578] tabular-nums">
                            {formatPrice(product.price, lang, settings.currency)}
                          </span>

                          <button
                            type="button"
                            disabled={product.stock <= 0}
                            onClick={() => addToCart(product, 1)}
                            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold-gradient text-[#090909] text-xs font-bold cursor-pointer disabled:opacity-40"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" strokeWidth={1.8} />
                            <span>{copy.wishlist.moveToCart}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
