import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  createDefaultSnapshot,
  INITIAL_CART_IDS,
  UI_COPY,
} from '../data/seedData';
import {
  storageService,
  validateSnapshot,
  type PersistedCartEntry,
} from '../services/storageService';
import type {
  CartItem,
  Category,
  CategoryId,
  HeroSlide,
  Language,
  Order,
  OrderCustomer,
  OrderStatus,
  Product,
  StoreSettings,
  StoreSnapshot,
  ToastMessage,
  TrustItem,
} from '../types/store';

export type AppRoute = 'storefront' | 'admin';

interface StoreContextValue {
  // Routing between Storefront (/) and Admin (/admin)
  route: AppRoute;
  navigate: (nextRoute: AppRoute) => void;

  // Localization
  lang: Language;
  isRtl: boolean;
  toggleLanguage: () => void;
  copy: (typeof UI_COPY)['ar'];

  // Shared Reactive Store State (Synced between Storefront & Admin via localStorage)
  products: Product[];
  categories: Category[];
  orders: Order[];
  heroSlides: HeroSlide[];
  trustItems: TrustItem[];
  settings: StoreSettings;

  // Products CRUD
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'salesCount' | 'reviewsCount'>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  duplicateProduct: (id: string) => void;
  adjustProductStock: (id: string, delta: number) => void;
  toggleProductVisibility: (id: string) => void;
  toggleProductBestSeller: (id: string) => void;

  // Categories CRUD
  addCategory: (name: { ar: string; en: string }) => Category;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  reorderCategory: (id: string, direction: 'up' | 'down') => void;

  // Orders Management
  createOrderFromCheckout: (customer: OrderCustomer, notes?: string) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  // Hero Slides & Trust Strip Management
  addHeroSlide: (slide: Omit<HeroSlide, 'id' | 'order'>) => HeroSlide;
  updateHeroSlide: (id: string, updates: Partial<HeroSlide>) => void;
  deleteHeroSlide: (id: string) => void;
  reorderHeroSlide: (id: string, direction: 'up' | 'down') => void;
  updateTrustItem: (id: string, updates: Partial<TrustItem>) => void;

  // Settings & Backup
  updateSettings: (updates: Partial<StoreSettings>) => void;
  getSnapshot: () => StoreSnapshot;
  importSnapshot: (jsonText: string) => { ok: boolean; error?: string };
  resetAllData: () => void;

  // Storefront UI & Filtering
  activeCategory: CategoryId;
  setActiveCategory: (category: CategoryId) => void;
  showAllProducts: boolean;
  setShowAllProducts: (val: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeNav: string;
  setActiveNav: (id: string) => void;

  // Cart & Wishlist
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartShippingFee: number;
  cartTaxAmount: number;
  cartTotal: number;
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;

  wishlist: string[];
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;

  // Storefront Modals & Drawers
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isAccountOpen: boolean;
  setIsAccountOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;

  // Global Toasts (with Undo support)
  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function resolveInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return 'storefront';
  return window.location.pathname.startsWith('/admin') ? 'admin' : 'storefront';
}

function loadInitialSnapshot(): StoreSnapshot {
  const saved = storageService.loadSnapshot();
  if (saved) return saved;
  return createDefaultSnapshot();
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(resolveInitialRoute);
  const [lang, setLang] = useState<Language>('ar');

  const initialSnapshot = useMemo(() => loadInitialSnapshot(), []);
  const [products, setProducts] = useState<Product[]>(initialSnapshot.products);
  const [categories, setCategories] = useState<Category[]>(initialSnapshot.categories);
  const [orders, setOrders] = useState<Order[]>(initialSnapshot.orders);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(initialSnapshot.heroSlides);
  const [trustItems, setTrustItems] = useState<TrustItem[]>(initialSnapshot.trustItems);
  const [settings, setSettings] = useState<StoreSettings>(initialSnapshot.settings);

  const [cartEntries, setCartEntries] = useState<PersistedCartEntry[]>(() => {
    const saved = storageService.loadCart();
    return saved ?? INITIAL_CART_IDS;
  });
  const [wishlist, setWishlist] = useState<string[]>(() => storageService.loadWishlist());

  // Storefront UI states
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNav, setActiveNav] = useState('home');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const isRtl = lang === 'ar';
  const copy = UI_COPY[lang];

