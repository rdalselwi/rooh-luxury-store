import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderTree,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';

export type AdminTabId =
  | 'overview'
  | 'products'
  | 'orders'
  | 'banners'
  | 'categories'
  | 'settings';

interface AdminSidebarProps {
  activeTab: AdminTabId;
  onSelectTab: (tab: AdminTabId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onLogout: () => void;
}

export function AdminSidebar({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onLogout,
}: AdminSidebarProps) {
  const { lang, isRtl, navigate, products, orders } = useStore();
  useBodyScrollLock(mobileOpen);

  const newOrdersCount = orders.filter((o) => o.status === 'new').length;
  const lowStockCount = products.filter((p) => p.stock <= 5).length;

  const navItems: {
    id: AdminTabId;
    labelAr: string;
    labelEn: string;
    Icon: typeof LayoutDashboard;
    badge?: number;
    badgeTone?: 'gold' | 'amber';
  }[] = [
    { id: 'overview', labelAr: 'لوحة الإحصائيات', labelEn: 'Analytics Overview', Icon: LayoutDashboard },
    {
      id: 'products',
      labelAr: 'إدارة المنتجات',
      labelEn: 'Products CRUD',
      Icon: Package,
      badge: lowStockCount > 0 ? lowStockCount : undefined,
      badgeTone: 'amber',
    },
    {
      id: 'orders',
      labelAr: 'إدارة الطلبات',
      labelEn: 'Orders',
      Icon: ShoppingBag,
      badge: newOrdersCount > 0 ? newOrdersCount : undefined,
      badgeTone: 'gold',
    },
    { id: 'banners', labelAr: 'الواجهة والبنرات', labelEn: 'Hero & Content', Icon: ImageIcon },
    { id: 'categories', labelAr: 'الأقسام والعملاء', labelEn: 'Categories & VIPs', Icon: FolderTree },
    { id: 'settings', labelAr: 'إعدادات المتجر', labelEn: 'Store Settings', Icon: Settings },
  ];

  const renderLinks = (isCollapsed: boolean, onAfterSelect?: () => void) => (
    <div className="flex flex-col h-full">
      {/* Brand Header */}
      <div
        className={`h-[72px] px-4 border-b border-[#D4AF37]/15 flex items-center ${
          isCollapsed ? 'justify-center' : 'justify-between'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            onSelectTab('overview');
            onAfterSelect?.();
          }}
          className="flex items-center gap-2.5 cursor-pointer focus:outline-none overflow-hidden"
        >
          <span className="text-2xl font-bold text-gold-gradient shrink-0">رُوح</span>
          {!isCollapsed && (
            <>
              <span className="h-6 w-px bg-[#D4AF37]/40 shrink-0" />
              <span className="flex flex-col items-start leading-none text-left">
                <span className="font-luxury-en text-sm tracking-[0.2em] text-[#E6C567] font-semibold">
                  ROOH ADMIN
                </span>
                <span className="text-[9px] text-[#8E8E8E] mt-1">
                  {lang === 'ar' ? 'الإدارة التنفيذية' : 'Executive Suite'}
                </span>
              </span>
            </>
          )}
        </button>

        {onAfterSelect ? (
          <button
            type="button"
            onClick={onAfterSelect}
            aria-label="Close drawer"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#A3A3A3] hover:text-[#F3D578] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.4} />
          </button>
        ) : (
          !isCollapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse sidebar"
              className="w-8 h-8 rounded-lg border border-[#D4AF37]/20 flex items-center justify-center text-[#A3A3A3] hover:text-[#F3D578] hover:border-[#D4AF37]/50 transition cursor-pointer"
            >
              {isRtl ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          )
        )}
      </div>

      {/* Expand button when collapsed on desktop */}
      {isCollapsed && !onAfterSelect && (
        <div className="pt-3 flex justify-center">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            className="w-9 h-9 rounded-lg border border-[#D4AF37]/25 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37]/10 transition cursor-pointer"
          >
            {isRtl ? (
              <ChevronLeft className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>
        </div>
      )}

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
        {navItems.map(({ id, labelAr, labelEn, Icon, badge, badgeTone }) => {
          const active = activeTab === id;
          const label = lang === 'ar' ? labelAr : labelEn;
          return (
            <button
              key={id}
              id={`admin-nav-${id}`}
              type="button"
              title={isCollapsed ? label : undefined}
              onClick={() => {
                onSelectTab(id);
                onAfterSelect?.();
              }}
              className={`w-full min-h-[46px] flex items-center ${
                isCollapsed ? 'justify-center px-2' : 'justify-between px-3.5'
              } rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer relative ${
                active
                  ? 'bg-[#D4AF37]/15 text-[#F3D578] border border-[#D4AF37]/38 shadow-[0_0_20px_rgba(212,175,55,0.1)]'
                  : 'text-[#C9C6BC] hover:bg-white/[0.04] hover:text-[#F5F5F0] border border-transparent'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`w-[19px] h-[19px] shrink-0 ${
                    active ? 'text-[#F3D578]' : 'text-[#D4AF37]/75'
                  }`}
                  strokeWidth={1.35}
                />
                {!isCollapsed && <span className="truncate">{label}</span>}
              </span>

              {!isCollapsed && badge !== undefined && (
                <span
                  className={`min-w-[22px] h-[22px] px-1.5 rounded-full text-[11px] font-bold flex items-center justify-center tabular-nums ${
                    badgeTone === 'amber'
                      ? 'bg-[#F59E0B]/20 text-[#FBBF24] border border-[#F59E0B]/35'
                      : 'bg-gold-gradient text-[#090909]'
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Storefront & Logout Controls */}
      <div className="p-3 border-t border-[#D4AF37]/15 space-y-2">
        <button
          id="admin-return-storefront-btn"
          type="button"
          onClick={() => {
            onAfterSelect?.();
            navigate('storefront');
          }}
          title={isCollapsed ? (lang === 'ar' ? 'عرض المتجر المباشر' : 'View Live Storefront') : undefined}
          className={`w-full min-h-[44px] flex items-center ${
            isCollapsed ? 'justify-center px-2' : 'justify-center gap-2 px-3'
          } rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/8 text-[#F3D578] hover:bg-[#D4AF37]/16 text-xs font-bold transition cursor-pointer`}
        >
          <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={1.4} />
          {!isCollapsed && (
            <span>{lang === 'ar' ? 'معاينة المتجر المباشر' : 'Live Storefront'}</span>
          )}
        </button>

        <button
          id="admin-logout-btn"
          type="button"
          onClick={() => {
            onAfterSelect?.();
            onLogout();
          }}
          title={isCollapsed ? (lang === 'ar' ? 'تسجيل الخروج' : 'Sign Out') : undefined}
          className={`w-full min-h-[44px] flex items-center ${
            isCollapsed ? 'justify-center px-2' : 'justify-center gap-2 px-3'
          } rounded-xl text-[#A3A3A3] hover:text-red-400 hover:bg-red-500/10 text-xs font-semibold transition cursor-pointer`}
        >
          <LogOut className="w-4 h-4 shrink-0" strokeWidth={1.4} />
          {!isCollapsed && <span>{lang === 'ar' ? 'تسجيل الخروج' : 'Sign Out'}</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Collapsible Sidebar */}
      <aside
        className={`no-print hidden lg:flex flex-col fixed top-0 bottom-0 ${
          isRtl ? 'right-0 border-l' : 'left-0 border-r'
        } bg-[#111111] border-[#D4AF37]/18 z-30 transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          collapsed ? 'w-[84px]' : 'w-[260px]'
        }`}
      >
        {renderLinks(collapsed)}
      </aside>

      {/* Mobile / Tablet Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="no-print fixed inset-0 bg-black/75 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.aside
              initial={{ x: isRtl ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '100%' : '-100%' }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className={`no-print fixed top-0 bottom-0 ${
                isRtl ? 'right-0 border-l' : 'left-0 border-r'
              } w-[285px] max-w-[85vw] bg-[#111111] border-[#D4AF37]/25 z-50 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] lg:hidden`}
            >
              {renderLinks(false, onCloseMobile)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
