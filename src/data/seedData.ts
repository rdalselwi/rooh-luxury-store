import heroBgImg from '../assets/images/hero-bg.webp?inline';
import watchChronographImg from '../assets/images/watch-chronograph.webp?inline';
import perfumeOudRoyalImg from '../assets/images/perfume-oud-royal.webp?inline';
import penRoyalGoldImg from '../assets/images/pen-royal-gold.webp?inline';
import walletLuxuryLeatherImg from '../assets/images/wallet-luxury-leather.webp?inline';
import watchDressGoldImg from '../assets/images/watch-dress-gold.webp?inline';
import perfumeSaffronAmberImg from '../assets/images/perfume-saffron-amber.webp?inline';
import cufflinksOnyxGoldImg from '../assets/images/cufflinks-onyx-gold.webp?inline';
import sunglassesAviatorGoldImg from '../assets/images/sunglasses-aviator-gold.webp?inline';

import type {
  Category,
  HeroSlide,
  Language,
  Order,
  Product,
  StoreSettings,
  StoreSnapshot,
  TrustItem,
} from '../types/store';

/**
 * Isolated Asset Manifest (inlined WebP data URLs for instant, zero-failure rendering
 * across iOS Safari, Android, Desktop, and reverse proxies).
 * Swap any entry with an external HTTPS URL or upload via the Admin Dashboard.
 */
export const HERO_ASSETS = {
  obsidianMarbleBg: heroBgImg,
  watchChronograph: watchChronographImg,
  perfumeOudRoyal: perfumeOudRoyalImg,
  penRoyalGold: penRoyalGoldImg,
  watchDressGold: watchDressGoldImg,
  perfumeSaffronAmber: perfumeSaffronAmberImg,
} as const;

export const PRODUCT_IMAGES = {
  watchChronograph: watchChronographImg,
  perfumeOudRoyal: perfumeOudRoyalImg,
  penRoyalGold: penRoyalGoldImg,
  walletLuxuryLeather: walletLuxuryLeatherImg,
  watchDressGold: watchDressGoldImg,
  perfumeSaffronAmber: perfumeSaffronAmberImg,
  cufflinksOnyxGold: cufflinksOnyxGoldImg,
  sunglassesAviatorGold: sunglassesAviatorGoldImg,
} as const;

export const FALLBACK_PRODUCT_IMAGE = watchChronographImg;

export const SEED_CATEGORIES: Category[] = [
  { id: 'watches', name: { ar: 'ساعات فاخرة', en: 'Luxury Watches' }, isVisible: true, order: 1 },
  { id: 'perfumes', name: { ar: 'عطور ملكية', en: 'Royal Perfumes' }, isVisible: true, order: 2 },
  { id: 'accessories', name: { ar: 'إكسسوارات', en: 'Accessories' }, isVisible: true, order: 3 },
  { id: 'exclusive', name: { ar: 'المجموعات الحصرية', en: 'Exclusive Collections' }, isVisible: true, order: 4 },
];

export const SEED_TRUST_ITEMS: TrustItem[] = [
  { id: 'packaging', icon: 'package', label: { ar: 'تغليف ملكي فاخر', en: 'Royal Luxury Packaging' } },
  { id: 'shipping', icon: 'truck', label: { ar: 'شحن سريع مجاني', en: 'Free Express Shipping' } },
  { id: 'authenticity', icon: 'shield', label: { ar: 'ضمان أصالة 100%', en: '100% Authenticity Guarantee' } },
  { id: 'support', icon: 'headphones', label: { ar: 'دعم على مدار الساعة', en: '24/7 Concierge Support' } },
];