  // Sync URL navigation cleanly with browser history
  const navigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const targetPath = nextRoute === 'admin' ? '/admin' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ route: nextRoute }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(window.location.pathname.startsWith('/admin') ? 'admin' : 'storefront');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync RTL/LTR document attributes and title
  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    if (route === 'admin') {
      document.title =
        lang === 'ar'
          ? `لوحة التحكم | ${settings.storeName.ar} — ROOH ADMIN`
          : `Admin Dashboard | ${settings.storeName.en}`;
    } else {
      document.title =
        lang === 'ar'
          ? `${settings.storeName.ar} | ${settings.storeName.en} — المجموعة الملكية الحصرية`
          : `${settings.storeName.en} | ${settings.storeName.ar} — The Exclusive Royal Collection`;
    }
  }, [isRtl, lang, route, settings.storeName]);

  // Persist snapshot to localStorage whenever reactive store data changes
  useEffect(() => {
    const snapshot: StoreSnapshot = {
      version: 2,
      updatedAt: new Date().toISOString(),
      products,
      categories,
      orders,
      heroSlides,
      trustItems,
      settings,
    };
    storageService.saveSnapshot(snapshot);
  }, [products, categories, orders, heroSlides, trustItems, settings]);

  useEffect(() => {
    storageService.saveCart(cartEntries);
  }, [cartEntries]);

  useEffect(() => {
    storageService.saveWishlist(wishlist);
  }, [wishlist]);

  // Listen to cross-tab storage updates so multi-tab admin <-> storefront stays synced live
  useEffect(() => {
    const onStorage = () => {
      const latest = storageService.loadSnapshot();
      if (!latest) return;
      setProducts(latest.products);
      setCategories(latest.categories);
      setOrders(latest.orders);
      setHeroSlides(latest.heroSlides);
      setTrustItems(latest.trustItems);
      setSettings(latest.settings);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Toast helpers
  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
      const duration = toast.actionLabel ? 6500 : 3400;
      window.setTimeout(() => {
        dismissToast(id);
      }, duration);
    },
    [dismissToast],
  );

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  // Derived hydrated cart items (always reflects live prices, names, and product deletions!)
  const cart = useMemo<CartItem[]>(() => {
    return cartEntries
      .map((entry) => {
        const product = products.find((p) => p.id === entry.productId && p.isVisible);
        if (!product) return null;
        return { product, quantity: entry.quantity };
      })
      .filter((item): item is CartItem => item !== null);
  }, [cartEntries, products]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart],
  );

  const cartShippingFee = useMemo(() => {
    if (cartSubtotal === 0) return 0;
    if (settings.freeShippingThreshold > 0 && cartSubtotal >= settings.freeShippingThreshold) {
      return 0;
    }
    return settings.shippingFee;
  }, [cartSubtotal, settings.freeShippingThreshold, settings.shippingFee]);

  const cartTaxAmount = useMemo(() => {
    if (!settings.taxEnabled || cartSubtotal === 0) return 0;
    return Math.round((cartSubtotal * settings.taxRate) / 100);
  }, [cartSubtotal, settings.taxEnabled, settings.taxRate]);

  const cartTotal = cartSubtotal + cartShippingFee + cartTaxAmount;

  // Cart & Wishlist mutations
  const addToCart = useCallback(
    (product: Product, qty = 1) => {
      if (product.stock <= 0) {
        pushToast({
          title: lang === 'ar' ? 'المنتج غير متوفر حالياً' : 'Currently out of stock',
          subtitle: product.name[lang],
          variant: 'rose',
        });
        return;
      }
      setCartEntries((prev) => {
        const existing = prev.find((item) => item.productId === product.id);
        if (existing) {
          return prev.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: Math.min(product.stock, item.quantity + qty) }
              : item,
          );
        }
        return [...prev, { productId: product.id, quantity: Math.min(product.stock, qty) }];
      });
      pushToast({
        title: UI_COPY[lang].cart.addedToast,
        subtitle: product.name[lang],
        variant: 'gold',
      });
    },
    [lang, pushToast],
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      const target = products.find((p) => p.id === productId);
      setCartEntries((prev) => prev.filter((item) => item.productId !== productId));
      if (target) {
        pushToast({
          title: UI_COPY[lang].cart.removedToast,
          subtitle: target.name[lang],
        });
      }
    },
    [lang, products, pushToast],
  );

  const updateQuantity = useCallback(
    (productId: string, delta: number) => {
      const prod = products.find((p) => p.id === productId);
      const maxStock = prod ? Math.max(1, prod.stock) : 99;
      setCartEntries((prev) =>
        prev
          .map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(maxStock, item.quantity + delta) }
              : item,
          )
          .filter((item) => item.quantity > 0),
      );
    },
    [products],
  );

  const clearCart = useCallback(() => {
    setCartEntries([]);
  }, []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          pushToast({
            title: UI_COPY[lang].wishlist.removedToast,
            subtitle: product.name[lang],
          });
          return prev.filter((id) => id !== product.id);
        }
        pushToast({
          title: UI_COPY[lang].wishlist.addedToast,
          subtitle: product.name[lang],
        });
        return [...prev, product.id];
      });
    },
    [lang, pushToast],
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  // Products CRUD
  const addProduct = useCallback(
    (input: Omit<Product, 'id' | 'createdAt' | 'salesCount' | 'reviewsCount'>): Product => {
      const newProduct: Product = {
        ...input,
        id: `prod-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
        salesCount: 0,
        reviewsCount: 1,
      };
      setProducts((prev) => [newProduct, ...prev]);
      pushToast({
        title: lang === 'ar' ? 'تمت إضافة المنتج بنجاح' : 'Product Added',
        subtitle: newProduct.name[lang],
        variant: 'emerald',
      });
      return newProduct;
    },
    [lang, pushToast],
  );

  const updateProduct = useCallback(
    (id: string, updates: Partial<Product>) => {
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...updates } : p)),
      );
      pushToast({
        title: lang === 'ar' ? 'تم تحديث بيانات المنتج' : 'Product Updated',
        subtitle: updates.name ? updates.name[lang] : undefined,
        variant: 'emerald',
      });
    },
    [lang, pushToast],
  );

  const deleteProduct = useCallback(
    (id: string) => {
      const targetIndex = products.findIndex((p) => p.id === id);
      if (targetIndex === -1) return;
      const removed = products[targetIndex];

      setProducts((prev) => prev.filter((p) => p.id !== id));
      setCartEntries((prev) => prev.filter((c) => c.productId !== id));
      setWishlist((prev) => prev.filter((w) => w !== id));

      pushToast({
        title: lang === 'ar' ? 'تم حذف المنتج' : 'Product Deleted',
        subtitle: removed.name[lang],
        variant: 'rose',
        actionLabel: lang === 'ar' ? 'تراجع' : 'Undo',
        onAction: () => {
          setProducts((prev) => {
            if (prev.some((p) => p.id === removed.id)) return prev;
            const copyList = [...prev];
            copyList.splice(Math.min(targetIndex, copyList.length), 0, removed);
            return copyList;
          });
        },
      });
    },
    [lang, products, pushToast],
  );

  const duplicateProduct = useCallback(
    (id: string) => {
      const source = products.find((p) => p.id === id);
      if (!source) return;
      const cloned: Product = {
        ...source,
        id: `prod-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sku: `${source.sku}-COPY`,
        name: {
          ar: `${source.name.ar} (نسخة)`,
          en: `${source.name.en} (Copy)`,
        },
        createdAt: new Date().toISOString(),
        salesCount: 0,
      };
      setProducts((prev) => [cloned, ...prev]);
      pushToast({
        title: lang === 'ar' ? 'تم نسخ المنتج' : 'Product Duplicated',
        subtitle: cloned.name[lang],
        variant: 'gold',
      });
    },
    [lang, products, pushToast],
  );

  const adjustProductStock = useCallback((id: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p,
      ),
    );
  }, []);

  const toggleProductVisibility = useCallback(
    (id: string) => {
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, isVisible: !p.isVisible } : p)),
      );
      pushToast({
        title: lang === 'ar' ? 'تم تحديث حالة الظهور' : 'Visibility Updated',
        variant: 'gold',
      });
    },
    [lang, pushToast],
  );

  const toggleProductBestSeller = useCallback(
    (id: string) => {
      setProducts((prev) =>
        prev.map((p) => {
          if (p.id !== id) return p;
          const next = !p.isBestSeller;
          const badges = next
            ? Array.from(new Set([...p.badges, 'bestseller' as const]))
            : p.badges.filter((b) => b !== 'bestseller');
          return { ...p, isBestSeller: next, badges };
        }),
      );
    },
    [],
  );

  // Categories CRUD
  const addCategory = useCallback(
    (name: { ar: string; en: string }): Category => {
      const slugBase = name.en
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const id = slugBase || `cat-${Date.now()}`;
      const uniqueId = categories.some((c) => c.id === id) ? `${id}-${Date.now().toString().slice(-3)}` : id;
      const created: Category = {
        id: uniqueId,
        name,
        isVisible: true,
        order: categories.length + 1,
      };
      setCategories((prev) => [...prev, created]);
      pushToast({
        title: lang === 'ar' ? 'تم إنشاء القسم بنجاح' : 'Category Created',
        subtitle: created.name[lang],
        variant: 'emerald',
      });
      return created;
    },
    [categories, lang, pushToast],
  );

  const updateCategory = useCallback((id: string, updates: Partial<Category>) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    );
  }, []);

  const deleteCategory = useCallback(
    (id: string) => {
      setCategories((prev) => prev.filter((c) => c.id !== id));
      pushToast({
        title: lang === 'ar' ? 'تم حذف القسم' : 'Category Deleted',
        variant: 'rose',
      });
    },
    [lang, pushToast],
  );

  const reorderCategory = useCallback((id: string, direction: 'up' | 'down') => {
    setCategories((prev) => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const idx = sorted.findIndex((c) => c.id === id);
      if (idx === -1) return prev;
      const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= sorted.length) return prev;
      const temp = sorted[idx];
      sorted[idx] = sorted[swapIdx];
      sorted[swapIdx] = temp;
      return sorted.map((c, i) => ({ ...c, order: i + 1 }));
    });
  }, []);

  // Orders Management (Synced live from Storefront Checkout!)
  const createOrderFromCheckout = useCallback(
    (customer: OrderCustomer, notes?: string): Order => {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const newOrder: Order = {
        id: `ord-${Date.now()}`,
        orderNumber: `ROOH-2026-${randomNum}`,
        createdAt: new Date().toISOString(),
        status: 'new',
        paymentMethod: { ar: 'Apple Pay — مدى', en: 'Apple Pay — Mada' },
        paymentStatus: 'paid',
        customer,
        items: cart.map(({ product, quantity }) => ({
          productId: product.id,
          sku: product.sku,
          name: product.name,
          image: product.image,
          price: product.price,
          quantity,
        })),
        subtotal: cartSubtotal,
        shippingFee: cartShippingFee,
        taxAmount: cartTaxAmount,
        total: cartTotal,
        notes,
      };

      // Deduct stock & increment salesCount live!
      setProducts((prev) =>
        prev.map((p) => {
          const ordered = cart.find((c) => c.product.id === p.id);
          if (!ordered) return p;
          return {
            ...p,
            stock: Math.max(0, p.stock - ordered.quantity),
            salesCount: p.salesCount + ordered.quantity,
          };
        }),
      );

      setOrders((prev) => [newOrder, ...prev]);
      setCartEntries([]);
      return newOrder;
    },
    [cart, cartSubtotal, cartShippingFee, cartTaxAmount, cartTotal],
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                status,
                paymentStatus:
                  status === 'cancelled'
                    ? 'refunded'
                    : status === 'completed'
                      ? 'paid'
                      : o.paymentStatus,
              }
            : o,
        ),
      );
      pushToast({
        title: lang === 'ar' ? 'تم تحديث حالة الطلب' : 'Order Status Updated',
        variant: 'emerald',
      });
    },
    [lang, pushToast],
  );

  // Hero Slides & Trust Strip Management
  const addHeroSlide = useCallback(
    (slide: Omit<HeroSlide, 'id' | 'order'>): HeroSlide => {
      const created: HeroSlide = {
        ...slide,
        id: `slide-${Date.now()}`,
        order: heroSlides.length + 1,
      };
      setHeroSlides((prev) => [...prev, created]);
      pushToast({
        title: lang === 'ar' ? 'تمت إضافة شريحة بنر جديدة' : 'Hero Slide Added',
        subtitle: created.headline[lang],
        variant: 'emerald',
      });
      return created;
    },
    [heroSlides.length, lang, pushToast],
  );

  const updateHeroSlide = useCallback(
    (id: string, updates: Partial<HeroSlide>) => {
      setHeroSlides((prev) =>
        prev.map((s) => (s.id === id ? { ...s, ...updates } : s)),
      );
      pushToast({
        title: lang === 'ar' ? 'تم حفظ تعديلات البنر' : 'Hero Slide Updated',
        variant: 'emerald',
      });
    },
    [lang, pushToast],
  );

  const deleteHeroSlide = useCallback(
    (id: string) => {
      setHeroSlides((prev) => prev.filter((s) => s.id !== id));
      pushToast({
        title: lang === 'ar' ? 'تم حذف الشريحة' : 'Hero Slide Deleted',
        variant: 'rose',
      });
    },
    [lang, pushToast],
  );

  const reorderHeroSlide = useCallback((id: string, direction: 'up' | 'down') => {
    setHeroSlides((prev) => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const idx = sorted.findIndex((s) => s.id === id);
      if (idx === -1) return prev;
      const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= sorted.length) return prev;
      const temp = sorted[idx];
      sorted[idx] = sorted[swapIdx];
      sorted[swapIdx] = temp;
      return sorted.map((s, i) => ({ ...s, order: i + 1 }));
    });
  }, []);

  const updateTrustItem = useCallback((id: string, updates: Partial<TrustItem>) => {
    setTrustItems((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    );
  }, []);

  // Settings & Data Backup
  const updateSettings = useCallback(
    (updates: Partial<StoreSettings>) => {
      setSettings((prev) => ({ ...prev, ...updates }));
      pushToast({
        title: lang === 'ar' ? 'تم حفظ إعدادات المتجر' : 'Store Settings Saved',
        variant: 'emerald',
      });
    },
    [lang, pushToast],
  );

  const getSnapshot = useCallback(
    (): StoreSnapshot => ({
      version: 2,
      updatedAt: new Date().toISOString(),
      products,
      categories,
      orders,
      heroSlides,
      trustItems,
      settings,
    }),
    [products, categories, orders, heroSlides, trustItems, settings],
  );

  const importSnapshot = useCallback(
    (jsonText: string): { ok: boolean; error?: string } => {
      try {
        const parsed: unknown = JSON.parse(jsonText);
        if (!validateSnapshot(parsed)) {
          return {
            ok: false,
            error:
              lang === 'ar'
                ? 'ملف النسخة الاحتياطية غير صالح أو ينقصه حقول أساسية.'
                : 'Invalid backup snapshot structure.',
          };
        }
        setProducts(parsed.products);
        setCategories(parsed.categories);
        setOrders(parsed.orders);
        setHeroSlides(parsed.heroSlides);
        setTrustItems(parsed.trustItems);
        setSettings(parsed.settings);
        pushToast({
          title: lang === 'ar' ? 'تم استيراد البيانات بنجاح' : 'Data Snapshot Imported',
          variant: 'emerald',
        });
        return { ok: true };
      } catch {
        return {
          ok: false,
          error:
            lang === 'ar'
              ? 'تعذر قراءة ملف JSON. تأكد من سلامة التنسيق.'
              : 'Failed to parse JSON file.',
        };
      }
    },
    [lang, pushToast],
  );

  const resetAllData = useCallback(() => {
    const fresh = createDefaultSnapshot();
    storageService.clearSnapshot();
    setProducts(fresh.products);
    setCategories(fresh.categories);
    setOrders(fresh.orders);
    setHeroSlides(fresh.heroSlides);
    setTrustItems(fresh.trustItems);
    setSettings(fresh.settings);
    setCartEntries(INITIAL_CART_IDS);
    setWishlist([]);
    pushToast({
      title: lang === 'ar' ? 'تمت إعادة تعيين البيانات الافتراضية' : 'Store Reset to Defaults',
      variant: 'gold',
    });
  }, [lang, pushToast]);

  const value = useMemo<StoreContextValue>(
    () => ({
      route,
      navigate,
      lang,
      isRtl,
      toggleLanguage,
      copy,
      products,
      categories,
      orders,
      heroSlides,
      trustItems,
      settings,
      addProduct,
      updateProduct,
      deleteProduct,
      duplicateProduct,
      adjustProductStock,
      toggleProductVisibility,
      toggleProductBestSeller,
      addCategory,
      updateCategory,
      deleteCategory,
      reorderCategory,
      createOrderFromCheckout,
      updateOrderStatus,
      addHeroSlide,
      updateHeroSlide,
      deleteHeroSlide,
      reorderHeroSlide,
      updateTrustItem,
      updateSettings,
      getSnapshot,
      importSnapshot,
      resetAllData,
      activeCategory,
      setActiveCategory,
      showAllProducts,
      setShowAllProducts,
      searchQuery,
      setSearchQuery,
      activeNav,
      setActiveNav,
      cart,
      cartCount,
      cartSubtotal,
      cartShippingFee,
      cartTaxAmount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      wishlist,
      toggleWishlist,
      isWishlisted,
      isCartOpen,
      setIsCartOpen,
      isWishlistOpen,
      setIsWishlistOpen,
      isAccountOpen,
      setIsAccountOpen,
      quickViewProduct,
      setQuickViewProduct,
      toasts,
      pushToast,
      dismissToast,
    }),
    [
      route,
      navigate,
      lang,
      isRtl,
      toggleLanguage,
      copy,
      products,
      categories,
      orders,
      heroSlides,
      trustItems,
      settings,
      addProduct,
      updateProduct,
      deleteProduct,
      duplicateProduct,
      adjustProductStock,
      toggleProductVisibility,
      toggleProductBestSeller,
      addCategory,
      updateCategory,
      deleteCategory,
      reorderCategory,
      createOrderFromCheckout,
      updateOrderStatus,
      addHeroSlide,
      updateHeroSlide,
      deleteHeroSlide,
      reorderHeroSlide,
      updateTrustItem,
      updateSettings,
      getSnapshot,
      importSnapshot,
      resetAllData,
      activeCategory,
      showAllProducts,
      searchQuery,
      activeNav,
      cart,
      cartCount,
      cartSubtotal,
      cartShippingFee,
      cartTaxAmount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      wishlist,
      toggleWishlist,
      isWishlisted,
      isCartOpen,
      isWishlistOpen,
      isAccountOpen,
      quickViewProduct,
      toasts,
      pushToast,
      dismissToast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
