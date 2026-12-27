import { useEffect, useState } from 'react';
import { ExternalLink, Menu, ShieldCheck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { authService, type AdminSession } from '../../services/authService';
import { AdminLogin } from './AdminLogin';
import { AdminSidebar, type AdminTabId } from './AdminSidebar';
import { CategoriesCustomersPanel } from './CategoriesCustomersPanel';
import { DashboardOverview } from './DashboardOverview';
import { HeroSlidesManager } from './HeroSlidesManager';
import { MobileBottomNav } from './MobileBottomNav';
import { OrdersManager } from './OrdersManager';
import { ProductsManager } from './ProductsManager';
import { SettingsPanel } from './SettingsPanel';

const TAB_TITLES: Record<AdminTabId, { ar: string; en: string }> = {
  overview: { ar: 'لوحة الإحصائيات', en: 'Analytics Overview' },
  products: { ar: 'إدارة المنتجات', en: 'Products Management' },
  orders: { ar: 'إدارة الطلبات', en: 'Orders Management' },
  banners: { ar: 'إدارة الواجهة والبنرات', en: 'Hero Slider & Storefront Content' },
  categories: { ar: 'الأقسام والعملاء', en: 'Categories & VIP Customers' },
  settings: { ar: 'إعدادات المتجر والنسخ الاحتياطي', en: 'Store Settings & Backups' },
};

export function AdminLayout() {
  const { lang, isRtl, toggleLanguage, navigate } = useStore();
  const [session, setSession] = useState<AdminSession | null>(() =>
    authService.getSession(),
  );
  const [activeTab, setActiveTab] = useState<AdminTabId>('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!session) {
    return <AdminLogin onSuccess={setSession} />;
  }

  const handleLogout = () => {
    authService.logout();
    setSession(null);
  };

  const mainOffsetClass = isRtl
    ? sidebarCollapsed
      ? 'lg:pr-[84px]'
      : 'lg:pr-[260px]'
    : sidebarCollapsed
      ? 'lg:pl-[84px]'
      : 'lg:pl-[260px]';

  return (
    <div className="min-h-[100dvh] bg-[#090909] text-[#F5F5F0]">
      <AdminSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileDrawerOpen}
        onCloseMobile={() => setMobileDrawerOpen(false)}
        onLogout={handleLogout}
      />

      <div
        className={`min-h-[100dvh] flex flex-col transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${mainOffsetClass}`}
      >
        {/* Sticky Top Utility Bar */}
        <header className="no-print sticky top-0 z-20 glass-obsidian border-b border-[#D4AF37]/16 pt-[env(safe-area-inset-top)]">
          <div className="h-[72px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                id="admin-mobile-drawer-btn"
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden min-w-[44px] min-h-[44px] rounded-xl bg-[#141414] border border-[#D4AF37]/25 flex items-center justify-center text-[#F3D578] cursor-pointer"
              >
                <Menu className="w-5 h-5" strokeWidth={1.45} />
              </button>

              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-bold text-gold-gradient truncate">
                  {TAB_TITLES[activeTab][lang]}
                </h1>
                <p className="hidden sm:flex items-center gap-1.5 text-[11px] text-[#8E8E8E]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>
                    {lang === 'ar'
                      ? 'متصل بمزامنة فورية مع واجهة المتجر'
                      : 'Live reactive sync active with storefront'}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('storefront')}
                className="min-h-[40px] px-3 rounded-xl border border-[#D4AF37]/30 bg-[#141414] text-xs font-semibold text-[#F3D578] hover:bg-[#D4AF37]/12 transition inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span className="hidden sm:inline">
                  {lang === 'ar' ? 'المتجر' : 'Storefront'}
                </span>
              </button>

              <button
                id="admin-lang-toggle"
                type="button"
                onClick={toggleLanguage}
                className="min-h-[40px] min-w-[44px] px-2.5 rounded-xl bg-[#141414] border border-[#D4AF37]/25 text-xs font-bold text-[#F3D578] font-luxury-en hover:border-[#D4AF37]/60 transition cursor-pointer"
              >
                {lang === 'ar' ? 'EN' : 'AR'}
              </button>

              <div className="hidden md:flex items-center gap-2.5 ps-2 border-s border-[#D4AF37]/15">
                <div className="w-9 h-9 rounded-xl bg-gold-gradient text-[#090909] font-extrabold text-xs flex items-center justify-center font-luxury-en">
                  RA
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-[#F5F5F0]">{session.name}</p>
                  <p className="text-[10px] text-[#8E8E8E]">{session.email}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Active Module Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 pb-28 lg:pb-10 max-w-[1440px] w-full mx-auto">
          {activeTab === 'overview' && (
            <DashboardOverview onNavigateTab={setActiveTab} />
          )}
          {activeTab === 'products' && <ProductsManager />}
          {activeTab === 'orders' && <OrdersManager />}
          {activeTab === 'banners' && <HeroSlidesManager />}
          {activeTab === 'categories' && <CategoriesCustomersPanel />}
          {activeTab === 'settings' && <SettingsPanel />}
        </main>
      </div>

      <MobileBottomNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenMore={() => setMobileDrawerOpen(true)}
      />
    </div>
  );
}