export const SEED_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'royal-exclusive',
    headline: {
      ar: 'المجموعة الملكية الحصرية',
      en: 'The Exclusive Royal Collection',
    },
    subtitle: {
      ar: 'الفخامة والأصالة في كل تفصيل، مصممة لأصحاب الذوق الرفيع',
      en: 'Timeless prestige and authenticity in every detail, crafted for discerning connoisseurs',
    },
    primaryCta: { ar: 'اكتشف المجموعة', en: 'Explore Collection' },
    secondaryCta: { ar: 'عرض الكتالوج', en: 'View Catalog' },
    targetCategory: 'all',
    isActive: true,
    order: 1,
    foregroundItem: {
      image: HERO_ASSETS.watchChronograph,
      alt: {
        ar: 'ساعة الكرونوغراف الملكية بالذهب والسيراميك الأسود',
        en: 'Royal 18K Gold and Matte Black Ceramic Chronograph Watch',
      },
      productId: 'royal-chronograph-watch',
    },
    midgroundItem: {
      image: HERO_ASSETS.perfumeOudRoyal,
      alt: {
        ar: 'عطر العود والمسك الملكي في قارورة كريستال فاخرة',
        en: 'Royal Oud & Musk Extrait de Parfum in Crystal Flacon',
      },
      productId: 'royal-oud-musk-perfume',
    },
  },
  {
    id: 'swiss-horology',
    headline: {
      ar: 'إصدار الساعات السويسرية النادرة',
      en: 'Limited Swiss Horology Edition',
    },
    subtitle: {
      ar: 'حرفية ميكانيكية دقيقة من الذهب عيار 18 قيراط مع لمسات الأوبسيديان',
      en: 'Precision Swiss mechanical mastery in brushed 18K gold and obsidian sapphire finishes',
    },
    primaryCta: { ar: 'استكشف الساعات', en: 'Explore Timepieces' },
    secondaryCta: { ar: 'عرض الكتالوج', en: 'View Catalog' },
    targetCategory: 'watches',
    isActive: true,
    order: 2,
    foregroundItem: {
      image: HERO_ASSETS.watchDressGold,
      alt: {
        ar: 'ساعة كرونومتر ذهبية فائقة النحافة',
        en: 'Ultra-Thin 18K Gold Dress Chronometer Watch',
      },
      productId: 'imperial-dress-chronometer',
    },
    midgroundItem: {
      image: HERO_ASSETS.penRoyalGold,
      alt: {
        ar: 'قلم ملكي مطلي بالذهب عيار 18',
        en: 'Gold-Plated Royal Executive Fountain Pen',
      },
      productId: 'royal-gold-pen',
    },
  },
  {
    id: 'amber-oud-elixir',
    headline: {
      ar: 'عطور العود والعنبر الملكي',
      en: 'Royal Oud & Amber Elixirs',
    },
    subtitle: {
      ar: 'تركيبات عطرية مركزة مستخلصة من أندر أخشاب العود المعتق والزعفران',
      en: 'Rare extrait de parfum blends distilled from aged Cambodian oud, saffron, and royal musk',
    },
    primaryCta: { ar: 'تصفح العطور الملكية', en: 'Shop Royal Fragrances' },
    secondaryCta: { ar: 'عرض الكتالوج', en: 'View Catalog' },
    targetCategory: 'perfumes',
    isActive: true,
    order: 3,
    foregroundItem: {
      image: HERO_ASSETS.perfumeSaffronAmber,
      alt: {
        ar: 'إكسير العنبر والزعفران الملكي',
        en: 'Saffron & Smoked Amber Royal Extrait Bottle',
      },
      productId: 'saffron-amber-extrait',
    },
    midgroundItem: {
      image: HERO_ASSETS.perfumeOudRoyal,
      alt: {
        ar: 'عطر العود والمسك الملكي',
        en: 'Royal Oud & Musk Perfume Bottle',
      },
      productId: 'royal-oud-musk-perfume',
    },
  },
];

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'royal-chronograph-watch',
    sku: 'ROOH-WCH-001',
    name: { ar: 'ساعة الكرونوغراف الملكية', en: 'Royal Chronograph Watch' },
    subtitle: { ar: 'ذهب عيار 18 قيراط وسيراميك أوبسيديان', en: '18K Gold & Matte Obsidian Ceramic' },
    description: {
      ar: 'تحفة ميكانيكية سويسرية تجمع بين صلابة السيراميك الأسود غير اللامع وبريق الذهب الأصفر عيار 18 قيراط، مع مقياس تاكيمتر محفور بدقة وزجاج ياقوتي مقاوم للخدش.',
      en: 'A Swiss mechanical masterpiece pairing matte obsidian ceramic with brushed 18K yellow gold center links, precision tachymeter bezel, and anti-reflective sapphire crystal.',
    },
    category: 'watches',
    price: 5400,
    compareAtPrice: 6100,
    stock: 9,
    rating: 4.9,
    reviewsCount: 148,
    salesCount: 94,
    image: PRODUCT_IMAGES.watchChronograph,
    isVisible: true,
    isBestSeller: true,
    isExclusive: true,
    badges: ['bestseller', 'exclusive'],
    createdAt: '2026-11-10T10:00:00.000Z',
    specs: [
      { label: { ar: 'الحركة', en: 'Movement' }, value: { ar: 'كرونوغراف أوتوماتيك سويسري', en: 'Swiss Automatic Chronograph' } },
      { label: { ar: 'الإطار', en: 'Case' }, value: { ar: '41 ملم — ذهب 18 قيراط وسيراميك', en: '41mm — 18K Gold & Ceramic' } },
      { label: { ar: 'مقاومة الماء', en: 'Water Resistance' }, value: { ar: '100 متر / 10 ATM', en: '100m / 10 ATM' } },
      { label: { ar: 'الضمان', en: 'Warranty' }, value: { ar: 'ضمان دولي لمدة 5 سنوات', en: '5-Year International Warranty' } },
    ],
  },
  {
    id: 'royal-oud-musk-perfume',
    sku: 'ROOH-PRF-002',
    name: { ar: 'عطر العود والمسك الملكي', en: 'Royal Oud & Musk Perfume' },
    subtitle: { ar: 'إكستريت دو بارفان — 100 مل', en: 'Extrait de Parfum — 100 ml' },
    description: {
      ar: 'توليفة ملكية آسرة تفتتح بنفحات الزعفران والبرغموت الدافئ، وتستقر في قلب غني بدهن العود الكمبودي المعتق والمسك الأبيض الفاخر بثبات يدوم طوال اليوم.',
      en: 'An opulent signature opening with warm saffron and bergamot, settling into an unforgettable heart of aged Cambodian oud and velvety royal white musk.',
    },
    category: 'perfumes',
    price: 1250,
    stock: 24,
    rating: 4.9,
    reviewsCount: 214,
    salesCount: 162,
    image: PRODUCT_IMAGES.perfumeOudRoyal,
    isVisible: true,
    isBestSeller: true,
    isExclusive: true,
    badges: ['bestseller', 'exclusive'],
    createdAt: '2026-11-12T10:00:00.000Z',
    specs: [
      { label: { ar: 'التركيز', en: 'Concentration' }, value: { ar: 'Extrait de Parfum (35%)', en: 'Extrait de Parfum (35%)' } },
      { label: { ar: 'الحجم', en: 'Volume' }, value: { ar: '100 مل — قارورة كريستال مصقولة', en: '100ml — Heavy Crystal Flacon' } },
      { label: { ar: 'النوتات العليا', en: 'Top Notes' }, value: { ar: 'زعفران ملكي، هيل، برغموت', en: 'Royal Saffron, Cardamom, Bergamot' } },
      { label: { ar: 'القاعدة', en: 'Base Notes' }, value: { ar: 'عود كمبودي معتق، مسك، عنبر', en: 'Aged Oud, White Musk, Golden Amber' } },
    ],
  },
  {
    id: 'royal-gold-pen',
    sku: 'ROOH-ACC-003',
    name: { ar: 'قلم ملكي مطلي بالذهب', en: 'Gold-Plated Royal Pen' },
    subtitle: { ar: 'راتنج أسود فاخر مع ريشة ذهب 18 قيراط', en: 'Matte Precious Resin & 18K Gold Trim' },
    description: {
      ar: 'قلم توقيع تنفيذي منحوت من الراتنج الأسود الفاخر المطفي، مزدان بحلقات ومشبك مطلي بالذهب عيار 18 قيراط وريشة منقوشة يدوياً لتجربة كتابة انسيابية استثنائية.',
      en: 'An executive signature instrument crafted from matte black precious resin, accented with 18K gold-plated rings and a hand-engraved nib for effortless balance.',
    },
    category: 'accessories',
    price: 950,
    stock: 4,
    rating: 4.8,
    reviewsCount: 96,
    salesCount: 78,
    image: PRODUCT_IMAGES.penRoyalGold,
    isVisible: true,
    isBestSeller: true,
    isExclusive: false,
    badges: ['bestseller'],
    createdAt: '2026-11-15T10:00:00.000Z',
    specs: [
      { label: { ar: 'الخامة', en: 'Material' }, value: { ar: 'راتنج أسود مطفي وذهب 18 قيراط', en: 'Matte Precious Resin & 18K Gold' } },
      { label: { ar: 'الريشة', en: 'Nib' }, value: { ar: 'منقوشة يدوياً — مقاس متوسط M', en: 'Hand-Engraved — Medium (M)' } },
      { label: { ar: 'التغليف', en: 'Presentation' }, value: { ar: 'صندوق خشب الأبنوس الفاخر', en: 'Lacquered Ebony Presentation Box' } },
      { label: { ar: 'المنشأ', en: 'Origin' }, value: { ar: 'صناعة يدوية أوروبية', en: 'European Artisan Craftsmanship' } },
    ],
  },
  {
    id: 'luxury-leather-wallet',
    sku: 'ROOH-ACC-004',
    name: { ar: 'محفظة جلدية فاخرة', en: 'Luxury Leather Wallet' },
    subtitle: { ar: 'جلد عجل إيطالي طبيعي بقفل ذهبي مصقول', en: 'Italian Pebbled Calfskin & Gold Stud' },
    description: {
      ar: 'محفظة مصممة يدوياً من أجود جلود العجل الإيطالي المحبب باللون الأسود الداكن، بخياطة متقنة وقفل جانبي مزود بزر من الذهب المصقول وتقنية حماية RFID.',
      en: 'Hand-stitched in Italy from full-grain obsidian pebbled calfskin, finished with a signature side tab closure, brushed 18K gold-tone stud, and RFID shielding.',
    },
    category: 'accessories',
    price: 850,
    stock: 17,
    rating: 4.9,
    reviewsCount: 162,
    salesCount: 121,
    image: PRODUCT_IMAGES.walletLuxuryLeather,
    isVisible: true,
    isBestSeller: true,
    isExclusive: false,
    badges: ['bestseller'],
    createdAt: '2026-11-18T10:00:00.000Z',
    specs: [
      { label: { ar: 'الجلد', en: 'Leather' }, value: { ar: 'جلد عجل إيطالي طبيعي 100%', en: '100% Full-Grain Italian Calfskin' } },
      { label: { ar: 'السعة', en: 'Capacity' }, value: { ar: '8 بطاقات + جيبان للعملات الورقية', en: '8 Card Slots + Dual Bill Compartments' } },
      { label: { ar: 'الحماية', en: 'Protection' }, value: { ar: 'بطانة حجب RFID مدمجة', en: 'Integrated RFID Shielding Lining' } },
      { label: { ar: 'الأبعاد', en: 'Dimensions' }, value: { ar: '11.2 × 9.4 سم', en: '11.2 × 9.4 cm' } },
    ],
  },
  {
    id: 'imperial-dress-chronometer',
    sku: 'ROOH-WCH-005',
    name: { ar: 'ساعة الكرونومتر الإمبراطورية', en: 'Imperial Dress Chronometer' },
    subtitle: { ar: 'إطار ذهب فائق النحافة وسوار تمساح أسود', en: 'Ultra-Thin 18K Gold & Alligator Strap' },
    description: {
      ar: 'ساعة كلاسيكية رسمية بإطار فائق النحافة من الذهب الأصفر عيار 18 قيراط وميناء أسود أشعة الشمس مع ثوانٍ صغيرة وسوار فاخر من جلد التمساح الأسود.',
      en: 'An ultra-slim dress chronometer with an 18K gold bezel, obsidian sunray dial, recessed small-seconds subdial, and hand-stitched black alligator strap.',
    },
    category: 'watches',
    price: 6800,
    stock: 3,
    rating: 5.0,
    reviewsCount: 64,
    salesCount: 41,
    image: PRODUCT_IMAGES.watchDressGold,
    isVisible: true,
    isBestSeller: false,
    isExclusive: true,
    badges: ['exclusive', 'new'],
    createdAt: '2026-12-01T10:00:00.000Z',
    specs: [
      { label: { ar: 'الحركة', en: 'Movement' }, value: { ar: 'تعبئة يدوية سويسرية فائقة النحافة', en: 'Swiss Ultra-Thin Manual Caliber' } },
      { label: { ar: 'الإطار', en: 'Case' }, value: { ar: '39 ملم — ذهب أصفر عيار 18 قيراط', en: '39mm — Solid 18K Yellow Gold' } },
      { label: { ar: 'السوار', en: 'Strap' }, value: { ar: 'جلد تمساح أسود مطفي بإبزيم ذهبي', en: 'Matte Black Alligator with Gold Buckle' } },
      { label: { ar: 'احتياطي الطاقة', en: 'Power Reserve' }, value: { ar: '72 ساعة', en: '72 Hours' } },
    ],
  },
  {
    id: 'saffron-amber-extrait',
    sku: 'ROOH-PRF-006',
    name: { ar: 'إكسير الزعفران والعنبر المدخن', en: 'Smoked Saffron & Amber Elixir' },
    subtitle: { ar: 'زجاج كريستال مدخن بغطاء ذهبي مطروق', en: 'Smoked Crystal Flacon & Hammered Gold Cap' },
    description: {
      ar: 'عطر نيش حصري يمزج دفء العنبر الملكي مع اللبان العماني والزعفران الأحمر الفاخر داخل قارورة ثمانية الأضلاع بغطاء معدني مطروق بالذهب.',
      en: 'A bold niche elixir blending royal smoked amber, Omani frankincense, and red saffron inside an architectural octagonal crystal flacon topped with a hammered gold cap.',
    },
    category: 'perfumes',
    price: 1480,
    compareAtPrice: 1750,
    stock: 14,
    rating: 4.9,
    reviewsCount: 83,
    salesCount: 67,
    image: PRODUCT_IMAGES.perfumeSaffronAmber,
    isVisible: true,
    isBestSeller: false,
    isExclusive: true,
    badges: ['exclusive', 'discount'],
    createdAt: '2026-12-05T10:00:00.000Z',
    specs: [
      { label: { ar: 'التركيز', en: 'Concentration' }, value: { ar: 'Pure Extrait (40%)', en: 'Pure Extrait (40%)' } },
      { label: { ar: 'الحجم', en: 'Volume' }, value: { ar: '100 مل', en: '100 ml' } },
      { label: { ar: 'القلب العطري', en: 'Heart Notes' }, value: { ar: 'لبان عماني، ورد طائفي، عنبر', en: 'Omani Frankincense, Taif Rose, Amber' } },
      { label: { ar: 'الثبات', en: 'Longevity' }, value: { ar: 'أكثر من 18 ساعة', en: '18+ Hours Longevity' } },
    ],
  },
  {
    id: 'onyx-gold-cufflinks',
    sku: 'ROOH-EXC-007',
    name: { ar: 'أزرار أكمام الأونيكس والذهب', en: 'Onyx & 18K Gold Cufflinks' },
    subtitle: { ar: 'حجر أونيكس أسود مصقول بإطار ثماني ذهبي', en: 'Polished Black Onyx & Octagonal Gold Frame' },
    description: {
      ar: 'زوج من أزرار الأكمام الملكية المصاغة بتصميم ثماني الأضلاع من الذهب المصقول مع حجر الأونيكس الأسود الطبيعي اللامع لإطلالة رسمية لا تُضاهى.',
      en: 'Bespoke octagonal cufflinks sculpted in luminous 18K yellow gold framing hand-cut mirror-polished black onyx stones for refined formal attire.',
    },
    category: 'exclusive',
    price: 1650,
    stock: 2,
    rating: 4.9,
    reviewsCount: 51,
    salesCount: 39,
    image: PRODUCT_IMAGES.cufflinksOnyxGold,
    isVisible: true,
    isBestSeller: false,
    isExclusive: true,
    badges: ['exclusive'],
    createdAt: '2026-12-10T10:00:00.000Z',
    specs: [
      { label: { ar: 'الحجر', en: 'Stone' }, value: { ar: 'أونيكس أسود طبيعي مقطوع يدوياً', en: 'Hand-Cut Natural Black Onyx' } },
      { label: { ar: 'المعدن', en: 'Metal' }, value: { ar: 'فضة إسترلينية مطلية بذهب 18 قيراط', en: '18K Gold Vermeil Sterling Silver' } },
      { label: { ar: 'التصميم', en: 'Silhouette' }, value: { ar: 'ثماني الأضلاع بلمعان مرآوي', en: 'Octagonal Mirror-Beveled Edge' } },
      { label: { ar: 'التغليف', en: 'Packaging' }, value: { ar: 'علبة مخمل أسود ملكية', en: 'Royal Black Velvet Case' } },
    ],
  },
  {
    id: 'obsidian-aviator-sunglasses',
    sku: 'ROOH-ACC-008',
    name: { ar: 'نظارة أفياتور التيتانيوم الذهبي', en: 'Gold Titanium Aviator Sunglasses' },
    subtitle: { ar: 'تيتانيوم ياباني مطلي بالذهب وعدسات مستقطبة', en: 'Japanese Gold Titanium & Polarized Lenses' },
    description: {
      ar: 'نظارة شمسية فاخرة تجمع بين خفة التيتانيوم الياباني المطلي بالذهب وإطار الأسيتات الأسود المطفي مع عدسات رمادية متدرجة بحماية UV400 كاملة.',
      en: 'Architectural aviator eyewear uniting featherweight gold-plated Japanese titanium with matte black acetate rims and smoke-gradient polarized UV400 lenses.',
    },
    category: 'accessories',
    price: 1890,
    stock: 0,
    rating: 4.8,
    reviewsCount: 74,
    salesCount: 53,
    image: PRODUCT_IMAGES.sunglassesAviatorGold,
    isVisible: true,
    isBestSeller: false,
    isExclusive: false,
    badges: ['new'],
    createdAt: '2026-12-14T10:00:00.000Z',
    specs: [
      { label: { ar: 'الإطار', en: 'Frame' }, value: { ar: 'تيتانيوم ياباني وأسيتات مطفي', en: 'Japanese Titanium & Matte Acetate' } },
      { label: { ar: 'العدسات', en: 'Lenses' }, value: { ar: 'مستقطبة مضادة للانعكاس UV400', en: 'Anti-Reflective Polarized UV400' } },
      { label: { ar: 'الوزن', en: 'Weight' }, value: { ar: '24 غرام فائقة الخفة', en: '24g Ultra-Lightweight' } },
      { label: { ar: 'الملحقات', en: 'Includes' }, value: { ar: 'حافظة جلدية فاخرة ومنديل حريري', en: 'Leather Hard Case & Silk Cloth' } },
    ],
  },
];

