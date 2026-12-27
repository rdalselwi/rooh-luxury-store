import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Download,
  FileSpreadsheet,
  RotateCcw,
  Save,
  Upload,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import {
  storageService,
  triggerFileDownload,
} from '../../services/storageService';
import { ConfirmDialog } from '../ui/ConfirmDialog';

export function SettingsPanel() {
  const {
    lang,
    settings,
    products,
    updateSettings,
    getSnapshot,
    importSnapshot,
    resetAllData,
  } = useStore();

  const [storeNameAr, setStoreNameAr] = useState(settings.storeName.ar);
  const [storeNameEn, setStoreNameEn] = useState(settings.storeName.en);
  const [logoUrl, setLogoUrl] = useState(settings.logoUrl);
  const [currencyAr, setCurrencyAr] = useState(settings.currency.ar);
  const [currencyEn, setCurrencyEn] = useState(settings.currency.en);
  const [shippingFee, setShippingFee] = useState(String(settings.shippingFee));
  const [freeThreshold, setFreeThreshold] = useState(
    String(settings.freeShippingThreshold),
  );
  const [taxEnabled, setTaxEnabled] = useState(settings.taxEnabled);
  const [taxRate, setTaxRate] = useState(String(settings.taxRate));
  const [whatsapp, setWhatsapp] = useState(settings.whatsapp);
  const [phone, setPhone] = useState(settings.phone);
  const [email, setEmail] = useState(settings.email);
  const [instagram, setInstagram] = useState(settings.instagram);
  const [addressAr, setAddressAr] = useState(settings.address.ar);
  const [addressEn, setAddressEn] = useState(settings.address.en);

  const [importError, setImportError] = useState('');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    updateSettings({
      storeName: {
        ar: storeNameAr.trim() || 'رُوح',
        en: storeNameEn.trim() || 'ROOH LUXURY STORE',
      },
      logoUrl: logoUrl.trim(),
      currency: {
        ar: currencyAr.trim() || 'ر.س',
        en: currencyEn.trim() || 'SAR',
      },
      shippingFee: Math.max(0, Number(shippingFee) || 0),
      freeShippingThreshold: Math.max(0, Number(freeThreshold) || 0),
      taxEnabled,
      taxRate: Math.max(0, Math.min(50, Number(taxRate) || 15)),
      whatsapp: whatsapp.trim(),
      phone: phone.trim(),
      email: email.trim(),
      instagram: instagram.trim(),
      address: { ar: addressAr.trim(), en: addressEn.trim() },
    });
  };

  const handleExportJson = () => {
    const json = storageService.exportSnapshotJson(getSnapshot());
    triggerFileDownload(
      json,
      `rooh-store-backup-${new Date().toISOString().slice(0, 10)}.json`,
      'application/json',
    );
  };

  const handleExportCsv = () => {
    const csv = storageService.exportProductsCsv(products);
    triggerFileDownload(
      csv,
      `rooh-products-${new Date().toISOString().slice(0, 10)}.csv`,
      'text/csv;charset=utf-8',
    );
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const result = importSnapshot(reader.result);
      setImportError(result.ok ? '' : result.error ?? '');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSave}
        className="rounded-2xl bg-[#161616] border border-[#D4AF37]/20 p-5 sm:p-6 space-y-6"
      >
        <div>
          <h2 className="text-base font-bold text-[#F5F5F0]">
            {lang === 'ar' ? 'هوية المتجر والشحن والضرائب' : 'Store Identity, Shipping & Tax'}
          </h2>
          <p className="text-xs text-[#8E8E8E] mt-0.5">
            {lang === 'ar'
              ? 'جميع الإعدادات تتزامن مباشرة مع سلة التسوق وتذييل المتجر.'
              : 'Settings reflect immediately across storefront checkout and footer.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
              {lang === 'ar' ? 'اسم المتجر (عربي)' : 'Store Name (AR)'}
            </label>
            <input
              type="text"
              value={storeNameAr}
              onChange={(e) => setStoreNameAr(e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
              {lang === 'ar' ? 'اسم المتجر (إنجليزي)' : 'Store Name (EN)'}
            </label>
            <input
              type="text"
              dir="ltr"
              value={storeNameEn}
              onChange={(e) => setStoreNameEn(e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
              {lang === 'ar' ? 'رابط الشعار المخصص (اختياري)' : 'Custom Logo URL (Optional)'}
            </label>
            <input
              type="url"
              dir="ltr"
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder="https://..."
              className="w-full min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
                {lang === 'ar' ? 'العملة (AR)' : 'Currency (AR)'}
              </label>
              <input
                type="text"
                value={currencyAr}
                onChange={(e) => setCurrencyAr(e.target.value)}
                className="w-full min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
                {lang === 'ar' ? 'العملة (EN)' : 'Currency (EN)'}
              </label>
              <input
                type="text"
                dir="ltr"
                value={currencyEn}
                onChange={(e) => setCurrencyEn(e.target.value)}
                className="w-full min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Shipping & Tax */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#D4AF37]/12">
          <div>
            <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
              {lang === 'ar' ? 'رسوم الشحن (ر.س)' : 'Shipping Fee (SAR)'}
            </label>
            <input
              type="number"
              min="0"
              dir="ltr"
              value={shippingFee}
              onChange={(e) => setShippingFee(e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] tabular-nums focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#D4D4CE] mb-1.5">
              {lang === 'ar' ? 'حد الشحن المجاني' : 'Free Shipping Threshold'}
            </label>
            <input
              type="number"
              min="0"
              dir="ltr"
              value={freeThreshold}
              onChange={(e) => setFreeThreshold(e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] tabular-nums focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <div className="flex items-end gap-2.5">
            <label className="flex-1 min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3 flex items-center justify-between text-xs text-[#D4D4CE] cursor-pointer">
              <span>{lang === 'ar' ? 'تفعيل الضريبة' : 'Enable VAT'}</span>
              <input
                type="checkbox"
                checked={taxEnabled}
                onChange={(e) => setTaxEnabled(e.target.checked)}
                className="w-4 h-4 accent-[#D4AF37]"
              />
            </label>
            <input
              type="number"
              min="0"
              max="50"
              dir="ltr"
              disabled={!taxEnabled}
              value={taxRate}
              onChange={(e) => setTaxRate(e.target.value)}
              aria-label="Tax rate percentage"
              className="w-20 min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3 text-sm text-[#F5F5F0] tabular-nums disabled:opacity-40 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
        </div>

        {/* Contact Channels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#D4AF37]/12">
          <input
            type="text"
            dir="ltr"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="WhatsApp (+966 ...)"
            className="min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
          />
          <input
            type="text"
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone"
            className="min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
          />
          <input
            type="email"
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Concierge Email"
            className="min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
          />
          <input
            type="text"
            dir="ltr"
            value={instagram}
            onChange={(e) => setInstagram(e.target.value)}
            placeholder="Instagram (@roohluxurystore)"
            className="min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
          />
          <input
            type="text"
            value={addressAr}
            onChange={(e) => setAddressAr(e.target.value)}
            placeholder={lang === 'ar' ? 'العنوان (عربي)' : 'Address (AR)'}
            className="min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
          />
          <input
            type="text"
            dir="ltr"
            value={addressEn}
            onChange={(e) => setAddressEn(e.target.value)}
            placeholder="Address (EN)"
            className="min-h-[44px] rounded-xl bg-[#101010] border border-[#D4AF37]/22 px-3.5 text-sm text-[#F5F5F0] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="btn-shimmer min-h-[46px] px-6 rounded-xl bg-gold-gradient text-[#090909] text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{lang === 'ar' ? 'حفظ الإعدادات' : 'Save Store Settings'}</span>
          </button>
        </div>
      </form>

      {/* Data Backup & Reset Suite */}
      <div className="rounded-2xl bg-[#161616] border border-[#D4AF37]/20 p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="text-base font-bold text-[#F5F5F0]">
            {lang === 'ar' ? 'النسخ الاحتياطي وإدارة البيانات' : 'Data Backup & Recovery Tools'}
          </h2>
          <p className="text-xs text-[#8E8E8E] mt-0.5">
            {lang === 'ar'
              ? 'صدّر نسخة كاملة من متجرك أو استعدها بأمان في أي وقت.'
              : 'Export full JSON snapshots, download product CSVs, or safely restore defaults.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={handleExportJson}
            className="min-h-[46px] px-4 rounded-xl bg-[#111111] border border-[#D4AF37]/30 text-xs font-semibold text-[#F3D578] hover:bg-[#D4AF37]/12 inline-flex items-center justify-center gap-2 cursor-pointer transition"
          >
            <Download className="w-4 h-4" />
            <span>{lang === 'ar' ? 'تصدير البيانات (JSON)' : 'Export Backup (JSON)'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="min-h-[46px] px-4 rounded-xl bg-[#111111] border border-[#D4AF37]/30 text-xs font-semibold text-[#F3D578] hover:bg-[#D4AF37]/12 inline-flex items-center justify-center gap-2 cursor-pointer transition"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{lang === 'ar' ? 'تصدير المنتجات (CSV)' : 'Export Products (CSV)'}</span>
          </button>

          <label className="min-h-[46px] px-4 rounded-xl bg-[#111111] border border-[#10B981]/35 text-xs font-semibold text-[#34D399] hover:bg-[#10B981]/12 inline-flex items-center justify-center gap-2 cursor-pointer transition">
            <Upload className="w-4 h-4" />
            <span>{lang === 'ar' ? 'استيراد البيانات (JSON)' : 'Import Snapshot (JSON)'}</span>
            <input
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="min-h-[46px] px-4 rounded-xl bg-[#111111] border border-red-500/30 text-xs font-semibold text-red-400 hover:bg-red-500/12 inline-flex items-center justify-center gap-2 cursor-pointer transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{lang === 'ar' ? 'إعادة التعيين الافتراضي' : 'Reset Default Data'}</span>
          </button>
        </div>

        {importError && (
          <p className="text-xs text-red-400">{importError}</p>
        )}
      </div>

      <ConfirmDialog
        open={confirmResetOpen}
        title={lang === 'ar' ? 'إعادة تعيين البيانات الافتراضية' : 'Reset Store Data'}
        description={
          lang === 'ar'
            ? 'سيتم استعادة جميع المنتجات والطلبات والبنرات والإعدادات إلى البيانات الافتراضية الأصلية لمتجر رُوح. هل تود المتابعة؟'
            : 'All products, orders, hero slides, and settings will be restored to default ROOH demo data. Continue?'
        }
        confirmLabel={lang === 'ar' ? 'نعم، أعد التعيين' : 'Reset to Defaults'}
        cancelLabel={lang === 'ar' ? 'إلغاء' : 'Cancel'}
        variant="danger"
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          resetAllData();
          setConfirmResetOpen(false);
        }}
      />
    </div>
  );
}
