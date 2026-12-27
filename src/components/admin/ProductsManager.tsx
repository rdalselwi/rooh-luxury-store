import { useMemo, useState } from 'react';
import {
  Copy,
  Edit3,
  Eye,
  EyeOff,
  Minus,
  Package,
  Plus,
  Search,
  Star,
  Trash2,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { FALLBACK_PRODUCT_IMAGE, formatPrice } from '../../data/seedData';
import type { Product } from '../../types/store';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { EmptyState } from '../ui/EmptyState';
import { StatusBadge } from '../ui/StatusBadge';
import { ProductFormModal } from './ProductFormModal';

type StockFilter = 'all' | 'in_stock' | 'low_stock' | 'out_of_stock';
type SortOption = 'newest' | 'price_desc' | 'best_selling' | 'stock_asc';

export function ProductsManager() {
  const {
    lang,
    products,
    categories,
    settings,
    deleteProduct,
    duplicateProduct,
    adjustProductStock,
    toggleProductVisibility,
    toggleProductBestSeller,
  } = useStore();

  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState<StockFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = [...products];

    if (q) {
      list = list.filter(
        (p) =>
          p.name.ar.toLowerCase().includes(q) ||
          p.name.en.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q),
      );
    }

    if (catFilter !== 'all') {
      list = list.filter((p) => p.category === catFilter);
    }

    if (stockFilter === 'in_stock') {
      list = list.filter((p) => p.stock > 5);
    } else if (stockFilter === 'low_stock') {
      list = list.filter((p) => p.stock > 0 && p.stock <= 5);
    } else if (stockFilter === 'out_of_stock') {
      list = list.filter((p) => p.stock === 0);
    }

    list.sort((a, b) => {
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'best_selling') return b.salesCount - a.salesCount;
      if (sortBy === 'stock_asc') return a.stock - b.stock;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return list;
  }, [products, query, catFilter, stockFilter, sortBy]);

  const getCategoryLabel = (catId: string) =>
    categories.find((c) => c.id === catId)?.name[lang] ?? catId;

  const getStockBadge = (stock: number) => {
    if (stock === 0) {
      return {
        tone: 'rose' as const,
        label: lang === 'ar' ? 'نفد المخزون' : 'Out of Stock',
      };
    }
    if (stock <= 5) {
      return {
        tone: 'amber' as const,
        label: lang === 'ar' ? `منخفض (${stock})` : `Low (${stock})`,
      };
    }
    return {
      tone: 'emerald' as const,
      label: lang === 'ar' ? `متوفر (${stock})` : `In Stock (${stock})`,
    };
  };

  const openCreate = () => {
    setEditingProduct(null);
    setFormOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditingProduct(product);
    setFormOpen(true);
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="rounded-2xl bg-[#161616] border border-[#D4AF37]/20 p-4 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#D4AF37]/80 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
              strokeWidth={1.4}
            />
            <input
              id="admin-products-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'ar'
                  ? 'ابحث باسم المنتج أو رمز SKU...'
                  : 'Search by product name or SKU...'
              }
              className="w-full min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 focus:border-[#D4AF37] ps-10 pe-4 text-sm text-[#F5F5F0] placeholder:text-[#6E6E6E] focus:outline-none"
            />
          </div>

          <button
            id="admin-add-product-btn"
            type="button"
            onClick={openCreate}
            className="btn-shimmer min-h-[44px] px-5 rounded-xl bg-gold-gradient text-[#090909] text-sm font-bold inline-flex items-center justify-center gap-2 shadow-[0_6px_22px_rgba(212,175,55,0.28)] cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" strokeWidth={2.2} />
            <span>{lang === 'ar' ? 'إضافة منتج جديد' : 'Add New Product'}</span>
          </button>
        </div>

        {/* Filters & Sort */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <select
            aria-label="Filter by category"
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="min-h-[42px] rounded-xl bg-[#101010] border border-[#D4AF37]/20 px-3 text-xs text-[#ECEAE2] focus:border-[#D4AF37] focus:outline-none"
          >
            <option value="all">{lang === 'ar' ? 'جميع الأقسام' : 'All Categories'}</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name[lang]}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by stock status"
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value as StockFilter)}
            className="min-h-[42px] rounded-xl bg-[#101010] border border-[#D4AF37]/20 px-3 text-xs text-[#ECEAE2] focus:border-[#D4AF37] focus:outline-none"
          >
            <option value="all">{lang === 'ar' ? 'كل حالات المخزون' : 'All Stock States'}</option>
            <option value="in_stock">{lang === 'ar' ? 'متوفر (> 5)' : 'In Stock (> 5)'}</option>
            <option value="low_stock">{lang === 'ar' ? 'مخزون منخفض (1–5)' : 'Low Stock (1–5)'}</option>
            <option value="out_of_stock">{lang === 'ar' ? 'نفد المخزون (0)' : 'Out of Stock (0)'}</option>
          </select>

          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="min-h-[42px] rounded-xl bg-[#101010] border border-[#D4AF37]/20 px-3 text-xs text-[#ECEAE2] focus:border-[#D4AF37] focus:outline-none"
          >
            <option value="newest">{lang === 'ar' ? 'الترتيب: الأحدث' : 'Sort: Newest'}</option>
            <option value="price_desc">{lang === 'ar' ? 'الترتيب: الأعلى سعراً' : 'Sort: Highest Price'}</option>
            <option value="best_selling">{lang === 'ar' ? 'الترتيب: الأكثر مبيعاً' : 'Sort: Best Selling'}</option>
            <option value="stock_asc">{lang === 'ar' ? 'الترتيب: الأقل مخزوناً' : 'Sort: Lowest Stock'}</option>
          </select>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <EmptyState
          icon={<Package className="w-6 h-6" strokeWidth={1.3} />}
          title={lang === 'ar' ? 'لا توجد منتجات مطابقة' : 'No Matching Products'}
          description={
            lang === 'ar'
              ? 'جرّب تعديل خيارات البحث أو أضف منتجاً جديداً للمتجر.'
              : 'Try adjusting your filters or create a new luxury piece.'
          }
          action={
            <button
              type="button"
              onClick={openCreate}
              className="min-h-[44px] px-5 rounded-xl bg-gold-gradient text-[#090909] text-xs font-bold cursor-pointer"
            >
              + {lang === 'ar' ? 'إضافة منتج جديد' : 'Add Product'}
            </button>
          }
        />
      ) : (
        <>
          {/* Desktop Crisp Sortable Data Table (md+) */}
          <div className="hidden md:block rounded-2xl bg-[#161616] border border-[#D4AF37]/20 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse">
                <thead>
                  <tr className="border-b border-[#D4AF37]/15 bg-[#121212] text-[11.5px] text-[#A3A3A3] font-semibold">
                    <th className="py-3.5 px-4 text-start">
                      {lang === 'ar' ? 'المنتج' : 'Product'}
                    </th>
                    <th className="py-3.5 px-3 text-start">
                      {lang === 'ar' ? 'القسم' : 'Category'}
                    </th>
                    <th className="py-3.5 px-3 text-start">
                      {lang === 'ar' ? 'السعر' : 'Price'}
                    </th>
                    <th className="py-3.5 px-3 text-start">
                      {lang === 'ar' ? 'المخزون' : 'Inventory'}
                    </th>
                    <th className="py-3.5 px-3 text-start">
                      {lang === 'ar' ? 'الحالة' : 'Status'}
                    </th>
                    <th className="py-3.5 px-4 text-end">
                      {lang === 'ar' ? 'إجراءات سريعة' : 'Quick Actions'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D4AF37]/10 text-xs">
                  {filteredProducts.map((product) => {
                    const stockBadge = getStockBadge(product.stock);
                    return (
                      <tr
                        key={product.id}
                        className="hover:bg-[#D4AF37]/[0.03] transition-colors"
                      >
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3 min-w-[220px]">
                            <div className="w-12 h-12 rounded-xl bg-[#090909] border border-[#D4AF37]/18 p-1.5 flex items-center justify-center shrink-0">
                              <img
                                src={product.image || FALLBACK_PRODUCT_IMAGE}
                                onError={(e) => {
                                  e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                                }}
                                alt={product.name[lang]}
                                className="max-w-full max-h-full object-contain"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-[#F5F5F0] truncate max-w-[220px]">
                                {product.name[lang]}
                              </p>
                              <p className="text-[10.5px] text-[#8E8E8E] font-mono mt-0.5">
                                {product.sku}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-3 text-[#D4D4CE] whitespace-nowrap">
                          {getCategoryLabel(product.category)}
                        </td>

                        <td className="py-3.5 px-3 whitespace-nowrap tabular-nums">
                          <span className="font-bold text-[#F3D578]">
                            {formatPrice(product.price, lang, settings.currency)}
                          </span>
                          {product.compareAtPrice && product.compareAtPrice > product.price && (
                            <span className="block text-[10.5px] text-[#737373] line-through">
                              {formatPrice(product.compareAtPrice, lang, settings.currency)}
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-3 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <div className="inline-flex items-center rounded-lg bg-[#101010] border border-[#D4AF37]/20">
                              <button
                                type="button"
                                onClick={() => adjustProductStock(product.id, -1)}
                                aria-label="Decrease stock"
                                className="w-7 h-7 flex items-center justify-center text-[#A3A3A3] hover:text-[#F3D578] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center font-bold text-[#F5F5F0] tabular-nums">
                                {product.stock}
                              </span>
                              <button
                                type="button"
                                onClick={() => adjustProductStock(product.id, 1)}
                                aria-label="Increase stock"
                                className="w-7 h-7 flex items-center justify-center text-[#A3A3A3] hover:text-[#F3D578] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <StatusBadge tone={stockBadge.tone} label={stockBadge.label} />
                          </div>
                        </td>

                        <td className="py-3.5 px-3 whitespace-nowrap">
                          <StatusBadge
                            tone={product.isVisible ? 'emerald' : 'neutral'}
                            label={
                              product.isVisible
                                ? lang === 'ar'
                                  ? 'منشور'
                                  : 'Published'
                                : lang === 'ar'
                                  ? 'مخفي'
                                  : 'Hidden'
                            }
                          />
                        </td>

                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              title={lang === 'ar' ? 'الأكثر مبيعاً' : 'Toggle Best Seller'}
                              onClick={() => toggleProductBestSeller(product.id)}
                              className={`w-9 h-9 rounded-lg border flex items-center justify-center transition cursor-pointer ${
                                product.isBestSeller
                                  ? 'bg-[#D4AF37]/18 border-[#D4AF37]/55 text-[#F3D578]'
                                  : 'bg-[#101010] border-white/10 text-[#737373] hover:text-[#F3D578]'
                              }`}
                            >
                              <Star
                                className={`w-4 h-4 ${
                                  product.isBestSeller ? 'fill-[#D4AF37]' : ''
                                }`}
                                strokeWidth={1.4}
                              />
                            </button>

                            <button
                              type="button"
                              title={lang === 'ar' ? 'إظهار / إخفاء' : 'Toggle Visibility'}
                              onClick={() => toggleProductVisibility(product.id)}
                              className="w-9 h-9 rounded-lg bg-[#101010] border border-white/10 flex items-center justify-center text-[#A3A3A3] hover:text-[#F3D578] hover:border-[#D4AF37]/40 transition cursor-pointer"
                            >
                              {product.isVisible ? (
                                <Eye className="w-4 h-4" strokeWidth={1.4} />
                              ) : (
                                <EyeOff className="w-4 h-4" strokeWidth={1.4} />
                              )}
                            </button>

                            <button
                              type="button"
                              title={lang === 'ar' ? 'نسخ المنتج' : 'Duplicate'}
                              onClick={() => duplicateProduct(product.id)}
                              className="w-9 h-9 rounded-lg bg-[#101010] border border-white/10 flex items-center justify-center text-[#A3A3A3] hover:text-[#F3D578] hover:border-[#D4AF37]/40 transition cursor-pointer"
                            >
                              <Copy className="w-4 h-4" strokeWidth={1.4} />
                            </button>

                            <button
                              type="button"
                              title={lang === 'ar' ? 'تعديل' : 'Edit'}
                              onClick={() => openEdit(product)}
                              className="w-9 h-9 rounded-lg bg-[#101010] border border-[#D4AF37]/25 flex items-center justify-center text-[#F3D578] hover:bg-[#D4AF37]/15 transition cursor-pointer"
                            >
                              <Edit3 className="w-4 h-4" strokeWidth={1.4} />
                            </button>

                            <button
                              type="button"
                              title={lang === 'ar' ? 'حذف' : 'Delete'}
                              onClick={() => setDeletingProduct(product)}
                              className="w-9 h-9 rounded-lg bg-[#101010] border border-red-500/20 flex items-center justify-center text-red-400 hover:bg-red-500/15 transition cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" strokeWidth={1.4} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Stacked Luxury Product Cards (< md) */}
          <div className="md:hidden space-y-3.5">
            {filteredProducts.map((product) => {
              const stockBadge = getStockBadge(product.stock);
              return (
                <div
                  key={product.id}
                  className="rounded-2xl bg-[#161616] border border-[#D4AF37]/22 p-4 space-y-3.5"
                >
                  <div className="flex gap-3.5">
                    <div className="w-20 h-20 rounded-xl bg-[#090909] border border-[#D4AF37]/18 p-2 flex items-center justify-center shrink-0">
                      <img
                        src={product.image || FALLBACK_PRODUCT_IMAGE}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                        }}
                        alt={product.name[lang]}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#F5F5F0] line-clamp-1">
                          {product.name[lang]}
                        </h3>
                        <StatusBadge
                          tone={product.isVisible ? 'emerald' : 'neutral'}
                          label={
                            product.isVisible
                              ? lang === 'ar'
                                ? 'منشور'
                                : 'Live'
                              : lang === 'ar'
                                ? 'مخفي'
                                : 'Draft'
                          }
                        />
                      </div>
                      <p className="text-[11px] text-[#8E8E8E] font-mono mt-0.5">
                        {product.sku} · {getCategoryLabel(product.category)}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-base font-extrabold text-[#F3D578] tabular-nums">
                          {formatPrice(product.price, lang, settings.currency)}
                        </span>
                        <StatusBadge tone={stockBadge.tone} label={stockBadge.label} />
                      </div>
                    </div>
                  </div>

                  {/* Mobile Touch Ergonomic Controls */}
                  <div className="pt-3 border-t border-[#D4AF37]/12 flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center rounded-xl bg-[#101010] border border-[#D4AF37]/20">
                      <button
                        type="button"
                        onClick={() => adjustProductStock(product.id, -1)}
                        className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#D4D4CE] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2 text-xs font-bold tabular-nums">
                        {product.stock}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustProductStock(product.id, 1)}
                        className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#D4D4CE] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleProductBestSeller(product.id)}
                        className={`min-w-[40px] min-h-[40px] rounded-xl border flex items-center justify-center cursor-pointer ${
                          product.isBestSeller
                            ? 'bg-[#D4AF37]/18 border-[#D4AF37]/50 text-[#F3D578]'
                            : 'bg-[#101010] border-white/10 text-[#A3A3A3]'
                        }`}
                      >
                        <Star
                          className={`w-4 h-4 ${
                            product.isBestSeller ? 'fill-[#D4AF37]' : ''
                          }`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleProductVisibility(product.id)}
                        className="min-w-[40px] min-h-[40px] rounded-xl bg-[#101010] border border-white/10 flex items-center justify-center text-[#A3A3A3] cursor-pointer"
                      >
                        {product.isVisible ? (
                          <Eye className="w-4 h-4" />
                        ) : (
                          <EyeOff className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => duplicateProduct(product.id)}
                        className="min-w-[40px] min-h-[40px] rounded-xl bg-[#101010] border border-white/10 flex items-center justify-center text-[#A3A3A3] cursor-pointer"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEdit(product)}
                        className="min-w-[40px] min-h-[40px] rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#F3D578] cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingProduct(product)}
                        className="min-w-[40px] min-h-[40px] rounded-xl bg-red-500/12 border border-red-500/25 flex items-center justify-center text-red-400 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Slide-Over Add/Edit Form */}
      <ProductFormModal
        open={formOpen}
        editingProduct={editingProduct}
        onClose={() => setFormOpen(false)}
      />

      {/* Safe Delete Confirmation Modal (with Undo Toast on confirm) */}
      <ConfirmDialog
        open={Boolean(deletingProduct)}
        title={lang === 'ar' ? 'تأكيد حذف المنتج' : 'Confirm Product Deletion'}
        description={
          deletingProduct
            ? lang === 'ar'
              ? `هل أنت متأكد من حذف "${deletingProduct.name.ar}"؟ سيتم إزالته من المتجر فوراً مع إمكانية التراجع من الإشعار.`
              : `Are you sure you want to delete "${deletingProduct.name.en}"? You can undo immediately from the toast notification.`
            : ''
        }
        confirmLabel={lang === 'ar' ? 'نعم، احذف المنتج' : 'Delete Product'}
        cancelLabel={lang === 'ar' ? 'إلغاء' : 'Cancel'}
        variant="danger"
        onCancel={() => setDeletingProduct(null)}
        onConfirm={() => {
          if (deletingProduct) {
            deleteProduct(deletingProduct.id);
            setDeletingProduct(null);
          }
        }}
      />
    </div>
  );
}