export const SEED_ORDERS: Order[] = [
  {
    id: 'ord-1006',
    orderNumber: 'ROOH-2026-9406',
    createdAt: '2026-12-26T21:15:00.000Z',
    status: 'new',
    paymentMethod: { ar: 'Apple Pay — مدى', en: 'Apple Pay — Mada' },
    paymentStatus: 'paid',
    customer: {
      name: 'الأمير فيصل آل سعود',
      email: 'faisal.alsaud@example.sa',
      phone: '+966 55 812 9041',
      city: 'الرياض',
      address: 'حي السفارات، فيلا 14، الرياض',
    },
    items: [
      {
        productId: 'royal-chronograph-watch',
        sku: 'ROOH-WCH-001',
        name: { ar: 'ساعة الكرونوغراف الملكية', en: 'Royal Chronograph Watch' },
        image: PRODUCT_IMAGES.watchChronograph,
        price: 5400,
        quantity: 1,
      },
      {
        productId: 'royal-oud-musk-perfume',
        sku: 'ROOH-PRF-002',
        name: { ar: 'عطر العود والمسك الملكي', en: 'Royal Oud & Musk Perfume' },
        image: PRODUCT_IMAGES.perfumeOudRoyal,
        price: 1250,
        quantity: 2,
      },
    ],
    subtotal: 7900,
    shippingFee: 0,
    taxAmount: 0,
    total: 7900,
    notes: 'تغليف إهداء ملكي مع بطاقة مذهّبة باسم المستلم.',
  },
  {
    id: 'ord-1005',
    orderNumber: 'ROOH-2026-9382',
    createdAt: '2026-12-25T16:40:00.000Z',
    status: 'processing',
    paymentMethod: { ar: 'بطاقة ائتمانية — Visa Infinite', en: 'Credit Card — Visa Infinite' },
    paymentStatus: 'paid',
    customer: {
      name: 'نورة العتيبي',
      email: 'noura.alotaibi@example.sa',
      phone: '+966 50 441 7823',
      city: 'جدة',
      address: 'حي الشاطئ، برج الكورنيش، جدة',
    },
    items: [
      {
        productId: 'imperial-dress-chronometer',
        sku: 'ROOH-WCH-005',
        name: { ar: 'ساعة الكرونومتر الإمبراطورية', en: 'Imperial Dress Chronometer' },
        image: PRODUCT_IMAGES.watchDressGold,
        price: 6800,
        quantity: 1,
      },
    ],
    subtotal: 6800,
    shippingFee: 0,
    taxAmount: 0,
    total: 6800,
  },
  {
    id: 'ord-1004',
    orderNumber: 'ROOH-2026-9341',
    createdAt: '2026-12-23T11:20:00.000Z',
    status: 'shipped',
    paymentMethod: { ar: 'بطاقة ائتمانية — Mastercard', en: 'Credit Card — Mastercard' },
    paymentStatus: 'paid',
    customer: {
      name: 'خالد المنصور',
      email: 'khalid.mansour@example.sa',
      phone: '+966 54 902 3110',
      city: 'الخبر',
      address: 'حي الحزام الذهبي، شارع الأمير سلطان، الخبر',
    },
    items: [
      {
        productId: 'saffron-amber-extrait',
        sku: 'ROOH-PRF-006',
        name: { ar: 'إكسير الزعفران والعنبر المدخن', en: 'Smoked Saffron & Amber Elixir' },
        image: PRODUCT_IMAGES.perfumeSaffronAmber,
        price: 1480,
        quantity: 1,
      },
      {
        productId: 'royal-gold-pen',
        sku: 'ROOH-ACC-003',
        name: { ar: 'قلم ملكي مطلي بالذهب', en: 'Gold-Plated Royal Pen' },
        image: PRODUCT_IMAGES.penRoyalGold,
        price: 950,
        quantity: 1,
      },
      {
        productId: 'luxury-leather-wallet',
        sku: 'ROOH-ACC-004',
        name: { ar: 'محفظة جلدية فاخرة', en: 'Luxury Leather Wallet' },
        image: PRODUCT_IMAGES.walletLuxuryLeather,
        price: 850,
        quantity: 1,
      },
    ],
    subtotal: 3280,
    shippingFee: 0,
    taxAmount: 0,
    total: 3280,
  },
  {
    id: 'ord-1003',
    orderNumber: 'ROOH-2026-9290',
    createdAt: '2026-12-20T19:05:00.000Z',
    status: 'completed',
    paymentMethod: { ar: 'Apple Pay — مدى', en: 'Apple Pay — Mada' },
    paymentStatus: 'paid',
    customer: {
      name: 'سارة القحطاني',
      email: 'sara.qahtani@example.sa',
      phone: '+966 56 320 1194',
      city: 'الرياض',
      address: 'حي حطين، بوليفارد ريزيدنس، الرياض',
    },
    items: [
      {
        productId: 'onyx-gold-cufflinks',
        sku: 'ROOH-EXC-007',
        name: { ar: 'أزرار أكمام الأونيكس والذهب', en: 'Onyx & 18K Gold Cufflinks' },
        image: PRODUCT_IMAGES.cufflinksOnyxGold,
        price: 1650,
        quantity: 1,
      },
      {
        productId: 'royal-oud-musk-perfume',
        sku: 'ROOH-PRF-002',
        name: { ar: 'عطر العود والمسك الملكي', en: 'Royal Oud & Musk Perfume' },
        image: PRODUCT_IMAGES.perfumeOudRoyal,
        price: 1250,
        quantity: 1,
      },
    ],
    subtotal: 2900,
    shippingFee: 0,
    taxAmount: 0,
    total: 2900,
  },
  {
    id: 'ord-1002',
    orderNumber: 'ROOH-2026-9214',
    createdAt: '2026-12-16T14:30:00.000Z',
    status: 'completed',
    paymentMethod: { ar: 'تحويل بنكي تنفيذي', en: 'Executive Wire Transfer' },
    paymentStatus: 'paid',
    customer: {
      name: 'الأمير فيصل آل سعود',
      email: 'faisal.alsaud@example.sa',
      phone: '+966 55 812 9041',
      city: 'الرياض',
      address: 'حي السفارات، فيلا 14، الرياض',
    },
    items: [
      {
        productId: 'royal-chronograph-watch',
        sku: 'ROOH-WCH-001',
        name: { ar: 'ساعة الكرونوغراف الملكية', en: 'Royal Chronograph Watch' },
        image: PRODUCT_IMAGES.watchChronograph,
        price: 5400,
        quantity: 1,
      },
      {
        productId: 'obsidian-aviator-sunglasses',
        sku: 'ROOH-ACC-008',
        name: { ar: 'نظارة أفياتور التيتانيوم الذهبي', en: 'Gold Titanium Aviator Sunglasses' },
        image: PRODUCT_IMAGES.sunglassesAviatorGold,
        price: 1890,
        quantity: 1,
      },
    ],
    subtotal: 7290,
    shippingFee: 0,
    taxAmount: 0,
    total: 7290,
  },
  {
    id: 'ord-1001',
    orderNumber: 'ROOH-2026-9155',
    createdAt: '2026-12-09T09:50:00.000Z',
    status: 'cancelled',
    paymentMethod: { ar: 'بطاقة ائتمانية', en: 'Credit Card' },
    paymentStatus: 'refunded',
    customer: {
      name: 'عمر الدوسري',
      email: 'omar.dosari@example.sa',
      phone: '+966 53 778 4412',
      city: 'الدمام',
      address: 'حي الشاطئ الغربي، الدمام',
    },
    items: [
      {
        productId: 'luxury-leather-wallet',
        sku: 'ROOH-ACC-004',
        name: { ar: 'محفظة جلدية فاخرة', en: 'Luxury Leather Wallet' },
        image: PRODUCT_IMAGES.walletLuxuryLeather,
        price: 850,
        quantity: 1,
      },
    ],
    subtotal: 850,
    shippingFee: 0,
    taxAmount: 0,
    total: 850,
  },
];

