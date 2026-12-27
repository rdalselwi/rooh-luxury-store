import { motion } from 'framer-motion';
import { Eye, Heart, ShoppingCart, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FALLBACK_PRODUCT_IMAGE, formatPrice } from '../data/seedData';
import type { Product } from '../types/store';

interface ProductCardProps {
  product: Product;
  index: number;
}

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function ProductCard({ product, index }: ProductCardProps) {
  const {
    lang,
    copy,
    settings,
    addToCart,
    toggleWishlist,
    isWishlisted,
    setQuickViewProduct,
  } = useStore();

  const wishlisted = isWishlisted(product.id);
  const outOfStock = product.stock <= 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.72,
        delay: Math.min(index * 0.08, 0.32),
        ease: LUXURY_EASE,
      }}
      onClick={() => setQuickViewProduct(product)}
      id={`product-card-${product.id}`}
      className="luxury-card group relative rounded-2xl p-5 flex flex-col cursor-pointer overflow-hidden"
    >
      {/* Top Floating Actions (Wishlist Heart + Quick View / Out of Stock Pill) */}
      <div className="absolute top-3.5 inset-x-3.5 z-20 flex items-center justify-between pointer-events-none">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label={wishlisted ? copy.wishlist.removedToast : copy.wishlist.addedToast}
          className={`pointer-events-auto min-w-[38px] min-h-[38px] rounded-full flex items-center justify-center border transition-all duration-300 cursor-pointer ${
            wishlisted
              ? 'bg-[#D4AF37]/20 border-[#D4AF37]/70 text-[#F3D578] shadow-[0_0_16px_rgba(212,175,55,0.28)]'
              : 'bg-[#0C0C0C]/70 border-[#D4AF37]/15 text-[#A3A3A3] opacity-75 group-hover:opacity-100 hover:border-[#D4AF37]/60 hover:text-[#F3D578]'
          }`}
        >
          <Heart
            className={`w-4 h-4 transition-transform duration-200 ${
              wishlisted ? 'fill-[#D4AF37] text-[#D4AF37] scale-110' : ''
            }`}
            strokeWidth={1.35}
          />
        </button>

        {outOfStock ? (
          <span className="pointer-events-auto px-2.5 py-1 rounded-full bg-red-500/18 border border-red-500/40 text-[10.5px] font-semibold text-red-300">
            {copy.bestSellers.outOfStock}
          </span>
        ) : (
          <span className="pointer-events-auto opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0C0C0C]/85 backdrop-blur-sm border border-[#D4AF37]/30 text-[11px] text-[#E6C567]">
            <Eye className="w-3 h-3" strokeWidth={1.4} />
            <span>{copy.bestSellers.quickView}</span>
          </span>
        )}
      </div>

      {/* Product Image Stage */}
      <div className="relative h-56 sm:h-60 w-full flex items-center justify-center pt-3 pb-4 overflow-hidden">
        <div
          className="absolute inset-6 rounded-full opacity-25 group-hover:opacity-60 transition-opacity duration-500 blur-2xl pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(212,175,55,0.22) 0%, rgba(212,175,55,0) 70%)',
          }}
        />
        <div
          className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-5 rounded-full blur-md opacity-45 group-hover:opacity-80 group-hover:w-36 transition-all duration-500 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(212,175,55,0.34) 0%, rgba(212,175,55,0.06) 55%, transparent 80%)',
          }}
        />
        <img
          src={product.image || FALLBACK_PRODUCT_IMAGE}
          onError={(e) => {
            e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
          }}
          alt={product.name[lang]}
          className={`relative z-10 max-h-[192px] max-w-[84%] w-auto h-auto object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.8)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-hover:-translate-y-1.5 ${
            outOfStock ? 'opacity-60 grayscale-[35%]' : ''
          }`}
          draggable={false}
        />
      </div>

      {/* Product Details */}
      <div className="mt-2 flex flex-col flex-1">
        <h3 className="text-[15.5px] sm:text-[16px] font-bold text-[#F5F5F0] group-hover:text-[#F3D578] transition-colors duration-300 leading-snug line-clamp-1">
          {product.name[lang]}
        </h3>

        <div className="mt-2 flex items-center gap-2">
          <div className="flex items-center gap-0.5" aria-label={`Rating ${product.rating} out of 5`}>
            {Array.from({ length: 5 }).map((_, starIdx) => (
              <Star
                key={starIdx}
                className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]"
                strokeWidth={1.25}
              />
            ))}
          </div>
          <span className="text-xs font-medium text-[#A3A3A3] tabular-nums">
            {product.rating.toFixed(1)}
          </span>
        </div>

        <div className="mt-5 pt-3 border-t border-[#D4AF37]/10 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-[16px] sm:text-[17px] font-bold text-[#F5F5F0] tabular-nums tracking-tight whitespace-nowrap">
              {formatPrice(product.price, lang, settings.currency)}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-[11px] text-[#737373] line-through tabular-nums">
                {formatPrice(product.compareAtPrice, lang, settings.currency)}
              </span>
            )}
          </div>

          <motion.button
            id={`add-to-cart-${product.id}`}
            type="button"
            disabled={outOfStock}
            whileHover={outOfStock ? undefined : { scale: 1.03 }}
            whileTap={outOfStock ? undefined : { scale: 0.96 }}
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, 1);
            }}
            className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-300 whitespace-nowrap ${
              outOfStock
                ? 'bg-white/5 border border-white/10 text-[#737373] cursor-not-allowed'
                : 'btn-shimmer bg-gold-gradient text-[#090909] shadow-[0_4px_16px_rgba(212,175,55,0.25)] hover:shadow-[0_6px_22px_rgba(212,175,55,0.42)] cursor-pointer'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" strokeWidth={1.85} />
            <span>
              {outOfStock ? copy.bestSellers.outOfStock : copy.bestSellers.addToCart}
            </span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
