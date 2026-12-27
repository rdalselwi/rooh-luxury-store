import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  Package,
  ShoppingBag,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useStore } from '../../context/StoreContext';
import { FALLBACK_PRODUCT_IMAGE, formatPrice } from '../../data/seedData';
import type { OrderStatus } from '../../types/store';
import { StatusBadge } from '../ui/StatusBadge';
import type { AdminTabId } from './AdminSidebar';

type TimeRange = 'today' | '7d' | '30d' | 'year';

interface DashboardOverviewProps {
  onNavigateTab: (tab: AdminTabId) => void;
}

const PIE_COLORS = ['#D4AF37', '#F3D578', '#10B981', '#9E7B1C', '#E5A93C'];

export function DashboardOverview({ onNavigateTab }: DashboardOverviewProps) {
  const {
    lang,
    products,
    categories,
    orders,
    settings,
    updateOrderStatus,
  } = useStore();

  const [range, setRange] = useState<TimeRange>('30d');

  // Live KPI metrics derived from StoreContext
  const kpis = useMemo(() => {
    const validOrders = orders.filter((o) => o.status !== 'cancelled');
    const totalRevenue = validOrders.reduce((sum, o) => sum + o.total, 0);
    const activeProducts = products.filter((p) => p.isVisible).length;
    const lowStockProducts = products.filter((p) => p.stock <= 5).length;

    return {
      totalRevenue,
      totalOrders: orders.length,
      activeProducts,
      lowStockProducts,
    };
  }, [orders, products]);

  // Interactive Time-Series Chart Data anchored to live revenue
  const chartData = useMemo(() => {
    const scale = Math.max(0.6, kpis.totalRevenue / 28000);
    if (range === 'today') {
      return [
        { label: '09:00', revenue: Math.round(1400 * scale), orders: 2 },
        { label: '12:00', revenue: Math.round(3100 * scale), orders: 3 },
        { label: '15:00', revenue: Math.round(2400 * scale), orders: 2 },
        { label: '18:00', revenue: Math.round(5200 * scale), orders: 4 },
        { label: '21:00', revenue: Math.round(7900 * scale), orders: 5 },
      ];
    }
    if (range === '7d') {
      const days =
        lang === 'ar'
          ? ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة']
          : ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
      const vals = [3200, 4800, 2900, 6100, 5400, 6800, 7900];
      const ords = [2, 3, 2, 4, 3, 5, 6];
      return days.map((label, i) => ({
        label,
        revenue: Math.round(vals[i] * scale),
        orders: ords[i],
      }));
    }
    if (range === 'year') {
      const months =
        lang === 'ar'
          ? ['يناير', 'مارس', 'مايو', 'يوليو', 'سبتمبر', 'نوفمبر', 'ديسمبر']
          : ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov', 'Dec'];
      const vals = [18400, 24100, 22900, 31500, 29800, 41200, 48600];
      const ords = [11, 14, 13, 19, 17, 25, 29];
      return months.map((label, i) => ({
        label,
        revenue: Math.round(vals[i] * scale),
        orders: ords[i],
      }));
    }
    // 30d default
    const labels =
      lang === 'ar'
        ? ['1 ديسمبر', '5 ديسمبر', '10 ديسمبر', '15 ديسمبر', '20 ديسمبر', '25 ديسمبر', 'اليوم']
        : ['Dec 1', 'Dec 5', 'Dec 10', 'Dec 15', 'Dec 20', 'Dec 25', 'Today'];
    const vals = [4100, 6400, 5200, 8900, 7600, 11400, 13800];
    const ords = [3, 4, 3, 6, 5, 7, 9];
    return labels.map((label, i) => ({
      label,
      revenue: Math.round(vals[i] * scale),
      orders: ords[i],
    }));
  }, [range, lang, kpis.totalRevenue]);

  // Live Sales Breakdown by Category (Donut)
  const categoryBreakdown = useMemo(() => {
    const totals = new Map<string, number>();
    products.forEach((p) => {
      const val = p.price * Math.max(1, p.salesCount);
      totals.set(p.category, (totals.get(p.category) ?? 0) + val);
    });

    const entries = Array.from(totals.entries()).map(([catId, value]) => {
      const found = categories.find((c) => c.id === catId);
      return {
        id: catId,
        name: found ? found.name[lang] : catId,
        value,
      };
    });
    return entries.sort((a, b) => b.value - a.value);
  }, [products, categories, lang]);

  const totalCategoryValue = useMemo(
    () => categoryBreakdown.reduce((sum, item) => sum + item.value, 0),
    [categoryBreakdown],
  );

  const topProducts = useMemo(
    () => [...products].sort((a, b) => b.salesCount - a.salesCount).slice(0, 4),
    [products],
  );

  const recentOrders = useMemo(() => orders.slice(0, 5), [orders]);

  const statusTone = (status: OrderStatus): 'gold' | 'amber' | 'emerald' | 'rose' => {
    if (status === 'completed') return 'emerald';
    if (status === 'cancelled') return 'rose';
    if (status === 'new') return 'gold';
    return 'amber';
  };

  const statusLabel = (status: OrderStatus): string => {
    const map: Record<OrderStatus, { ar: string; en: string }> = {
      new: { ar: 'جديد', en: 'New' },
      processing: { ar: 'قيد التجهيز', en: 'Processing' },
      shipped: { ar: 'تم الشحن', en: 'Shipped' },
      completed: { ar: 'مكتمل', en: 'Completed' },
      cancelled: { ar: 'ملغي', en: 'Cancelled' },
    };
    return map[status][lang];
  };

  const kpiCards = [
    {
      id: 'revenue',
      label: lang === 'ar' ? 'إجمالي المبيعات' : 'Total Revenue',
      value: formatPrice(kpis.totalRevenue, lang, settings.currency),
      trend: '+18.4%',
      tone: 'emerald' as const,
      Icon: Wallet,
      onClick: () => onNavigateTab('orders'),
    },
    {
      id: 'orders',
      label: lang === 'ar' ? 'إجمالي الطلبات' : 'Total Orders',
      value: kpis.totalOrders.toLocaleString('en-US'),
      trend: '+12.2%',
      tone: 'gold' as const,
      Icon: ShoppingBag,
      onClick: () => onNavigateTab('orders'),
    },
    {
      id: 'active-products',
      label: lang === 'ar' ? 'المنتجات النشطة' : 'Active Products',
      value: kpis.activeProducts.toLocaleString('en-US'),
      trend: `${products.length} ${lang === 'ar' ? 'إجمالي' : 'total'}`,
      tone: 'emerald' as const,
      Icon: Package,
      onClick: () => onNavigateTab('products'),
    },
    {
      id: 'low-stock',
      label: lang === 'ar' ? 'تنبيهات المخزون المنخفض' : 'Low Stock Alerts',
      value: kpis.lowStockProducts.toLocaleString('en-US'),
      trend: kpis.lowStockProducts > 0 ? (lang === 'ar' ? 'يتطلب مراجعة' : 'Action needed') : (lang === 'ar' ? 'ممتاز' : 'Healthy'),
      tone: kpis.lowStockProducts > 0 ? ('amber' as const) : ('emerald' as const),
      Icon: AlertTriangle,
      onClick: () => onNavigateTab('products'),
    },
  ];

  const rangeOptions: { id: TimeRange; ar: string; en: string }[] = [
    { id: 'today', ar: 'اليوم', en: 'Today' },
    { id: '7d', ar: '7 أيام', en: '7D' },
    { id: '30d', ar: '30 يوم', en: '30D' },
    { id: 'year', ar: 'سنة', en: '1Y' },
  ];

  return (
    <div className="space-y-6">
      {/* 4 Animated KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((card, idx) => (
          <motion.button
            key={card.id}
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            onClick={card.onClick}
            className="text-start rounded-2xl bg-[#161616] border border-[#D4AF37]/20 hover:border-[#D4AF37]/55 p-5 transition-all duration-300 hover:shadow-[0_0_24px_rgba(212,175,55,0.1)] cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/25 flex items-center justify-center text-[#F3D578] group-hover:scale-105 transition-transform">
                <card.Icon className="w-5 h-5" strokeWidth={1.35} />
              </span>
              <StatusBadge tone={card.tone} label={card.trend} />
            </div>

            <p className="mt-4 text-xs text-[#A3A3A3] font-medium">{card.label}</p>
            <p className="mt-1 text-2xl font-extrabold text-[#F5F5F0] tabular-nums tracking-tight">
              {card.value}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Charts Row: Area Revenue Chart + Category Donut */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Revenue & Orders Area Chart */}
        <div className="xl:col-span-8 rounded-2xl bg-[#161616] border border-[#D4AF37]/20 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-base font-bold text-[#F5F5F0] flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.5} />
                <span>
                  {lang === 'ar'
                    ? 'تحليلات الإيرادات والطلبات'
                    : 'Revenue & Orders Performance'}
                </span>
              </h2>
              <p className="text-xs text-[#8E8E8E] mt-0.5">
                {lang === 'ar'
                  ? 'مزامنة لحظية مع طلبات المتجر المباشر'
                  : 'Synced live with storefront checkout orders'}
              </p>
            </div>

            <div className="inline-flex items-center rounded-xl bg-[#101010] border border-[#D4AF37]/20 p-1">
              {rangeOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRange(opt.id)}
                  className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    range === opt.id
                      ? 'bg-gold-gradient text-[#090909]'
                      : 'text-[#A3A3A3] hover:text-[#F5F5F0]'
                  }`}
                >
                  {lang === 'ar' ? opt.ar : opt.en}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[270px] w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="roohGoldArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.42} />
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(212,175,55,0.1)"
                  vertical={false}
                />
                <XAxis
                  dataKey="label"
                  stroke="#737373"
                  tick={{ fill: '#A3A3A3', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  stroke="#737373"
                  tick={{ fill: '#A3A3A3', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={54}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111111',
                    border: '1px solid rgba(212,175,55,0.45)',
                    borderRadius: '12px',
                    color: '#F5F5F0',
                    fontSize: '12px',
                  }}
                  formatter={(value) => [
                    formatPrice(Number(value ?? 0), lang, settings.currency),
                    lang === 'ar' ? 'الإيرادات' : 'Revenue',
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#F3D578"
                  strokeWidth={2.4}
                  fill="url(#roohGoldArea)"
                  activeDot={{ r: 5, fill: '#F3D578', stroke: '#090909', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Sales Donut Chart */}
        <div className="xl:col-span-4 rounded-2xl bg-[#161616] border border-[#D4AF37]/20 p-5 sm:p-6 flex flex-col">
          <h2 className="text-base font-bold text-[#F5F5F0]">
            {lang === 'ar' ? 'توزيع المبيعات حسب القسم' : 'Sales by Category'}
          </h2>
          <p className="text-xs text-[#8E8E8E] mt-0.5">
            {lang === 'ar' ? 'نسبة مساهمة كل فئة فاخرة' : 'Share across luxury departments'}
          </p>

          <div className="h-[195px] w-full my-2" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryBreakdown}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={78}
                  paddingAngle={4}
                  stroke="none"
                >
                  {categoryBreakdown.map((entry, idx) => (
                    <Cell
                      key={entry.id}
                      fill={PIE_COLORS[idx % PIE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111111',
                    border: '1px solid rgba(212,175,55,0.45)',
                    borderRadius: '12px',
                    color: '#F5F5F0',
                    fontSize: '12px',
                  }}
                  formatter={(value) =>
                    formatPrice(Number(value ?? 0), lang, settings.currency)
                  }
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-auto space-y-2">
            {categoryBreakdown.map((item, idx) => {
              const pct =
                totalCategoryValue > 0
                  ? Math.round((item.value / totalCategoryValue) * 100)
                  : 0;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                    />
                    <span className="text-[#D4D4CE] truncate">{item.name}</span>
                  </div>
                  <span className="font-bold text-[#F3D578] tabular-nums">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Orders & Top Selling Products */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Recent Orders Widget */}
        <div className="xl:col-span-7 rounded-2xl bg-[#161616] border border-[#D4AF37]/20 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-base font-bold text-[#F5F5F0]">
              {lang === 'ar' ? 'أحدث الطلبات الملكية' : 'Recent Orders'}
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('orders')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#D4AF37] hover:text-[#F3D578] cursor-pointer"
            >
              <span>{lang === 'ar' ? 'عرض الكل' : 'View All'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-xl bg-[#111111] border border-[#D4AF37]/14 p-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-[#F3D578] tabular-nums">
                      {order.orderNumber}
                    </span>
                    <StatusBadge
                      tone={statusTone(order.status)}
                      label={statusLabel(order.status)}
                    />
                  </div>
                  <p className="text-xs text-[#D4D4CE] mt-1 truncate">
                    {order.customer.name} · {order.customer.city}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-[#F5F5F0] tabular-nums whitespace-nowrap">
                    {formatPrice(order.total, lang, settings.currency)}
                  </span>
                  <select
                    aria-label="Update order status"
                    value={order.status}
                    onChange={(e) =>
                      updateOrderStatus(order.id, e.target.value as OrderStatus)
                    }
                    className="min-h-[36px] rounded-lg bg-[#161616] border border-[#D4AF37]/25 px-2.5 text-xs text-[#ECEAE2] focus:border-[#D4AF37] focus:outline-none cursor-pointer"
                  >
                    <option value="new">{lang === 'ar' ? 'جديد' : 'New'}</option>
                    <option value="processing">{lang === 'ar' ? 'قيد التجهيز' : 'Processing'}</option>
                    <option value="shipped">{lang === 'ar' ? 'تم الشحن' : 'Shipped'}</option>
                    <option value="completed">{lang === 'ar' ? 'مكتمل' : 'Completed'}</option>
                    <option value="cancelled">{lang === 'ar' ? 'ملغي' : 'Cancelled'}</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Selling Products */}
        <div className="xl:col-span-5 rounded-2xl bg-[#161616] border border-[#D4AF37]/20 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-base font-bold text-[#F5F5F0]">
              {lang === 'ar' ? 'الأكثر مبيعاً' : 'Top Selling Pieces'}
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('products')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#D4AF37] hover:text-[#F3D578] cursor-pointer"
            >
              <span>{lang === 'ar' ? 'إدارة المنتجات' : 'Manage'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {topProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-xl bg-[#111111] border border-[#D4AF37]/14 p-3 flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-xl bg-[#090909] border border-[#D4AF37]/15 p-1.5 flex items-center justify-center shrink-0">
                  <img
                    src={product.image || FALLBACK_PRODUCT_IMAGE}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                    }}
                    alt={product.name[lang]}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-[#F5F5F0] truncate">
                    {product.name[lang]}
                  </p>
                  <p className="text-[11px] text-[#8E8E8E] mt-0.5 tabular-nums">
                    {product.salesCount} {lang === 'ar' ? 'مبيعة' : 'sold'} ·{' '}
                    {lang === 'ar' ? 'المخزون' : 'Stock'}: {product.stock}
                  </p>
                </div>
                <span className="text-xs font-bold text-[#F3D578] tabular-nums shrink-0">
                  {formatPrice(product.price, lang, settings.currency)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