export const SEED_SETTINGS: StoreSettings = {
  storeName: { ar: 'رُوح', en: 'ROOH LUXURY STORE' },
  logoUrl: '',
  currency: { ar: 'ر.س', en: 'SAR' },
  shippingFee: 0,
  freeShippingThreshold: 500,
  taxEnabled: false,
  taxRate: 15,
  whatsapp: '+966 800 888 7664',
  phone: '+966 800 888 7664',
  email: 'concierge@roohluxury.com',
  instagram: '@roohluxurystore',
  address: {
    ar: 'الرياض — طريق الملك فهد، صالة رُوح الملكية',
    en: 'Riyadh — King Fahd Rd, ROOH Royal Salon',
  },
};

export const INITIAL_CART_IDS: { productId: string; quantity: number }[] = [
  { productId: 'royal-chronograph-watch', quantity: 1 },
  { productId: 'royal-oud-musk-perfume', quantity: 1 },
  { productId: 'luxury-leather-wallet', quantity: 1 },
];

export function createDefaultSnapshot(): StoreSnapshot {
  return {
    version: 2,
    updatedAt: new Date().toISOString(),
    products: SEED_PRODUCTS,
    categories: SEED_CATEGORIES,
    orders: SEED_ORDERS,
    heroSlides: SEED_HERO_SLIDES,
    trustItems: SEED_TRUST_ITEMS,
    settings: SEED_SETTINGS,
  };
}

