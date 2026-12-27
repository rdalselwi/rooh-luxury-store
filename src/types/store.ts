export type Language = 'ar' | 'en';

export type CategoryId = string;

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface Category {
  id: string;
  name: LocalizedText;
  isVisible: boolean;
  order: number;
}

export type ProductBadgeKey = 'bestseller' | 'exclusive' | 'new' | 'discount';

export interface ProductSpec {
  label: LocalizedText;
  value: LocalizedText;
}

export interface Product {
  id: string;
  sku: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  category: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  rating: number;
  reviewsCount: number;
  salesCount: number;
  image: string;
  isVisible: boolean;
  isBestSeller: boolean;
  isExclusive: boolean;
  badges: ProductBadgeKey[];
  createdAt: string;
  specs: ProductSpec[];
}

export interface HeroSlide {
  id: string;
  headline: LocalizedText;
  subtitle: LocalizedText;
  primaryCta: LocalizedText;
  secondaryCta: LocalizedText;
  targetCategory: string;
  isActive: boolean;
  order: number;
  foregroundItem: {
    image: string;
    alt: LocalizedText;
    productId: string;
  };
  midgroundItem: {
    image: string;
    alt: LocalizedText;
    productId: string;
  };
}

export type TrustIconKey =
  | 'package'
  | 'truck'
  | 'shield'
  | 'headphones'
  | 'award'
  | 'sparkles';

export interface TrustItem {
  id: string;
  icon: TrustIconKey;
  label: LocalizedText;
}

export type OrderStatus =
  | 'new'
  | 'processing'
  | 'shipped'
  | 'completed'
  | 'cancelled';

export interface OrderCustomer {
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
}

export interface OrderItem {
  productId: string;
  sku: string;
  name: LocalizedText;
  image: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  paymentMethod: LocalizedText;
  paymentStatus: 'paid' | 'pending' | 'refunded';
  customer: OrderCustomer;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  taxAmount: number;
  total: number;
  notes?: string;
}

export interface StoreSettings {
  storeName: LocalizedText;
  logoUrl: string;
  currency: LocalizedText;
  shippingFee: number;
  freeShippingThreshold: number;
  taxEnabled: boolean;
  taxRate: number;
  whatsapp: string;
  phone: string;
  email: string;
  instagram: string;
  address: LocalizedText;
}

export interface StoreSnapshot {
  version: number;
  updatedAt: string;
  products: Product[];
  categories: Category[];
  orders: Order[];
  heroSlides: HeroSlide[];
  trustItems: TrustItem[];
  settings: StoreSettings;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ToastMessage {
  id: string;
  title: string;
  subtitle?: string;
  variant?: 'gold' | 'emerald' | 'rose';
  actionLabel?: string;
  onAction?: () => void;
}
