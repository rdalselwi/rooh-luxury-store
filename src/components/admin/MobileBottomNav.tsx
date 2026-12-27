import {
  Image as ImageIcon,
  LayoutDashboard,
  Menu,
  Package,
  ShoppingBag,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { AdminTabId } from './AdminSidebar';

interface MobileBottomNavProps {
  activeTab: AdminTabId;
  onSelectTab: (tab: AdminTabId) => void;
  onOpenMore: () => void;
}

export function MobileBottomNav({
  activeTab,
  onSelectTab,
  onOpenMore,
}: MobileBottomNavProps) {
  const { lang, orders } = useStore();
  const newOrdersCount = orders.filter((o) => o.status === 'new').length;

  const tabs: {
    id: AdminTabId | 'more';
    labelAr: string;
    labelEn: string;
    Icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    { id: 'overview', labelAr: 'الرئيسية', labelEn: 'Home', Icon: LayoutDashboard },
    { id: 'products', labelAr: 'المنتجات', labelEn: 'Products', Icon: Package },
    {
      id: 'orders',
      labelAr: 'الطلبات',
      labelEn: 'Orders',
      Icon: ShoppingBag,
      badge: newOrdersCount > 0 ? newOrdersCount : undefined,
    },
    { id: 'banners', labelAr: 'البنرات', labelEn: 'Banners', Icon: ImageIcon },
    { id: 'more', labelAr: 'المزيد', labelEn: 'More', Icon: Menu },
  ];

  return (
    <nav
      aria-label="Mobile Admin Navigation"
      className="no-print lg:hidden fixed bottom-0 inset-x-0 z-40 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pointer-events-none"
    >
      <div className="pointer-events-auto max-w-md mx-auto rounded-2xl glass-panel border border-[#D4AF37]/28 shadow-[0_12px_40px_rgba(0,0,0,0.85)] grid grid-cols-5 px-1 py-1">
        {tabs.map(({ id, labelAr, labelEn, Icon, badge }) => {
          const isMore = id === 'more';
          const active =
            !isMore
              ? activeTab === id
              : activeTab === 'categories' || activeTab === 'settings';
          return (
            <button
              key={id}
              type="button"
              onClick={() => (isMore ? onOpenMore() : onSelectTab(id))}
              className={`relative min-h-[50px] flex flex-col items-center justify-center gap-1 rounded-xl transition-all cursor-pointer ${
                active
                  ? 'bg-[#D4AF37]/16 text-[#F3D578]'
                  : 'text-[#A3A3A3] hover:text-[#F5F5F0]'
              }`}
            >
              <span className="relative">
                <Icon className="w-[19px] h-[19px]" strokeWidth={1.45} />
                {badge !== undefined && (
                  <span className="absolute -top-1.5 -end-2 min-w-[16px] h-[16px] px-1 rounded-full bg-gold-gradient text-[#090909] text-[9px] font-extrabold flex items-center justify-center tabular-nums">
                    {badge}
                  </span>
                )}
              </span>
              <span className="text-[10.5px] font-semibold leading-none">
                {lang === 'ar' ? labelAr : labelEn}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
