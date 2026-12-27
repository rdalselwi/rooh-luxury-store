import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ImagePlus, Link as LinkIcon, Save, Upload, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { FALLBACK_PRODUCT_IMAGE } from '../../data/seedData';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import type { Product, ProductBadgeKey } from '../../types/store';

interface ProductFormModalProps {
  open: boolean;
  editingProduct: Product | null;
  onClose: () => void;
}

interface FormErrors {
  nameAr?: string;
  nameEn?: string;
  sku?: string;
  price?: string;
  compareAtPrice?: string;
  stock?: string;
  rating?: string;
  image?: string;
}

const ALL_BADGES: { key: ProductBadgeKey; ar: string; en: string }[] = [
  { key: 'bestseller', ar: 'الأكثر مبيعاً', en: 'Best Seller' },
  { key: 'exclusive', ar: 'حصري', en: 'Exclusive' },
  { key: 'new', ar: 'جديد', en: 'New' },
  { key: 'discount', ar: 'خصم', en: 'Discount' },
];

export function ProductFormModal({
  open,
  editingProduct,
  onClose,
}: ProductFormModalProps) {
  const { lang, isRtl, categories, addProduct, updateProduct } = useStore();
  useBodyScrollLock(open);

  const [nameAr, setNameAr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [subtitleAr, setSubtitleAr] = useState('');
  const [subtitleEn, setSubtitleEn] = useState('');
  const [descriptionAr, setDescriptionAr] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [category, setCategory] = useState('watches');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState('');
  const [compareAtPrice, setCompareAtPrice] = useState('');
  const [stock, setStock] = useState('10');
  const [rating, setRating] = useState('5.0');
  const [isVisible, setIsVisible] = useState(true);
  const [badges, setBadges] = useState<ProductBadgeKey[]>([]);
  const [image, setImage] = useState('');
  const [imageMode, setImageMode] = useState<'url' | 'upload'>('upload');
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (!open) return;
    if (editingProduct) {
      setNameAr(editingProduct.name.ar);
      setNameEn(editingProduct.name.en);
      setSubtitleAr(editingProduct.subtitle.ar);
      setSubtitleEn(editingProduct.subtitle.en);
      setDescriptionAr(editingProduct.description.ar);
      setDescriptionEn(editingProduct.description.en);
      setCategory(editingProduct.category);
      setSku(editingProduct.sku);
      setPrice(String(editingProduct.price));
      setCompareAtPrice(
        editingProduct.compareAtPrice ? String(editingProduct.compareAtPrice) : '',
      );
      setStock(String(editingProduct.stock));
      setRating(String(editingProduct.rating));
      setIsVisible(editingProduct.isVisible);
      setBadges(editingProduct.badges);
      setImage(editingProduct.image);
    } else {
      setNameAr('');
      setNameEn('');
      setSubtitleAr('');
      setSubtitleEn('');
      setDescriptionAr('');
      setDescriptionEn('');
      setCategory(categories[0]?.id ?? 'watches');
      setSku(`ROOH-${Math.floor(1000 + Math.random() * 9000)}`);
      setPrice('');
      setCompareAtPrice('');
      setStock('12');
      setRating('5.0');
      setIsVisible(true);
      setBadges(['new']);
      setImage(FALLBACK_PRODUCT_IMAGE);
    }
    setErrors({});
  }, [open, editingProduct, categories]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const toggleBadge = (key: ProductBadgeKey) => {
    setBadges((prev) =>
      prev.includes(key) ? prev.filter((b) => b !== key) : [...prev, key],
    );
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        image:
          lang === 'ar'
            ? 'يرجى اختيار ملف صورة صالح (PNG, JPG, WebP).'
            : 'Please select a valid image file.',
      }));
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        image:
          lang === 'ar'
            ? 'حجم الصورة يتجاوز الحد الأقصى (2 ميجابايت).'
            : 'Image exceeds maximum size of 2MB.',
      }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
        setErrors((prev) => ({ ...prev, image: undefined }));
      }
    };
    reader.readAsDataURL(file);
  };

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!nameAr.trim()) {
      next.nameAr = lang === 'ar' ? 'اسم المنتج بالعربية مطلوب.' : 'Arabic name is required.';
    }
    if (!nameEn.trim()) {
      next.nameEn = lang === 'ar' ? 'اسم المنتج بالإنجليزية مطلوب.' : 'English name is required.';
    }
    if (!sku.trim()) {
      next.sku = lang === 'ar' ? 'رمز المنتج SKU مطلوب.' : 'SKU is required.';
    }
    const numPrice = Number(price);
    if (!price.trim() || Number.isNaN(numPrice) || numPrice <= 0) {
      next.price =
        lang === 'ar'
          ? 'يرجى إدخال سعر صحيح أكبر من صفر.'
          : 'Enter a valid positive price.';
    }
    if (compareAtPrice.trim()) {
      const numCompare = Number(compareAtPrice);
      if (Number.isNaN(numCompare) || numCompare <= numPrice) {
        next.compareAtPrice =
          lang === 'ar'
            ? 'السعر قبل الخصم يجب أن يكون أكبر من السعر الحالي.'
            : 'Compare-at price must exceed current price.';
      }
    }
    const numStock = Number(stock);
    if (
      stock.trim() === '' ||
      Number.isNaN(numStock) ||
      numStock < 0 ||
      !Number.isInteger(numStock)
    ) {
      next.stock =
        lang === 'ar'
          ? 'يرجى إدخال كمية مخزون صحيحة (0 أو أكثر).'
          : 'Enter a valid non-negative stock integer.';
    }
    const numRating = Number(rating);
    if (Number.isNaN(numRating) || numRating < 1 || numRating > 5) {
      next.rating =
        lang === 'ar' ? 'التقييم يجب أن يكون بين 1 و 5.' : 'Rating must be between 1 and 5.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const numPrice = Number(price);
    const numCompare = compareAtPrice.trim() ? Number(compareAtPrice) : undefined;
    const numStock = Number(stock);
    const numRating = Number(rating);

    const payload = {
      sku: sku.trim().toUpperCase(),
      name: { ar: nameAr.trim(), en: nameEn.trim() },
      subtitle: {
        ar: subtitleAr.trim() || 'إصدار رُوح الملكي الفاخر',
        en: subtitleEn.trim() || 'ROOH Royal Signature Edition',
      },
      description: {
        ar: descriptionAr.trim() || nameAr.trim(),
        en: descriptionEn.trim() || nameEn.trim(),
      },
      category,
      price: numPrice,
      compareAtPrice: numCompare,
      stock: numStock,
      rating: numRating,
      image: image.trim() || FALLBACK_PRODUCT_IMAGE,
      isVisible,
      isBestSeller: badges.includes('bestseller'),
      isExclusive: badges.includes('exclusive') || category === 'exclusive',
      badges,
      specs: editingProduct?.specs ?? [
        { label: { ar: 'الأصالة', en: 'Authenticity' }, value: { ar: 'ضمان رُوح الملكي 100%', en: '100% ROOH Certified' } },
        { label: { ar: 'التغليف', en: 'Presentation' }, value: { ar: 'صندوق ملكي فاخر', en: 'Royal Signature Box' } },
      ],
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, payload);
    } else {
      addProduct(payload);
    }
    onClose();
  };

  const drawerSide = isRtl ? 'left-0 border-r' : 'right-0 border-l';
  const hiddenX = isRtl ? '-100%' : '100%';

  return (
    <AnimatePresence>
      {open && (
        <div
          id="product-form-modal"
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[65] flex"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: hiddenX }}
            animate={{ x: 0 }}
            exit={{ x: hiddenX }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 bottom-0 ${drawerSide} w-full md:max-w-[640px] bg-[#111111] border-[#D4AF37]/28 shadow-[0_0_70px_rgba(0,0,0,0.92)] z-10 flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]`}
          >
            {/* Sticky Header */}
            <div className="px-5 sm:px-6 py-4 border-b border-[#D4AF37]/16 flex items-center justify-between shrink-0">
              <div>
                <h2 className="text-lg font-bold text-gold-gradient">
                  {editingProduct
                    ? lang === 'ar'
                      ? 'تعديل بيانات المنتج'
                      : 'Edit Luxury Product'
                    : lang === 'ar'
                      ? 'إضافة منتج فاخر جديد'
                      : 'Add New Luxury Product'}
                </h2>
                <p className="text-xs text-[#8E8E8E]">
                  {lang === 'ar'
                    ? 'تظهر التغييرات فوراً في واجهة المتجر المباشر.'
                    : 'Changes reflect immediately on the live storefront.'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#A3A3A3] hover:text-[#F3D578] hover:bg-white/5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Body */}
            <form
              id="product-crud-form"
              onSubmit={handleSubmit}
              className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5"
            >
              {/* Image Manager with Live Square Preview */}
              <div className="rounded-2xl bg-[#161616] border border-[#D4AF37]/20 p-4">
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <div className="w-28 h-28 rounded-2xl bg-[#090909] border border-[#D4AF37]/25 p-3 flex items-center justify-center shrink-0">
                    <img
                      src={image || FALLBACK_PRODUCT_IMAGE}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                      }}
                      alt="Product preview"
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 w-full space-y-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setImageMode('upload')}
                        className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition ${
                          imageMode === 'upload'
                            ? 'bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F3D578]'
                            : 'bg-[#101010] border border-white/10 text-[#A3A3A3]'
                        }`}
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{lang === 'ar' ? 'رفع صورة' : 'Upload Image'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setImageMode('url')}
                        className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition ${
                          imageMode === 'url'
                            ? 'bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F3D578]'
                            : 'bg-[#101010] border border-white/10 text-[#A3A3A3]'
                        }`}
                      >
                        <LinkIcon className="w-3.5 h-3.5" />
                        <span>{lang === 'ar' ? 'رابط URL' : 'Paste URL'}</span>
                      </button>
                    </div>

                    {imageMode === 'upload' ? (
                      <label className="flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-xl border border-dashed border-[#D4AF37]/40 bg-[#101010] hover:bg-[#D4AF37]/8 text-xs text-[#D4D4CE] cursor-pointer transition">
                        <ImagePlus className="w-4 h-4 text-[#D4AF37]" />
                        <span>
                          {lang === 'ar'
                            ? 'اختر صورة PNG / WebP / JPG (بحد أقصى 2MB)'
                            : 'Choose PNG / WebP / JPG (max 2MB)'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>
                    ) : (
                      <input
                        type="url"
                        dir="ltr"
                        value={image.startsWith('data:') ? '' : image}
                        onChange={(e) => setImage(e.target.value)}
                        placeholder="https://example.com/luxury-watch.png"
                        className="w-full min-h-[46px] rounded-xl bg-[#101010] border border-[#D4AF37]/25 focus:border-[#D4AF37] px-3.5 text-sm text-[#F5F5F0] focus:outline-none"
                      />
                    )}
                    {errors.image && (
                      <p className="text-xs text-red-400">{errors.image}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Names AR & EN */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
                    {lang === 'ar' ? 'اسم المنتج (عربي) *' : 'Product Name (AR) *'}
                  </label>
                  <input
                    id="product-name-ar-input"
                    type="text"
                    value={nameAr}
                    onChange={(e) => setNameAr(e.target.value)}
                    placeholder="مثال: ساعة الزمرد الملكية"
                    className="w-full min-h-[46px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] px-3.5 text-sm text-[#F5F5F0] focus:outline-none"
                  />
                  {errors.nameAr && (
                    <p className="mt-1 text-xs text-red-400">{errors.nameAr}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
                    {lang === 'ar' ? 'اسم المنتج (إنجليزي) *' : 'Product Name (EN) *'}
                  </label>
                  <input
                    id="product-name-en-input"
                    type="text"
                    dir="ltr"
                    value={nameEn}
                    onChange={(e) => setNameEn(e.target.value)}
                    placeholder="e.g. Royal Emerald Timepiece"
                    className="w-full min-h-[46px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] px-3.5 text-sm text-[#F5F5F0] focus:outline-none"
                  />
                  {errors.nameEn && (
                    <p className="mt-1 text-xs text-red-400">{errors.nameEn}</p>
                  )}
                </div>
              </div>

              {/* Category, SKU, Visibility */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
                    {lang === 'ar' ? 'القسم' : 'Category'}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full min-h-[46px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] px-3.5 text-sm text-[#F5F5F0] focus:outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
                    {lang === 'ar' ? 'رمز المخزون SKU *' : 'SKU *'}
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    className="w-full min-h-[46px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] px-3.5 text-sm text-[#F5F5F0] font-mono focus:outline-none"
                  />
                  {errors.sku && (
                    <p className="mt-1 text-xs text-red-400">{errors.sku}</p>
                  )}
                </div>
              </div>

              {/* Price, Compare-at, Stock, Rating */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
                    {lang === 'ar' ? 'السعر (ر.س) *' : 'Price (SAR) *'}
                  </label>
                  <input
                    id="product-price-input"
                    type="number"
                    min="1"
                    step="1"
                    dir="ltr"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full min-h-[46px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] px-3 text-sm text-[#F5F5F0] tabular-nums focus:outline-none"
                  />
                  {errors.price && (
                    <p className="mt-1 text-[11px] text-red-400">{errors.price}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
                    {lang === 'ar' ? 'قبل الخصم' : 'Compare At'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    dir="ltr"
                    value={compareAtPrice}
                    onChange={(e) => setCompareAtPrice(e.target.value)}
                    placeholder="—"
                    className="w-full min-h-[46px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] px-3 text-sm text-[#F5F5F0] tabular-nums focus:outline-none"
                  />
                  {errors.compareAtPrice && (
                    <p className="mt-1 text-[11px] text-red-400">
                      {errors.compareAtPrice}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
                    {lang === 'ar' ? 'المخزون *' : 'Stock *'}
                  </label>
                  <input
                    id="product-stock-input"
                    type="number"
                    min="0"
                    step="1"
                    dir="ltr"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="w-full min-h-[46px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] px-3 text-sm text-[#F5F5F0] tabular-nums focus:outline-none"
                  />
                  {errors.stock && (
                    <p className="mt-1 text-[11px] text-red-400">{errors.stock}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
                    {lang === 'ar' ? 'التقييم' : 'Rating'}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    step="0.1"
                    dir="ltr"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="w-full min-h-[46px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] px-3 text-sm text-[#F5F5F0] tabular-nums focus:outline-none"
                  />
                  {errors.rating && (
                    <p className="mt-1 text-[11px] text-red-400">{errors.rating}</p>
                  )}
                </div>
              </div>

              {/* Badges & Visibility Toggle */}
              <div className="rounded-2xl bg-[#161616] border border-[#D4AF37]/18 p-4 space-y-4">
                <div>
                  <span className="block text-xs font-semibold text-[#D4D4CE] mb-2">
                    {lang === 'ar' ? 'شارات المنتج' : 'Product Badges'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {ALL_BADGES.map((b) => {
                      const selected = badges.includes(b.key);
                      return (
                        <button
                          key={b.key}
                          type="button"
                          onClick={() => toggleBadge(b.key)}
                          className={`min-h-[38px] px-3.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                            selected
                              ? 'bg-gold-gradient text-[#090909]'
                              : 'bg-[#101010] border border-[#D4AF37]/20 text-[#A3A3A3] hover:text-[#F5F5F0]'
                          }`}
                        >
                          {lang === 'ar' ? b.ar : b.en}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="flex items-center justify-between gap-3 pt-3 border-t border-[#D4AF37]/12 cursor-pointer">
                  <div>
                    <span className="block text-xs font-bold text-[#F5F5F0]">
                      {isVisible
                        ? lang === 'ar'
                          ? 'منشور في المتجر'
                          : 'Published on Storefront'
                        : lang === 'ar'
                          ? 'مسودة مخفية'
                          : 'Hidden Draft'}
                    </span>
                    <span className="block text-[11px] text-[#8E8E8E]">
                      {lang === 'ar'
                        ? 'التحكم في ظهور المنتج للعملاء لحظياً'
                        : 'Controls instant storefront visibility'}
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isVisible}
                    onChange={(e) => setIsVisible(e.target.checked)}
                    className="w-5 h-5 accent-[#D4AF37] cursor-pointer"
                  />
                </label>
              </div>

              {/* Short & Full Descriptions (AR & EN) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
                    {lang === 'ar' ? 'وصف مختصر (عربي)' : 'Short Subtitle (AR)'}
                  </label>
                  <input
                    type="text"
                    value={subtitleAr}
                    onChange={(e) => setSubtitleAr(e.target.value)}
                    placeholder="ذهب عيار 18 قيراط..."
                    className="w-full min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] px-3.5 text-sm text-[#F5F5F0] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
                    {lang === 'ar' ? 'وصف مختصر (إنجليزي)' : 'Short Subtitle (EN)'}
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={subtitleEn}
                    onChange={(e) => setSubtitleEn(e.target.value)}
                    placeholder="18K Gold Edition..."
                    className="w-full min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] px-3.5 text-sm text-[#F5F5F0] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
                    {lang === 'ar' ? 'الوصف الكامل (عربي)' : 'Full Description (AR)'}
                  </label>
                  <textarea
                    rows={3}
                    value={descriptionAr}
                    onChange={(e) => setDescriptionAr(e.target.value)}
                    className="w-full rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] p-3 text-sm text-[#F5F5F0] focus:outline-none resize-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
                    {lang === 'ar' ? 'الوصف الكامل (إنجليزي)' : 'Full Description (EN)'}
                  </label>
                  <textarea
                    rows={3}
                    dir="ltr"
                    value={descriptionEn}
                    onChange={(e) => setDescriptionEn(e.target.value)}
                    className="w-full rounded-xl bg-[#161616] border border-[#D4AF37]/22 focus:border-[#D4AF37] p-3 text-sm text-[#F5F5F0] focus:outline-none resize-none"
                  />
                </div>
              </div>
            </form>

            {/* Sticky Footer Actions */}
            <div className="px-5 sm:px-6 py-4 border-t border-[#D4AF37]/16 bg-[#0E0E0E] flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[46px] px-5 rounded-xl border border-[#D4AF37]/25 text-xs font-semibold text-[#D4D4CE] hover:bg-white/5 cursor-pointer"
              >
                {lang === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                id="save-product-submit-btn"
                type="submit"
                form="product-crud-form"
                className="btn-shimmer min-h-[46px] px-6 rounded-xl bg-gold-gradient text-[#090909] text-sm font-bold inline-flex items-center gap-2 shadow-[0_8px_24px_rgba(212,175,55,0.28)] cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>
                  {editingProduct
                    ? lang === 'ar'
                      ? 'حفظ التغييرات'
                      : 'Save Changes'
                    : lang === 'ar'
                      ? 'نشر المنتج الآن'
                      : 'Publish Product'}
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
