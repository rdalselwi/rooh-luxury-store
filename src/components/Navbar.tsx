import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Heart,
  LayoutDashboard,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/seedData';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

interface NavEntry {
  id: string;
  label: string;
  category?: string;
  targetId?: string;
}

export function Navbar() {
  const {
    lang,
    isRtl,
    toggleLanguage,
    copy,
    navigate,
    products,
    categories,
    settings,
    searchQuery,
    setSearchQuery,
    activeNav,
    setActiveNav,
    setActiveCategory,
    setShowAllProducts,
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsAccountOpen,
    setQuickViewProduct,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(mobileMenuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navItems = useMemo<NavEntry[]>(() => {
    const visibleCategories = [...categories]
      .filter((c) => c.isVisible)
      .sort((a, b) => a.order - b.order)
      .slice(0, 4);

    return [
      { id: 'home', label: copy.nav.home, targetId: 'hero' },
      { id: 'shop', label: copy.nav.shop, category: 'all', targetId: 'best-sellers' },
      ...visibleCategories.map((c) => ({
        id: c.id,
        label: c.name[lang],
        category: c.id,
        targetId: 'best-sellers',
      })),
      { id: 'contact', label: copy.nav.contact, targetId: 'contact' },
    ];
  }, [categories, copy.nav.contact, copy.nav.home, copy.nav.shop, lang]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.isVisible &&
          (p.name.ar.toLowerCase().includes(q) ||
            p.name.en.toLowerCase().includes(q) ||
            p.subtitle.ar.toLowerCase().includes(q) ||
            p.subtitle.en.toLowerCase().includes(q)),
      )
      .slice(0, 4);
  }, [products, searchQuery]);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavClick = (item: NavEntry) => {
    setActiveNav(item.id);
    setMobileMenuOpen(false);
    if (item.category) {
      setActiveCategory(item.category);
      if (item.id === 'shop' || item.category !== 'all') {
        setShowAllProducts(true);
      }
    } else if (item.id === 'home') {
      setActiveCategory('all');
      setShowAllProducts(false);
    }
    if (item.targetId) {
      scrollToSection(item.targetId);
    }
  };

  const handleShopNow = () => {
    setActiveNav('shop');
    setActiveCategory('all');
    scrollToSection('best-sellers');
  };

  const enBrandParts = settings.storeName.en.trim().split(/\s+/);
  const enMain = enBrandParts[0] || 'ROOH';
  const enSub = enBrandParts.slice(1).join(' ') || 'LUXURY STORE';

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 inset-x-0 z-40 pt-[env(safe-area-inset-top)] transition-all duration-500 ${
          scrolled
            ? 'glass-obsidian border-b border-[#D4AF37]/20 shadow-[0_8px_32px_rgba(0,0,0,0.55)]'
            : 'bg-gradient-to-b from-[#090909]/95 via-[#090909]/70 to-transparent border-b border-[#D4AF37]/10'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[76px] flex items-center justify-between gap-3">
          {/* Brand Logo (Right in RTL, Left in LTR) */}
          <button
            type="button"
            id="brand-logo-btn"
            onClick={() => handleNavClick(navItems[0])}
            className="flex items-center gap-3 shrink-0 group cursor-pointer focus:outline-none min-h-[44px]"
            aria-label="ROOH Luxury Store"
          >
            {settings.logoUrl ? (
              <img
                src={settings.logoUrl}
                alt={settings.storeName[lang]}
                className="h-9 w-auto object-contain"
              />
            ) : (
              <>
                <span className="text-[28px] leading-none font-bold text-gold-gradient tracking-tight group-hover:brightness-110 transition">
                  {settings.storeName.ar}
                </span>
                <span
                  className="h-7 w-[1px] bg-gradient-to-b from-transparent via-[#D4AF37]/75 to-transparent"
                  aria-hidden="true"
                />
                <span className="flex flex-col items-start leading-none text-left">
                  <span className="font-luxury-en text-[18px] tracking-[0.22em] text-[#E6C567] font-medium">
                    {enMain}
                  </span>
                  <span className="font-luxury-en text-[7.5px] tracking-[0.3em] text-[#A3A3A3] mt-1 uppercase">
                    {enSub}
                  </span>
                </span>
              </>
            )}
          </button>

          {/* Center Horizontal Links (Desktop) */}
          <nav
            aria-label="Main Navigation"
            className="hidden xl:flex items-center gap-5 2xl:gap-7"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              const isHighlighted = hoveredNav ? hoveredNav === item.id : isActive;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  onMouseEnter={() => setHoveredNav(item.id)}
                  className={`relative py-2 text-[13.5px] font-medium transition-colors duration-300 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-[#F3D578]'
                      : 'text-[#D4D4CE]/85 hover:text-[#F5F5F0]'
                  }`}
                >
                  {item.label}
                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-gold-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Left Utility Cluster (in RTL) */}
          <div className="flex items-center gap-1 sm:gap-2 lg:gap-2.5 shrink-0">
            {/* Rounded Dark Search Bar with Live Dropdown */}
            <div ref={searchBoxRef} className="relative hidden md:block">
              <div
                className={`flex items-center bg-[#141414]/90 rounded-lg border transition-all duration-300 ${
                  searchFocused
                    ? 'w-52 lg:w-60 border-[#D4AF37]/65 shadow-[0_0_20px_rgba(212,175,55,0.14)]'
                    : 'w-36 lg:w-44 border-[#D4AF37]/20 hover:border-[#D4AF37]/38'
                }`}
              >
                <input
                  id="navbar-search-input"
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchQuery.trim()) {
                      setSearchFocused(false);
                      setShowAllProducts(true);
                      scrollToSection('best-sellers');
                    }
                  }}
                  placeholder={copy.nav.searchPlaceholder}
                  className="w-full bg-transparent px-3 py-1.5 text-xs text-[#F5F5F0] placeholder:text-[#737373] focus:outline-none"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery('')}
                    className="px-2 text-[#A3A3A3] hover:text-[#F3D578] transition cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                ) : (
                  <Search
                    className="w-3.5 h-3.5 text-[#D4AF37]/80 mx-2.5 shrink-0"
                    strokeWidth={1.25}
                  />
                )}
              </div>

              {/* Instant Search Results Dropdown */}
              <AnimatePresence>
                {searchFocused && searchQuery.trim().length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full mt-2 inset-x-0 min-w-[280px] rounded-xl glass-panel border border-[#D4AF37]/30 shadow-[0_18px_45px_rgba(0,0,0,0.8)] overflow-hidden z-50"
                  >
                    {searchResults.length > 0 ? (
                      <div className="divide-y divide-[#D4AF37]/10">
                        {searchResults.map((product) => (
                          <button
                            key={product.id}
                            type="button"
                            onClick={() => {
                              setQuickViewProduct(product);
                              setSearchFocused(false);
                            }}
                            className="w-full flex items-center gap-3 p-2.5 hover:bg-[#D4AF37]/10 transition text-start cursor-pointer"
                          >
                            <div className="w-11 h-11 rounded-lg bg-[#090909] border border-[#D4AF37]/15 p-1 flex items-center justify-center shrink-0">
                              <img
                                src={product.image}
                                alt={product.name[lang]}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold text-[#F5F5F0] truncate">
                                {product.name[lang]}
                              </p>
                              <p className="text-[11px] text-[#D4AF37] font-medium mt-0.5 tabular-nums">
                                {formatPrice(product.price, lang, settings.currency)}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4 text-center text-xs text-[#A3A3A3]">
                        {copy.bestSellers.noResults}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist Heart Icon */}
            <button
              id="navbar-wishlist-btn"
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={copy.wishlist.title}
              className="relative min-h-[44px] min-w-[44px] flex items-center justify-center text-[#D4D4CE] hover:text-[#F3D578] transition-colors cursor-pointer"
            >
              <Heart
                className={`w-[19px] h-[19px] transition-colors ${
                  wishlist.length > 0 ? 'fill-[#D4AF37]/25 text-[#D4AF37]' : ''
                }`}
                strokeWidth={1.25}
              />
              <AnimatePresence>
                {wishlist.length > 0 && (
                  <motion.span
                    key={wishlist.length}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="absolute top-1.5 end-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#D4AF37] text-[#090909] text-[10px] font-bold flex items-center justify-center shadow-[0_0_10px_rgba(212,175,55,0.6)] tabular-nums"
                  >
                    {wishlist.length}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Shopping Cart Icon with Live Golden Badge */}
            <button
              id="navbar-cart-btn"
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={copy.cart.title}
              className="relative min-h-[44px] min-w-[44px] flex items-center justify-center text-[#D4D4CE] hover:text-[#F3D578] transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-[19px] h-[19px]" strokeWidth={1.25} />
              <AnimatePresence mode="popLayout">
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.45, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.45, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                    className="absolute top-1 end-1 min-w-[18px] h-[18px] px-1 rounded-full bg-gold-gradient text-[#090909] text-[10px] font-extrabold flex items-center justify-center shadow-[0_0_12px_rgba(212,175,55,0.65)] tabular-nums"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* User Account / Salon Icon */}
            <button
              id="navbar-account-btn"
              type="button"
              onClick={() => setIsAccountOpen(true)}
              aria-label={copy.account.title}
              className="hidden sm:flex min-h-[44px] min-w-[44px] items-center justify-center text-[#D4D4CE] hover:text-[#F3D578] transition-colors cursor-pointer"
            >
              <User className="w-[19px] h-[19px]" strokeWidth={1.25} />
            </button>

            {/* Direct Admin Dashboard Icon Button */}
            <button
              id="navbar-admin-btn"
              type="button"
              onClick={() => navigate('admin')}
              title={copy.nav.adminPanel}
              aria-label={copy.nav.adminPanel}
              className="hidden sm:flex min-h-[44px] min-w-[44px] items-center justify-center text-[#D4AF37]/80 hover:text-[#F3D578] transition-colors cursor-pointer"
            >
              <LayoutDashboard className="w-[18px] h-[18px]" strokeWidth={1.3} />
            </button>

            {/* EN / AR Language Switcher */}
            <button
              id="navbar-lang-toggle"
              type="button"
              onClick={toggleLanguage}
              className="min-h-[44px] px-2 text-xs font-semibold tracking-wider text-[#D4D4CE] hover:text-[#F3D578] transition-colors cursor-pointer font-luxury-en"
              aria-label="Switch Language"
            >
              {copy.nav.langToggle}
            </button>

            {/* Outlined Pill CTA: تسوق الآن */}
            <motion.button
              id="navbar-shop-now-btn"
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleShopNow}
              className="hidden sm:inline-flex items-center justify-center min-h-[38px] px-4 py-1.5 rounded-lg border border-[#D4AF37]/60 text-[#F3D578] text-xs font-semibold hover:bg-[#D4AF37]/12 hover:border-[#F3D578] hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              {copy.nav.shopNow}
            </motion.button>

            {/* Mobile Hamburger Button */}
            <button
              id="navbar-mobile-menu-btn"
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="xl:hidden min-h-[44px] min-w-[44px] flex items-center justify-center text-[#D4D4CE] hover:text-[#F3D578] transition cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 xl:hidden"
            />
            <motion.aside
              initial={{ x: isRtl ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '100%' : '-100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={`fixed top-0 bottom-0 ${
                isRtl ? 'right-0 border-l' : 'left-0 border-r'
              } w-[300px] max-w-[85vw] bg-[#0D0D0D] border-[#D4AF37]/25 z-50 p-6 pt-[calc(1.5rem+env(safe-area-inset-top))] pb-[calc(1.5rem+env(safe-area-inset-bottom))] flex flex-col xl:hidden`}
            >
              <div className="flex items-center justify-between pb-5 border-b border-[#D4AF37]/15">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl font-bold text-gold-gradient">
                    {settings.storeName.ar}
                  </span>
                  <span className="h-5 w-px bg-[#D4AF37]/40" />
                  <span className="font-luxury-en text-sm tracking-[0.2em] text-[#E6C567]">
                    {enMain}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#A3A3A3] hover:text-[#F3D578] hover:bg-white/5 transition cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.4} />
                </button>
              </div>

              {/* Mobile Search (16px font-size to prevent iOS Safari zoom) */}
              <div className="mt-5 flex items-center bg-[#151515] rounded-xl border border-[#D4AF37]/25 px-3">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setMobileMenuOpen(false);
                      setShowAllProducts(true);
                      scrollToSection('best-sellers');
                    }
                  }}
                  placeholder={copy.nav.searchPlaceholder}
                  className="w-full bg-transparent py-3 text-base text-[#F5F5F0] placeholder:text-[#737373] focus:outline-none"
                />
                <Search className="w-4 h-4 text-[#D4AF37]/80 shrink-0" strokeWidth={1.25} />
              </div>

              <nav className="mt-5 flex flex-col gap-1 flex-1 overflow-y-auto">
                {navItems.map((item) => {
                  const active = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className={`w-full min-h-[44px] text-start px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#D4AF37]/14 text-[#F3D578] border border-[#D4AF37]/30'
                          : 'text-[#D4D4CE] hover:bg-white/5 hover:text-[#F5F5F0]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              <div className="pt-4 border-t border-[#D4AF37]/15 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate('admin');
                  }}
                  className="w-full min-h-[44px] rounded-xl bg-[#D4AF37]/14 border border-[#D4AF37]/40 text-xs font-bold text-[#F3D578] hover:bg-[#D4AF37]/22 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LayoutDashboard className="w-4 h-4" strokeWidth={1.4} />
                  <span>{copy.account.openAdmin}</span>
                </button>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsAccountOpen(true);
                    }}
                    className="flex-1 min-h-[44px] rounded-xl border border-[#D4AF37]/25 text-xs text-[#F5F5F0] hover:border-[#D4AF37] transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <User className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.25} />
                    <span>{copy.account.title}</span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleLanguage}
                    className="min-h-[44px] px-4 rounded-xl bg-[#161616] border border-[#D4AF37]/30 text-xs font-bold text-[#F3D578] font-luxury-en cursor-pointer"
                  >
                    {copy.nav.langToggle}
                  </button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