export const UI_COPY: Record<
  Language,
  {
    nav: {
      home: string;
      shop: string;
      watches: string;
      perfumes: string;
      accessories: string;
      exclusive: string;
      contact: string;
      shopNow: string;
      adminPanel: string;
      searchPlaceholder: string;
      langToggle: string;
    };
    bestSellers: {
      title: string;
      fullCatalogTitle: string;
      viewAll: string;
      showFeatured: string;
      addToCart: string;
      outOfStock: string;
      quickView: string;
      noResults: string;
      clearFilters: string;
      searchResultsFor: string;
      allCategory: string;
      badgeLabels: {
        bestseller: string;
        exclusive: string;
        new: string;
        discount: string;
      };
    };
    cart: {
      title: string;
      itemsLabel: string;
      emptyTitle: string;
      emptySubtitle: string;
      continueShopping: string;
      subtotal: string;
      packagingLabel: string;
      free: string;
      shippingLabel: string;
      taxLabel: string;
      total: string;
      checkoutBtn: string;
      backToCart: string;
      confirmOrder: string;
      checkoutTitle: string;
      checkoutSubtitle: string;
      customerName: string;
      customerPhone: string;
      customerCity: string;
      orderSuccessTitle: string;
      orderSuccessMsg: string;
      orderRef: string;
      addedToast: string;
      removedToast: string;
    };
    wishlist: {
      title: string;
      empty: string;
      moveToCart: string;
      addedToast: string;
      removedToast: string;
    };
    quickView: {
      specsTitle: string;
      quantity: string;
      addToCart: string;
      inStock: string;
      lowStock: string;
      outOfStock: string;
      authenticityNote: string;
    };
    account: {
      title: string;
      tier: string;
      subtitle: string;
      conciergeLine: string;
      openAdmin: string;
      close: string;
    };
    contact: {
      badge: string;
      title: string;
      subtitle: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      messagePlaceholder: string;
      submit: string;
      sentTitle: string;
      sentSubtitle: string;
      copyright: string;
    };
  }
