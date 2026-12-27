import { useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  FolderTree,
  Plus,
  Search,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../data/seedData';
import type { Category, Order } from '../../types/store';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { StatusBadge } from '../ui/StatusBadge';

interface CustomerProfile {
  key: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  orders: Order[];
  lifetimeSpend: number;
}

export function CategoriesCustomersPanel() {
  const {
    lang,
    isRtl,
    categories,
    products,
    orders,
    settings,
    addCategory,
    updateCategory,
    deleteCategory,
    reorderCategory,
  } = useStore();

  const [subTab, setSubTab] = useState<'categories' | 'customers'>('categories');
  const [newNameAr, setNewNameAr] = useState('');
  const [newNameEn, setNewNameEn] = useState('');
  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null);
  const [customerQuery, setCustomerQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerProfile | null>(null);

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => a.order - b.order),
    [categories],
  );

  const customers = useMemo<CustomerProfile[]>(() => {
    const map = new Map<string, CustomerProfile>();
    orders.forEach((order) => {
      const key = order.customer.email.toLowerCase();
      const existing = map.get(key);
      const spend = order.status === 'cancelled' ? 0 : order.total;
      if (existing) {
        existing.orders.push(order);
        existing.lifetimeSpend += spend;
      } else {
        map.set(key, {
          key,
          name: order.customer.name,
          email: order.customer.email,
          phone: order.customer.phone,
          city: order.customer.city,
          orders: [order],
          lifetimeSpend: spend,
        });
      }
    });
    const list = Array.from(map.values()).sort(
      (a, b) => b.lifetimeSpend - a.lifetimeSpend,
    );
    const q = customerQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q),
    );
  }, [orders, customerQuery]);

  const handleCreateCategory = (e: FormEvent) => {
    e.preventDefault();
    if (!newNameAr.trim() || !newNameEn.trim()) return;
    addCategory({ ar: newNameAr.trim(), en: newNameEn.trim() });
    setNewNameAr('');
    setNewNameEn('');
  };

  const drawerSide = isRtl ? 'left-0 border-r' : 'right-0 border-l';
  const hiddenX = isRtl ? '-100%' : '100%';

  return (
    <div className="space-y-5">
      {/* Segmented Switch */}
      <div className="inline-flex rounded-2xl bg-[#161616] border border-[#D4AF37]/20 p-1.5 gap-1.5">
        <button
          type="button"
          onClick={() => setSubTab('categories')}
          className={`min-h-[42px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition cursor-pointer ${
            subTab === 'categories'
              ? 'bg-gold-gradient text-[#090909]'
              : 'text-[#C9C6BC] hover:text-[#F5F5F0]'
          }`}
        >
          <FolderTree className="w-4 h-4" />
          <span>{lang === 'ar' ? 'إدارة الأقسام' : 'Categories CRUD'}</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('customers')}
          className={`min-h-[42px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition cursor-pointer ${
            subTab === 'customers'
              ? 'bg-gold-gradient text-[#090909]'
              : 'text-[#C9C6BC] hover:text-[#F5F5F0]'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>{lang === 'ar' ? 'دليل العملاء VIP' : 'VIP Customers'}</span>
        </button>
      </div>

      {subTab === 'categories' ? (
        <div className="space-y-5">
          {/* Add Category Form */}
          <form
            onSubmit={handleCreateCategory}
            className="rounded-2xl bg-[#161616] border border-[#D4AF37]/20 p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
          >
            <input
              type="text"
              required
              value={newNameAr}
              onChange={(e) => setNewNameAr(e.target.value)}
              placeholder={lang === 'ar' ? 'اسم القسم الجديد (عربي)' : 'New Category (AR)'}
              className="sm:col-span-5 min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
            />
            <input
              type="text"
              dir="ltr"
              required
              value={newNameEn}
              onChange={(e) => setNewNameEn(e.target.value)}
              placeholder="New Category (EN)"
              className="sm:col-span-5 min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
            />
            <button
              type="submit"
              className="sm:col-span-2 btn-shimmer min-h-[44px] rounded-xl bg-gold-gradient text-[#090909] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" strokeWidth={2.2} />
              <span>{lang === 'ar' ? 'إضافة' : 'Add'}</span>
            </button>
          </form>

          {/* Categories List */}
          <div className="space-y-3">
            {sortedCategories.map((cat, idx) => {
              const count = products.filter((p) => p.category === cat.id).length;
              return (
                <div
                  key={cat.id}
                  className="rounded-2xl bg-[#161616] border border-[#D4AF37]/18 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 flex-1">
                    <input
                      type="text"
                      value={cat.name.ar}
                      onChange={(e) =>
                        updateCategory(cat.id, {
                          name: { ...cat.name, ar: e.target.value },
                        })
                      }
                      className="min-h-[40px] rounded-xl bg-[#101010] border border-[#D4AF37]/18 px-3 text-sm font-semibold text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
                    />
                    <input
                      type="text"
                      dir="ltr"
                      value={cat.name.en}
                      onChange={(e) =>
                        updateCategory(cat.id, {
                          name: { ...cat.name, en: e.target.value },
                        })
                      }
                      className="min-h-[40px] rounded-xl bg-[#101010] border border-[#D4AF37]/18 px-3 text-sm text-[#D4D4CE] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-2">
                    <StatusBadge
                      tone="gold"
                      label={`${count} ${lang === 'ar' ? 'منتج' : 'items'}`}
                    />
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => reorderCategory(cat.id, 'up')}
                      className="min-w-[38px] min-h-[38px] rounded-lg bg-[#101010] border border-white/10 flex items-center justify-center text-[#A3A3A3] hover:text-[#F3D578] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === sortedCategories.length - 1}
                      onClick={() => reorderCategory(cat.id, 'down')}
                      className="min-w-[38px] min-h-[38px] rounded-lg bg-[#101010] border border-white/10 flex items-center justify-center text-[#A3A3A3] hover:text-[#F3D578] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateCategory(cat.id, { isVisible: !cat.isVisible })
                      }
                      className="min-w-[38px] min-h-[38px] rounded-lg bg-[#101010] border border-white/10 flex items-center justify-center text-[#A3A3A3] hover:text-[#F3D578] cursor-pointer"
                    >
                      {cat.isVisible ? (
                        <Eye className="w-4 h-4" />
                      ) : (
                        <EyeOff className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      disabled={sortedCategories.length <= 1}
                      onClick={() => setDeletingCategory(cat)}
                      className="min-w-[38px] min-h-[38px] rounded-lg bg-[#101010] border border-red-500/20 flex items-center justify-center text-red-400 hover:bg-red-500/15 disabled:opacity-30 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#D4AF37]/80 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="text"
              value={customerQuery}
              onChange={(e) => setCustomerQuery(e.target.value)}
              placeholder={
                lang === 'ar'
                  ? 'ابحث باسم العميل أو المدينة...'
                  : 'Search VIP customer or city...'
              }
              className="w-full min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] ps-10 pe-4 text-sm text-[#F5F5F0] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {customers.map((customer) => (
              <button
                key={customer.key}
                type="button"
                onClick={() => setSelectedCustomer(customer)}
                className="text-start rounded-2xl bg-[#161616] border border-[#D4AF37]/20 hover:border-[#D4AF37]/55 p-5 transition cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#F5F5F0] truncate">
                      {customer.name}
                    </h3>
                    <p className="text-[11px] text-[#8E8E8E] truncate mt-0.5">
                      {customer.city} · <span dir="ltr">{customer.phone}</span>
                    </p>
                  </div>
                  <StatusBadge
                    tone="gold"
                    label={`${customer.orders.length} ${lang === 'ar' ? 'طلبات' : 'orders'}`}
                  />
                </div>
                <div className="mt-4 pt-3 border-t border-[#D4AF37]/12 flex items-center justify-between text-xs">
                  <span className="text-[#A3A3A3]">
                    {lang === 'ar' ? 'إجمالي الإنفاق' : 'Lifetime Spend'}
                  </span>
                  <span className="font-extrabold text-[#F3D578] tabular-nums">
                    {formatPrice(customer.lifetimeSpend, lang, settings.currency)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Customer Order History Drawer */}
      <AnimatePresence>
        {selectedCustomer && (
          <div role="dialog" aria-modal="true" className="fixed inset-0 z-[65] flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCustomer(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: hiddenX }}
              animate={{ x: 0 }}
              exit={{ x: hiddenX }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className={`fixed top-0 bottom-0 ${drawerSide} w-full max-w-[440px] bg-[#111111] border-[#D4AF37]/28 z-10 flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]`}
            >
              <div className="px-6 py-4 border-b border-[#D4AF37]/16 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-gold-gradient">
                    {selectedCustomer.name}
                  </h3>
                  <p className="text-xs text-[#8E8E8E]">{selectedCustomer.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCustomer(null)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#A3A3A3] hover:text-[#F3D578] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
                {selectedCustomer.orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="rounded-xl bg-[#161616] border border-[#D4AF37]/18 p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-[#F3D578]">
                        {ord.orderNumber}
                      </span>
                      <span className="font-bold text-[#F5F5F0] tabular-nums">
                        {formatPrice(ord.total, lang, settings.currency)}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#8E8E8E]">
                      {ord.items.map((i) => `${i.quantity}× ${i.name[lang]}`).join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={Boolean(deletingCategory)}
        title={lang === 'ar' ? 'تأكيد حذف القسم' : 'Delete Category'}
        description={
          deletingCategory
            ? lang === 'ar'
              ? `هل أنت متأكد من حذف قسم "${deletingCategory.name.ar}"؟`
              : `Are you sure you want to delete "${deletingCategory.name.en}"?`
            : ''
        }
        confirmLabel={lang === 'ar' ? 'حذف' : 'Delete'}
        cancelLabel={lang === 'ar' ? 'إلغاء' : 'Cancel'}
        onCancel={() => setDeletingCategory(null)}
        onConfirm={() => {
          if (deletingCategory) {
            deleteCategory(deletingCategory.id);
            setDeletingCategory(null);
          }
        }}
      />
    </div>
  );
}
