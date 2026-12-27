import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Eye,
  MapPin,
  Phone,
  Printer,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { FALLBACK_PRODUCT_IMAGE, formatPrice } from '../../data/seedData';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import type { Order, OrderStatus } from '../../types/store';
import { EmptyState } from '../ui/EmptyState';
import { StatusBadge } from '../ui/StatusBadge';

type StatusTab = 'all' | OrderStatus;

const STATUS_TABS: { id: StatusTab; ar: string; en: string }[] = [
  { id: 'all', ar: 'الكل', en: 'All' },
  { id: 'new', ar: 'جديد', en: 'New' },
  { id: 'processing', ar: 'قيد التجهيز', en: 'Processing' },
  { id: 'shipped', ar: 'تم الشحن', en: 'Shipped' },
  { id: 'completed', ar: 'مكتمل', en: 'Completed' },
  { id: 'cancelled', ar: 'ملغي', en: 'Cancelled' },
];

export function OrdersManager() {
  const { lang, isRtl, orders, settings, updateOrderStatus } = useStore();
  const [statusFilter, setStatusFilter] = useState<StatusTab>('all');
  const [query, setQuery] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const selectedOrder: Order | null = useMemo(
    () => orders.find((o) => o.id === selectedOrderId) ?? null,
    [orders, selectedOrderId],
  );

  useBodyScrollLock(Boolean(selectedOrder));

  useEffect(() => {
    if (!selectedOrder) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedOrderId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedOrder]);

  const filteredOrders = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== 'all' && o.status !== statusFilter) return false;
      if (!q) return true;
      return (
        o.orderNumber.toLowerCase().includes(q) ||
        o.customer.name.toLowerCase().includes(q) ||
        o.customer.city.toLowerCase().includes(q) ||
        o.customer.phone.toLowerCase().includes(q)
      );
    });
  }, [orders, statusFilter, query]);

  const getStatusMeta = (status: OrderStatus) => {
    const map: Record<
      OrderStatus,
      { tone: 'gold' | 'amber' | 'emerald' | 'rose'; ar: string; en: string }
    > = {
      new: { tone: 'gold', ar: 'جديد', en: 'New' },
      processing: { tone: 'amber', ar: 'قيد التجهيز', en: 'Processing' },
      shipped: { tone: 'amber', ar: 'تم الشحن', en: 'Shipped' },
      completed: { tone: 'emerald', ar: 'مكتمل', en: 'Completed' },
      cancelled: { tone: 'rose', ar: 'ملغي', en: 'Cancelled' },
    };
    return map[status];
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

  const drawerSide = isRtl ? 'left-0 border-r' : 'right-0 border-l';
  const hiddenX = isRtl ? '-100%' : '100%';

  return (
    <div className="space-y-5">
      {/* Status Workflow Tabs + Search */}
      <div className="no-print rounded-2xl bg-[#161616] border border-[#D4AF37]/20 p-4 space-y-3.5">
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((tab) => {
            const count =
              tab.id === 'all'
                ? orders.length
                : orders.filter((o) => o.status === tab.id).length;
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition cursor-pointer ${
                  active
                    ? 'bg-gold-gradient text-[#090909]'
                    : 'bg-[#101010] border border-[#D4AF37]/18 text-[#C9C6BC] hover:border-[#D4AF37]/50 hover:text-[#F3D578]'
                }`}
              >
                <span>{lang === 'ar' ? tab.ar : tab.en}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] tabular-nums ${
                    active ? 'bg-black/20 text-[#090909]' : 'bg-white/5 text-[#A3A3A3]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative max-w-md">
          <Search
            className="w-4 h-4 text-[#D4AF37]/80 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
            strokeWidth={1.4}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'ar'
                ? 'ابحث برقم الطلب أو اسم العميل أو المدينة...'
                : 'Search by order #, customer, or city...'
            }
            className="w-full min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 focus:border-[#D4AF37] ps-10 pe-4 text-sm text-[#F5F5F0] placeholder:text-[#6E6E6E] focus:outline-none"
          />
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag className="w-6 h-6" strokeWidth={1.3} />}
          title={lang === 'ar' ? 'لا توجد طلبات في هذا التصنيف' : 'No Orders Found'}
          description={
            lang === 'ar'
              ? 'ستظهر الطلبات الجديدة تلقائياً فور إتمام أي عميل للطلب من واجهة المتجر.'
              : 'New orders placed on the storefront will appear here in real time.'
          }
        />
      ) : (
        <>
          {/* Desktop Orders Table */}
          <div className="no-print hidden md:block rounded-2xl bg-[#161616] border border-[#D4AF37]/20 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse">
                <thead>
                  <tr className="border-b border-[#D4AF37]/15 bg-[#121212] text-[11.5px] text-[#A3A3A3] font-semibold">
                    <th className="py-3.5 px-4 text-start">
                      {lang === 'ar' ? 'رقم الطلب' : 'Order #'}
                    </th>
                    <th className="py-3.5 px-3 text-start">
                      {lang === 'ar' ? 'العميل' : 'Customer'}
                    </th>
                    <th className="py-3.5 px-3 text-start">
                      {lang === 'ar' ? 'التاريخ' : 'Date'}
                    </th>
                    <th className="py-3.5 px-3 text-start">
                      {lang === 'ar' ? 'القطع' : 'Items'}
                    </th>
                    <th className="py-3.5 px-3 text-start">
                      {lang === 'ar' ? 'الإجمالي' : 'Total'}
                    </th>
                    <th className="py-3.5 px-3 text-start">
                      {lang === 'ar' ? 'الحالة' : 'Status'}
                    </th>
                    <th className="py-3.5 px-4 text-end">
                      {lang === 'ar' ? 'التفاصيل' : 'Details'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D4AF37]/10 text-xs">
                  {filteredOrders.map((order) => {
                    const meta = getStatusMeta(order.status);
                    const totalQty = order.items.reduce((s, i) => s + i.quantity, 0);
                    return (
                      <tr
                        key={order.id}
                        className="hover:bg-[#D4AF37]/[0.03] transition-colors"
                      >
                        <td className="py-3.5 px-4 font-mono font-bold text-[#F3D578] tabular-nums whitespace-nowrap">
                          {order.orderNumber}
                        </td>
                        <td className="py-3.5 px-3">
                          <p className="font-bold text-[#F5F5F0]">{order.customer.name}</p>
                          <p className="text-[10.5px] text-[#8E8E8E]">
                            {order.customer.city}
                          </p>
                        </td>
                        <td className="py-3.5 px-3 text-[#C9C6BC] whitespace-nowrap">
                          {formatDate(order.createdAt)}
                        </td>
                        <td className="py-3.5 px-3 text-[#D4D4CE] tabular-nums whitespace-nowrap">
                          {totalQty}
                        </td>
                        <td className="py-3.5 px-3 font-bold text-[#F5F5F0] tabular-nums whitespace-nowrap">
                          {formatPrice(order.total, lang, settings.currency)}
                        </td>
                        <td className="py-3.5 px-3 whitespace-nowrap">
                          <StatusBadge
                            tone={meta.tone}
                            label={lang === 'ar' ? meta.ar : meta.en}
                          />
                        </td>
                        <td className="py-3.5 px-4 text-end whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setSelectedOrderId(order.id)}
                            className="min-h-[36px] px-3 rounded-lg bg-[#101010] border border-[#D4AF37]/30 text-[#F3D578] hover:bg-[#D4AF37]/14 inline-flex items-center gap-1.5 font-semibold transition cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>{lang === 'ar' ? 'عرض' : 'Inspect'}</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Stacked Order Cards (< md) */}
          <div className="no-print md:hidden space-y-3.5">
            {filteredOrders.map((order) => {
              const meta = getStatusMeta(order.status);
              return (
                <div
                  key={order.id}
                  className="rounded-2xl bg-[#161616] border border-[#D4AF37]/20 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#F3D578] tabular-nums">
                      {order.orderNumber}
                    </span>
                    <StatusBadge
                      tone={meta.tone}
                      label={lang === 'ar' ? meta.ar : meta.en}
                    />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#F5F5F0]">{order.customer.name}</p>
                    <p className="text-xs text-[#8E8E8E]">
                      {order.customer.city} · {formatDate(order.createdAt)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#D4AF37]/12 flex items-center justify-between gap-3">
                    <span className="text-base font-extrabold text-gold-gradient tabular-nums">
                      {formatPrice(order.total, lang, settings.currency)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedOrderId(order.id)}
                      className="min-h-[42px] px-4 rounded-xl bg-[#D4AF37]/14 border border-[#D4AF37]/35 text-xs font-bold text-[#F3D578] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>{lang === 'ar' ? 'تفاصيل الفاتورة' : 'Order Details'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Order Details Slide-Over Drawer + Printable Invoice */}
      <AnimatePresence>
        {selectedOrder && (
          <div role="dialog" aria-modal="true" className="fixed inset-0 z-[65] flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrderId(null)}
              className="no-print fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: hiddenX }}
              animate={{ x: 0 }}
              exit={{ x: hiddenX }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className={`print-invoice-root fixed top-0 bottom-0 ${drawerSide} w-full md:max-w-[540px] bg-[#111111] border-[#D4AF37]/28 shadow-[0_0_70px_rgba(0,0,0,0.92)] z-10 flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]`}
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-[#D4AF37]/16 flex items-center justify-between">
                <div>
                  <span className="font-luxury-en text-xs tracking-[0.22em] text-[#D4AF37]">
                    ROOH LUXURY INVOICE
                  </span>
                  <h3 className="text-lg font-bold text-[#F5F5F0] font-mono tabular-nums">
                    {selectedOrder.orderNumber}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedOrderId(null)}
                  className="no-print min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#A3A3A3] hover:text-[#F3D578] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
                {/* Status Updater */}
                <div className="no-print rounded-xl bg-[#161616] border border-[#D4AF37]/20 p-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#D4D4CE]">
                    {lang === 'ar' ? 'تحديث حالة الطلب' : 'Order Workflow Status'}
                  </span>
                  <select
                    value={selectedOrder.status}
                    onChange={(e) =>
                      updateOrderStatus(selectedOrder.id, e.target.value as OrderStatus)
                    }
                    className="min-h-[42px] rounded-xl bg-[#101010] border border-[#D4AF37]/35 px-3 text-xs font-semibold text-[#F3D578] focus:outline-none cursor-pointer"
                  >
                    <option value="new">{lang === 'ar' ? 'جديد' : 'New'}</option>
                    <option value="processing">{lang === 'ar' ? 'قيد التجهيز' : 'Processing'}</option>
                    <option value="shipped">{lang === 'ar' ? 'تم الشحن' : 'Shipped'}</option>
                    <option value="completed">{lang === 'ar' ? 'مكتمل' : 'Completed'}</option>
                    <option value="cancelled">{lang === 'ar' ? 'ملغي' : 'Cancelled'}</option>
                  </select>
                </div>

                {/* Customer Details */}
                <div className="rounded-xl bg-[#161616] border border-[#D4AF37]/18 p-4 space-y-2 text-xs">
                  <h4 className="font-bold text-[#D4AF37] mb-2">
                    {lang === 'ar' ? 'بيانات العميل والشحن' : 'Customer & Shipping'}
                  </h4>
                  <p className="flex items-center gap-2 text-[#F5F5F0] font-semibold">
                    <User className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{selectedOrder.customer.name}</span>
                  </p>
                  <p className="flex items-center gap-2 text-[#C9C6BC]">
                    <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span dir="ltr">{selectedOrder.customer.phone}</span>
                  </p>
                  <p className="flex items-center gap-2 text-[#C9C6BC]">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{selectedOrder.customer.address}</span>
                  </p>
                  <p className="text-[#8E8E8E] pt-1">
                    {lang === 'ar' ? 'طريقة الدفع:' : 'Payment:'}{' '}
                    <span className="text-[#ECEAE2]">
                      {selectedOrder.paymentMethod[lang]}
                    </span>
                  </p>
                </div>

                {/* Items List */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold text-[#D4AF37]">
                    {lang === 'ar' ? 'القطع المطلوبة' : 'Ordered Pieces'}
                  </h4>
                  {selectedOrder.items.map((item, idx) => (
                    <div
                      key={`${item.productId}-${idx}`}
                      className="rounded-xl bg-[#161616] border border-[#D4AF37]/15 p-3 flex items-center gap-3"
                    >
                      <div className="w-12 h-12 rounded-lg bg-[#090909] border border-[#D4AF37]/15 p-1.5 flex items-center justify-center shrink-0">
                        <img
                          src={item.image || FALLBACK_PRODUCT_IMAGE}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                          }}
                          alt={item.name[lang]}
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-[#F5F5F0] truncate">
                          {item.name[lang]}
                        </p>
                        <p className="text-[11px] text-[#8E8E8E] tabular-nums">
                          {item.quantity} ×{' '}
                          {formatPrice(item.price, lang, settings.currency)}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#F3D578] tabular-nums shrink-0">
                        {formatPrice(
                          item.price * item.quantity,
                          lang,
                          settings.currency,
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Financial Breakdown */}
                <div className="rounded-xl bg-[#161616] border border-[#D4AF37]/20 p-4 space-y-2 text-xs">
                  <div className="flex justify-between text-[#A3A3A3]">
                    <span>{lang === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}</span>
                    <span className="text-[#F5F5F0] tabular-nums">
                      {formatPrice(selectedOrder.subtotal, lang, settings.currency)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#A3A3A3]">
                    <span>{lang === 'ar' ? 'الشحن المؤمّن' : 'Insured Shipping'}</span>
                    <span className="text-[#10B981] tabular-nums">
                      {selectedOrder.shippingFee === 0
                        ? lang === 'ar'
                          ? 'مجاني'
                          : 'Free'
                        : formatPrice(selectedOrder.shippingFee, lang, settings.currency)}
                    </span>
                  </div>
                  {selectedOrder.taxAmount > 0 && (
                    <div className="flex justify-between text-[#A3A3A3]">
                      <span>{lang === 'ar' ? 'الضريبة' : 'Tax'}</span>
                      <span className="text-[#F5F5F0] tabular-nums">
                        {formatPrice(selectedOrder.taxAmount, lang, settings.currency)}
                      </span>
                    </div>
                  )}
                  <div className="pt-2.5 border-t border-[#D4AF37]/15 flex justify-between text-sm font-extrabold">
                    <span>{lang === 'ar' ? 'الإجمالي النهائي' : 'Grand Total'}</span>
                    <span className="text-gold-gradient tabular-nums">
                      {formatPrice(selectedOrder.total, lang, settings.currency)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Footer Print Action */}
              <div className="no-print px-6 py-4 border-t border-[#D4AF37]/16 bg-[#0E0E0E] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-shimmer min-h-[46px] px-5 rounded-xl bg-gold-gradient text-[#090909] text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'طباعة الفاتورة' : 'Print Invoice'}</span>
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
