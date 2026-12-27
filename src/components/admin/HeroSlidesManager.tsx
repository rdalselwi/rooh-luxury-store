import { useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Edit3,
  Eye,
  EyeOff,
  Plus,
  Save,
  Trash2,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { FALLBACK_PRODUCT_IMAGE, HERO_ASSETS } from '../../data/seedData';
import type { HeroSlide, TrustIconKey } from '../../types/store';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { StatusBadge } from '../ui/StatusBadge';

const TRUST_ICONS: { key: TrustIconKey; label: string }[] = [
  { key: 'package', label: 'Package / Gift' },
  { key: 'truck', label: 'Express Truck' },
  { key: 'shield', label: 'Authenticity Shield' },
  { key: 'headphones', label: '24/7 Concierge' },
  { key: 'award', label: 'Royal Award' },
  { key: 'sparkles', label: 'Luxury Sparkles' },
];

export function HeroSlidesManager() {
  const {
    lang,
    heroSlides,
    trustItems,
    categories,
    addHeroSlide,
    updateHeroSlide,
    deleteHeroSlide,
    reorderHeroSlide,
    updateTrustItem,
    pushToast,
  } = useStore();

  const sortedSlides = [...heroSlides].sort((a, b) => a.order - b.order);

  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);
  const [creating, setCreating] = useState(false);
  const [deletingSlide, setDeletingSlide] = useState<HeroSlide | null>(null);

  // Slide form fields
  const [headlineAr, setHeadlineAr] = useState('');
  const [headlineEn, setHeadlineEn] = useState('');
  const [subtitleAr, setSubtitleAr] = useState('');
  const [subtitleEn, setSubtitleEn] = useState('');
  const [primaryCtaAr, setPrimaryCtaAr] = useState('');
  const [primaryCtaEn, setPrimaryCtaEn] = useState('');
  const [targetCategory, setTargetCategory] = useState('all');
  const [fgImage, setFgImage] = useState<string>(HERO_ASSETS.watchChronograph);
  const [mgImage, setMgImage] = useState<string>(HERO_ASSETS.perfumeOudRoyal);
  const [isActive, setIsActive] = useState(true);

  const openEditor = (slide?: HeroSlide) => {
    if (slide) {
      setEditingSlide(slide);
      setCreating(false);
      setHeadlineAr(slide.headline.ar);
      setHeadlineEn(slide.headline.en);
      setSubtitleAr(slide.subtitle.ar);
      setSubtitleEn(slide.subtitle.en);
      setPrimaryCtaAr(slide.primaryCta.ar);
      setPrimaryCtaEn(slide.primaryCta.en);
      setTargetCategory(slide.targetCategory);
      setFgImage(slide.foregroundItem.image);
      setMgImage(slide.midgroundItem.image);
      setIsActive(slide.isActive);
    } else {
      setEditingSlide(null);
      setCreating(true);
      setHeadlineAr('');
      setHeadlineEn('');
      setSubtitleAr('');
      setSubtitleEn('');
      setPrimaryCtaAr('اكتشف المجموعة');
      setPrimaryCtaEn('Explore Collection');
      setTargetCategory('all');
      setFgImage(HERO_ASSETS.watchChronograph);
      setMgImage(HERO_ASSETS.perfumeOudRoyal);
      setIsActive(true);
    }
  };

  const handleSaveSlide = (e: FormEvent) => {
    e.preventDefault();
    if (!headlineAr.trim() || !headlineEn.trim()) return;

    const payload = {
      headline: { ar: headlineAr.trim(), en: headlineEn.trim() },
      subtitle: {
        ar: subtitleAr.trim() || 'الفخامة والأصالة في كل تفصيل',
        en: subtitleEn.trim() || 'Timeless prestige in every detail',
      },
      primaryCta: {
        ar: primaryCtaAr.trim() || 'اكتشف المجموعة',
        en: primaryCtaEn.trim() || 'Explore Collection',
      },
      secondaryCta: { ar: 'عرض الكتالوج', en: 'View Catalog' },
      targetCategory,
      isActive,
      foregroundItem: {
        image: fgImage.trim() || HERO_ASSETS.watchChronograph,
        alt: { ar: headlineAr.trim(), en: headlineEn.trim() },
        productId: editingSlide?.foregroundItem.productId ?? 'royal-chronograph-watch',
      },
      midgroundItem: {
        image: mgImage.trim() || HERO_ASSETS.perfumeOudRoyal,
        alt: { ar: headlineAr.trim(), en: headlineEn.trim() },
        productId: editingSlide?.midgroundItem.productId ?? 'royal-oud-musk-perfume',
      },
    };

    if (editingSlide) {
      updateHeroSlide(editingSlide.id, payload);
    } else {
      addHeroSlide(payload);
    }
    setEditingSlide(null);
    setCreating(false);
  };

  return (
    <div className="space-y-6">
      {/* Hero Slides Manager */}
      <div className="rounded-2xl bg-[#161616] border border-[#D4AF37]/20 p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#F5F5F0]">
              {lang === 'ar'
                ? 'شرائح البانر الرئيسي (Hero Slider)'
                : 'Storefront Hero Slides'}
            </h2>
            <p className="text-xs text-[#8E8E8E] mt-0.5">
              {lang === 'ar'
                ? 'تحكم بالعناوين، صور الساعة والعطر، والترتيب مع تحديث لحظي للمتجر.'
                : 'Edit headlines, foreground/midground cutouts, and slide order live.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => openEditor()}
            className="btn-shimmer min-h-[44px] px-4 rounded-xl bg-gold-gradient text-[#090909] text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" strokeWidth={2.2} />
            <span>{lang === 'ar' ? 'إضافة شريحة بنر' : 'Add Hero Slide'}</span>
          </button>
        </div>

        {/* Inline Slide Editor Form */}
        {(creating || editingSlide) && (
          <form
            onSubmit={handleSaveSlide}
            className="rounded-2xl bg-[#111111] border border-[#D4AF37]/35 p-5 space-y-4"
          >
            <h3 className="text-sm font-bold text-[#F3D578]">
              {editingSlide
                ? lang === 'ar'
                  ? 'تعديل الشريحة'
                  : 'Edit Hero Slide'
                : lang === 'ar'
                  ? 'إنشاء شريحة جديدة'
                  : 'Create Hero Slide'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                type="text"
                required
                value={headlineAr}
                onChange={(e) => setHeadlineAr(e.target.value)}
                placeholder={lang === 'ar' ? 'العنوان الرئيسي (عربي) *' : 'Headline (AR) *'}
                className="min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
              />
              <input
                type="text"
                dir="ltr"
                required
                value={headlineEn}
                onChange={(e) => setHeadlineEn(e.target.value)}
                placeholder="Headline (EN) *"
                className="min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
              />
              <input
                type="text"
                value={subtitleAr}
                onChange={(e) => setSubtitleAr(e.target.value)}
                placeholder={lang === 'ar' ? 'النص الفرعي (عربي)' : 'Subtitle (AR)'}
                className="min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
              />
              <input
                type="text"
                dir="ltr"
                value={subtitleEn}
                onChange={(e) => setSubtitleEn(e.target.value)}
                placeholder="Subtitle (EN)"
                className="min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
              />
              <input
                type="text"
                value={primaryCtaAr}
                onChange={(e) => setPrimaryCtaAr(e.target.value)}
                placeholder={lang === 'ar' ? 'نص الزر الأساسي (عربي)' : 'Primary CTA (AR)'}
                className="min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
              />
              <input
                type="text"
                dir="ltr"
                value={primaryCtaEn}
                onChange={(e) => setPrimaryCtaEn(e.target.value)}
                placeholder="Primary CTA (EN)"
                className="min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
              />
              <select
                value={targetCategory}
                onChange={(e) => setTargetCategory(e.target.value)}
                className="min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
              >
                <option value="all">{lang === 'ar' ? 'الربط: كل المنتجات' : 'Link: All Products'}</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name[lang]}
                  </option>
                ))}
              </select>
              <label className="flex items-center gap-2.5 px-3 min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/20 text-xs text-[#D4D4CE] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 accent-[#D4AF37]"
                />
                <span>{lang === 'ar' ? 'مفعّلة في الواجهة' : 'Active on Storefront'}</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] text-[#A3A3A3] mb-1">
                  {lang === 'ar' ? 'رابط صورة الساعة الأمامية (PNG/WebP)' : 'Foreground Watch Image URL'}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={fgImage.startsWith('data:') ? '' : fgImage}
                  onChange={(e) => setFgImage(e.target.value || HERO_ASSETS.watchChronograph)}
                  placeholder="Default ROOH Watch Cutout (or paste HTTPS URL)"
                  className="w-full min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 px-3.5 text-xs text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#A3A3A3] mb-1">
                  {lang === 'ar' ? 'رابط صورة العطر الخلفية (PNG/WebP)' : 'Midground Perfume Image URL'}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={mgImage.startsWith('data:') ? '' : mgImage}
                  onChange={(e) => setMgImage(e.target.value || HERO_ASSETS.perfumeOudRoyal)}
                  placeholder="Default ROOH Perfume Cutout (or paste HTTPS URL)"
                  className="w-full min-h-[44px] rounded-xl bg-[#161616] border border-[#D4AF37]/22 px-3.5 text-xs text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setCreating(false);
                  setEditingSlide(null);
                }}
                className="min-h-[42px] px-4 rounded-xl border border-[#D4AF37]/25 text-xs text-[#D4D4CE] cursor-pointer"
              >
                {lang === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="min-h-[42px] px-5 rounded-xl bg-gold-gradient text-[#090909] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'حفظ الشريحة' : 'Save Slide'}</span>
              </button>
            </div>
          </form>
        )}

        {/* Slides List */}
        <div className="space-y-3">
          {sortedSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className="rounded-xl bg-[#111111] border border-[#D4AF37]/18 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-20 h-16 rounded-xl bg-[#090909] border border-[#D4AF37]/20 p-1.5 flex items-center justify-center gap-1 shrink-0">
                  <img
                    src={slide.foregroundItem.image || FALLBACK_PRODUCT_IMAGE}
                    alt=""
                    className="h-full w-auto object-contain"
                  />
                  <img
                    src={slide.midgroundItem.image || FALLBACK_PRODUCT_IMAGE}
                    alt=""
                    className="h-full w-auto object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-bold text-[#F5F5F0] truncate">
                      {slide.headline[lang]}
                    </h3>
                    <StatusBadge
                      tone={slide.isActive ? 'emerald' : 'neutral'}
                      label={
                        slide.isActive
                          ? lang === 'ar'
                            ? 'نشط'
                            : 'Active'
                          : lang === 'ar'
                            ? 'مخفي'
                            : 'Inactive'
                      }
                    />
                  </div>
                  <p className="text-xs text-[#8E8E8E] truncate mt-1">
                    {slide.subtitle[lang]}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => reorderHeroSlide(slide.id, 'up')}
                  aria-label="Move up"
                  className="min-w-[38px] min-h-[38px] rounded-lg bg-[#161616] border border-white/10 flex items-center justify-center text-[#A3A3A3] hover:text-[#F3D578] disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={idx === sortedSlides.length - 1}
                  onClick={() => reorderHeroSlide(slide.id, 'down')}
                  aria-label="Move down"
                  className="min-w-[38px] min-h-[38px] rounded-lg bg-[#161616] border border-white/10 flex items-center justify-center text-[#A3A3A3] hover:text-[#F3D578] disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateHeroSlide(slide.id, { isActive: !slide.isActive })
                  }
                  aria-label="Toggle active"
                  className="min-w-[38px] min-h-[38px] rounded-lg bg-[#161616] border border-white/10 flex items-center justify-center text-[#A3A3A3] hover:text-[#F3D578] cursor-pointer"
                >
                  {slide.isActive ? (
                    <Eye className="w-4 h-4" />
                  ) : (
                    <EyeOff className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => openEditor(slide)}
                  aria-label="Edit slide"
                  className="min-w-[38px] min-h-[38px] rounded-lg bg-[#161616] border border-[#D4AF37]/25 flex items-center justify-center text-[#F3D578] hover:bg-[#D4AF37]/15 cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={sortedSlides.length <= 1}
                  onClick={() => setDeletingSlide(slide)}
                  aria-label="Delete slide"
                  className="min-w-[38px] min-h-[38px] rounded-lg bg-[#161616] border border-red-500/20 flex items-center justify-center text-red-400 hover:bg-red-500/15 disabled:opacity-30 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Strip Editor */}
      <div className="rounded-2xl bg-[#161616] border border-[#D4AF37]/20 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-[#F5F5F0]">
              {lang === 'ar'
                ? 'شريط المزايا والضمانات (Trust Strip)'
                : 'Trust Strip Guarantees'}
            </h2>
            <p className="text-xs text-[#8E8E8E] mt-0.5">
              {lang === 'ar'
                ? 'عدّل نصوص المزايا الأربع أسفل البانر الرئيسي مباشرة.'
                : 'Customize the 4 value proposition pillars below the hero.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              pushToast({
                title:
                  lang === 'ar'
                    ? 'تمت مزامنة شريط المزايا مع المتجر'
                    : 'Trust Strip synced with storefront',
                variant: 'emerald',
              })
            }
            className="min-h-[38px] px-3.5 rounded-xl border border-[#D4AF37]/35 text-xs font-semibold text-[#F3D578] hover:bg-[#D4AF37]/12 cursor-pointer"
          >
            {lang === 'ar' ? 'تأكيد المزامنة' : 'Synced Live'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {trustItems.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-[#111111] border border-[#D4AF37]/18 p-4 space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={item.label.ar}
                  onChange={(e) =>
                    updateTrustItem(item.id, {
                      label: { ...item.label, ar: e.target.value },
                    })
                  }
                  placeholder="النص بالعربية"
                  className="min-h-[42px] rounded-xl bg-[#161616] border border-[#D4AF37]/20 px-3 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
                />
                <input
                  type="text"
                  dir="ltr"
                  value={item.label.en}
                  onChange={(e) =>
                    updateTrustItem(item.id, {
                      label: { ...item.label, en: e.target.value },
                    })
                  }
                  placeholder="English label"
                  className="min-h-[42px] rounded-xl bg-[#161616] border border-[#D4AF37]/20 px-3 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
              <select
                value={item.icon}
                onChange={(e) =>
                  updateTrustItem(item.id, { icon: e.target.value as TrustIconKey })
                }
                className="w-full min-h-[40px] rounded-xl bg-[#161616] border border-[#D4AF37]/20 px-3 text-xs text-[#D4D4CE] focus:border-[#D4AF37] focus:outline-none"
              >
                {TRUST_ICONS.map((ic) => (
                  <option key={ic.key} value={ic.key}>
                    {ic.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(deletingSlide)}
        title={lang === 'ar' ? 'حذف شريحة البنر' : 'Delete Hero Slide'}
        description={
          deletingSlide
            ? lang === 'ar'
              ? `هل تريد حذف الشريحة "${deletingSlide.headline.ar}" من واجهة المتجر؟`
              : `Delete "${deletingSlide.headline.en}" from the storefront slider?`
            : ''
        }
        confirmLabel={lang === 'ar' ? 'حذف' : 'Delete'}
        cancelLabel={lang === 'ar' ? 'إلغاء' : 'Cancel'}
        onCancel={() => setDeletingSlide(null)}
        onConfirm={() => {
          if (deletingSlide) {
            deleteHeroSlide(deletingSlide.id);
            setDeletingSlide(null);
          }
        }}
      />
    </div>
  );
}
