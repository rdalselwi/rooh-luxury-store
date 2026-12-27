import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

export function BestSellersSection() {
  const {
    lang,
    copy,
    products,
    categories,
    activeCategory,
    setActiveCategory,
    showAllProducts,
    setShowAllProducts,
    searchQuery,
    setSearchQuery,
  } = useStore();

  const visibleProducts = useMemo(
    () => products.filter((p) => p.isVisible),
    [products],
  );

  const visibleCategories = useMemo(
    () => [...categories].filter((c) => c.isVisible).sort((a, b) => a.order - b.order),
    [categories],
  );

  const isFiltering =
    showAllProducts || activeCategory !== 'all' || searchQuery.trim().length > 0;

  const displayedProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let list = visibleProducts;
    if (q) {
      list = list.filter(
        (p) =>
          p.name.ar.toLowerCase().includes(q) ||
          p.name.en.toLowerCase().includes(q) ||
          p.subtitle.ar.toLowerCase().includes(q) ||
          p.subtitle.en.toLowerCase().includes(q) ||
          p.description.ar.toLowerCase().includes(q) ||
          p.description.en.toLowerCase().includes(q),
      );
    }

    if (activeCategory !== 'all') {
      if (activeCategory === 'exclusive') {
        list = list.filter((p) => p.isExclusive || p.category === 'exclusive');
      } else {
        list = list.filter((p) => p.category === activeCategory);
      }
    }

    if (!isFiltering) {
      const best = list.filter((p) => p.isBestSeller);
      return (best.length > 0 ? best : list).slice(0, 4);
    }

    return list;
  }, [visibleProducts, searchQuery, activeCategory, isFiltering]);

  const handleToggleViewAll = () => {
    if (showAllProducts && activeCategory === 'all' && !searchQuery) {
      setShowAllProducts(false);
    } else {
      setActiveCategory('all');
      setSearchQuery('');
      setShowAllProducts(true);
    }
  };

  return (
    <section
      id="best-sellers"
      className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 sm:pt-16 pb-20 scroll-mt-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gold-gradient tracking-tight">
            {isFiltering
              ? copy.bestSellers.fullCatalogTitle
              : copy.bestSellers.title}
          </h2>
          {searchQuery.trim() && (
            <div className="mt-2 inline-flex items-center gap-2 text-xs text-[#A3A3A3]">
              <span>
                {copy.bestSellers.searchResultsFor}:{' '}
                <strong className="text-[#F3D578]">&ldquo;{searchQuery}&rdquo;</strong>
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#161616] border border-[#D4AF37]/25 text-[#D4AF37] hover:border-[#D4AF37] transition cursor-pointer"
              >
                <X className="w-3 h-3" />
                <span>{copy.bestSellers.clearFilters}</span>
              </button>
            </div>
          )}
        </div>

        <button
          id="view-all-products-btn"
          type="button"
          onClick={handleToggleViewAll}
          className="group min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#D4AF37] hover:text-[#F3D578] transition-colors cursor-pointer"
        >
          <span>
            {showAllProducts && activeCategory === 'all' && !searchQuery
              ? copy.bestSellers.showFeatured
              : copy.bestSellers.viewAll}
          </span>
          <span className="block w-5 h-[1px] bg-[#D4AF37]/60 group-hover:w-8 group-hover:bg-[#F3D578] transition-all duration-300" />
        </button>
      </div>

      {/* Dynamic Category Filter Strip */}
      <AnimatePresence>
        {isFiltering && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="flex flex-wrap items-center gap-2.5 mb-8"
          >
            <button
              id="filter-cat-all"
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-gold-gradient text-[#090909] shadow-[0_0_20px_rgba(212,175,55,0.28)]'
                  : 'bg-[#121212] border border-[#D4AF37]/20 text-[#D4D4CE] hover:border-[#D4AF37]/55 hover:text-[#F3D578]'
              }`}
            >
              {copy.bestSellers.allCategory}
            </button>
            {visibleCategories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`filter-cat-${cat.id}`}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 cursor-pointer ${
                    active
                      ? 'bg-gold-gradient text-[#090909] shadow-[0_0_20px_rgba(212,175,55,0.28)]'
                      : 'bg-[#121212] border border-[#D4AF37]/20 text-[#D4D4CE] hover:border-[#D4AF37]/55 hover:text-[#F3D578]'
                  }`}
                >
                  {cat.name[lang]}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {displayedProducts.length > 0 ? (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {displayedProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-2xl bg-[#121212] border border-[#D4AF37]/20 p-12 text-center"
        >
          <Sparkles className="w-8 h-8 text-[#D4AF37]/70 mx-auto mb-3" strokeWidth={1.25} />
          <p className="text-[#D4D4CE] text-sm">{copy.bestSellers.noResults}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
              setShowAllProducts(false);
            }}
            className="mt-4 min-h-[44px] px-5 py-2 rounded-lg border border-[#D4AF37]/50 text-xs font-semibold text-[#F3D578] hover:bg-[#D4AF37]/10 transition cursor-pointer"
          >
            {copy.bestSellers.clearFilters}
          </button>
        </motion.div>
      )}

      {isFiltering && displayedProducts.length > 0 && (
        <div className="mt-8 text-center text-xs text-[#737373] tabular-nums">
          {lang === 'ar'
            ? `عرض ${displayedProducts.length} من أصل ${visibleProducts.length} تحفة فاخرة`
            : `Showing ${displayedProducts.length} of ${visibleProducts.length} curated luxury pieces`}
        </div>
      )}
    </section>
  );
}