> = {
  ar: {
    nav: {
      home: 'الرئيسية',
      shop: 'المتجر',
      watches: 'ساعات فاخرة',
      perfumes: 'عطور ملكية',
      accessories: 'إكسسوارات',
      exclusive: 'المجموعات الحصرية',
      contact: 'تواصل معنا',
      shopNow: 'تسوق الآن',
      adminPanel: 'لوحة التحكم',
      searchPlaceholder: 'ابحث عن ساعات، عطور، إكسسوارات...',
      langToggle: 'EN',
    },
    bestSellers: {
      title: 'المنتجات الأكثر مبيعاً',
      fullCatalogTitle: 'الكتالوج الملكي الكامل',
      viewAll: 'عرض الكل',
      showFeatured: 'الأكثر مبيعاً',
      addToCart: 'أضف للسلة',
      outOfStock: 'نفد المخزون',
      quickView: 'معاينة سريعة',
      noResults: 'لم يتم العثور على منتجات مطابقة لبحثك.',
      clearFilters: 'إعادة ضبط البحث',
      searchResultsFor: 'نتائج البحث عن',
      allCategory: 'الكل',
      badgeLabels: {
        bestseller: 'الأكثر مبيعاً',
        exclusive: 'حصري',
        new: 'جديد',
        discount: 'خصم',
      },
    },
    cart: {
      title: 'حقيبة التسوق',
      itemsLabel: 'قطع مختارة',
      emptyTitle: 'حقيبة التسوق فارغة',
      emptySubtitle: 'اكتشف تحفنا الملكية وأضف ما يليق بذوقك الرفيع.',
      continueShopping: 'تصفح المجموعة',
      subtotal: 'المجموع الفرعي',
      packagingLabel: 'تغليف ملكي فاخر مع بطاقة إهداء',
      free: 'مجاني',
      shippingLabel: 'الشحن السريع المؤمّن',
      taxLabel: 'ضريبة القيمة المضافة',
      total: 'الإجمالي',
      checkoutBtn: 'إتمام الطلب الملكي',
      backToCart: 'العودة للحقيبة',
      confirmOrder: 'تأكيد الطلب الآن',
      checkoutTitle: 'ملخص الطلب التنفيذي',
      checkoutSubtitle: 'أدخل بيانات التواصل ليظهر طلبك فوراً في لوحة إدارة المتجر.',
      customerName: 'الاسم الكامل',
      customerPhone: 'رقم الجوال',
      customerCity: 'المدينة',
      orderSuccessTitle: 'تم استلام طلبك بنجاح',
      orderSuccessMsg: 'تم تسجيل طلبك ومزامنته مباشرة مع لوحة التحكم، وسيتواصل معك مستشار الكونسيرج قريباً.',
      orderRef: 'رقم الطلب المرجعي',
      addedToast: 'تمت الإضافة إلى السلة',
      removedToast: 'تمت إزالة المنتج من السلة',
    },
    wishlist: {
      title: 'قائمة المفضلة',
      empty: 'لم تقم بحفظ أي منتجات في المفضلة بعد.',
      moveToCart: 'أضف للسلة',
      addedToast: 'تم الحفظ في المفضلة',
      removedToast: 'تمت الإزالة من المفضلة',
    },
    quickView: {
      specsTitle: 'المواصفات والتفاصيل',
      quantity: 'الكمية',
      addToCart: 'أضف للسلة',
      inStock: 'متوفر في المخزون',
      lowStock: 'كمية محدودة جداً',
      outOfStock: 'نفد من المخزون حالياً',
      authenticityNote: 'مرفق بشهادة أصالة مرقّمة وتغليف رُوح الملكي الفاخر',
    },
    account: {
      title: 'نادي رُوح الخاص',
      tier: 'عضوية النخبة الملكية',
      subtitle: 'استمتع بأولوية الوصول للإصدارات المحدودة وخدمة الكونسيرج الشخصي على مدار الساعة.',
      conciergeLine: 'الخط المباشر للكونسيرج',
      openAdmin: 'الدخول إلى لوحة الإدارة (/admin)',
      close: 'إغلاق',
    },
    contact: {
      badge: 'خدمة الكونسيرج الخاص',
      title: 'تواصل معنا لتجربة اقتناء استثنائية',
      subtitle: 'فريق مستشاري الفخامة في رُوح جاهز لخدمتك في اختيار الهدايا الملكية والطلبات الخاصة.',
      namePlaceholder: 'الاسم الكامل',
      emailPlaceholder: 'البريد الإلكتروني',
      messagePlaceholder: 'كيف يمكننا خدمتك اليوم؟',
      submit: 'إرسال للكونسيرج',
      sentTitle: 'تم إرسال رسالتك بنجاح',
      sentSubtitle: 'سيتواصل معك مستشارنا الخاص قريباً.',
      copyright: '© 2026 رُوح | ROOH LUXURY STORE. جميع الحقوق محفوظة.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      shop: 'Store',
      watches: 'Luxury Watches',
      perfumes: 'Royal Perfumes',
      accessories: 'Accessories',
      exclusive: 'Exclusive Collections',
      contact: 'Contact Us',
      shopNow: 'Shop Now',
      adminPanel: 'Admin',
      searchPlaceholder: 'Search watches, perfumes, leather...',
      langToggle: 'AR',
    },
    bestSellers: {
      title: 'Best Sellers',
      fullCatalogTitle: 'Complete Royal Catalog',
      viewAll: 'View All',
      showFeatured: 'Best Sellers',
      addToCart: 'Add to Cart',
      outOfStock: 'Out of Stock',
      quickView: 'Quick View',
      noResults: 'No luxury pieces match your search criteria.',
      clearFilters: 'Reset Search',
      searchResultsFor: 'Search results for',
      allCategory: 'All',
      badgeLabels: {
        bestseller: 'Best Seller',
        exclusive: 'Exclusive',
        new: 'New',
        discount: 'Offer',
      },
    },
    cart: {
      title: 'Shopping Bag',
      itemsLabel: 'curated items',
      emptyTitle: 'Your Shopping Bag is Empty',
      emptySubtitle: 'Explore our royal timepieces, oud elixirs, and artisan accessories.',
      continueShopping: 'Explore Collection',
      subtotal: 'Subtotal',
      packagingLabel: 'Royal Gift Packaging & Seal',
      free: 'Complimentary',
      shippingLabel: 'Insured Express Courier',
      taxLabel: 'VAT',
      total: 'Total',
      checkoutBtn: 'Proceed to Checkout',
      backToCart: 'Back to Bag',
      confirmOrder: 'Confirm Royal Order',
      checkoutTitle: 'Executive Order Summary',
      checkoutSubtitle: 'Enter recipient details — your order syncs instantly to the Admin Dashboard.',
      customerName: 'Full Name',
      customerPhone: 'Phone Number',
      customerCity: 'City',
      orderSuccessTitle: 'Order Confirmed',
      orderSuccessMsg: 'Your order is synced live with our Admin Concierge Desk for white-glove dispatch.',
      orderRef: 'Order Reference',
      addedToast: 'Added to Shopping Bag',
      removedToast: 'Removed from Shopping Bag',
    },
    wishlist: {
      title: 'Saved Wishlist',
      empty: 'You have not saved any luxury pieces yet.',
      moveToCart: 'Add to Cart',
      addedToast: 'Saved to Wishlist',
      removedToast: 'Removed from Wishlist',
    },
    quickView: {
      specsTitle: 'Craftsmanship & Specifications',
      quantity: 'Quantity',
      addToCart: 'Add to Cart',
      inStock: 'In Stock',
      lowStock: 'Limited Stock',
      outOfStock: 'Currently Out of Stock',
      authenticityNote: 'Includes numbered authenticity certificate and ROOH signature gift box',
    },
    account: {
      title: 'ROOH Private Salon',
      tier: 'Royal Circle Membership',
      subtitle: 'Enjoy priority access to limited editions, private viewings, and 24/7 dedicated concierge.',
      conciergeLine: 'Direct Concierge Desk',
      openAdmin: 'Open Admin Dashboard (/admin)',
      close: 'Close',
    },
    contact: {
      badge: 'Private Concierge',
      title: 'Connect With Our Luxury Advisors',
      subtitle: 'Our specialists are available around the clock for bespoke gifting and private collection inquiries.',
      namePlaceholder: 'Full Name',
      emailPlaceholder: 'Email Address',
      messagePlaceholder: 'How may we assist you today?',
      submit: 'Send to Concierge',
      sentTitle: 'Inquiry Received',
      sentSubtitle: 'Our private luxury advisor will respond shortly.',
      copyright: '© 2026 رُوح | ROOH LUXURY STORE. All rights reserved.',
    },
  },
};

export function formatPrice(
  amount: number,
  lang: Language,
  currency?: { ar: string; en: string },
): string {
  const formatted = Math.round(amount).toLocaleString('en-US');
  const symbol = currency ? currency[lang] : lang === 'ar' ? 'ر.س' : 'SAR';
  return `${formatted} ${symbol}`;
}
