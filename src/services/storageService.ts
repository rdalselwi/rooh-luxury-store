import type { Product, StoreSnapshot } from '../types/store';

const STORAGE_KEY = 'rooh_luxury_store_state_v2';
const CART_STORAGE_KEY = 'rooh_luxury_store_cart_v2';
const WISHLIST_STORAGE_KEY = 'rooh_luxury_store_wishlist_v2';

export interface PersistedCartEntry {
  productId: string;
  quantity: number;
}

/**
 * Storage abstraction layer with Safari Private Mode / Quota safety.
 * Swap these methods to REST / Laravel API calls without modifying React components.
 */
export const storageService = {
  loadSnapshot(): StoreSnapshot | null {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      if (!validateSnapshot(parsed)) return null;
      return parsed;
    } catch {
      return null;
    }
  },

  saveSnapshot(snapshot: StoreSnapshot): boolean {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
      return true;
    } catch {
      // Gracefully ignore Safari Private Mode or storage quota limits
      return false;
    }
  },

  clearSnapshot(): void {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // no-op
    }
  },

  loadCart(): PersistedCartEntry[] | null {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return null;
      return parsed.filter(
        (item): item is PersistedCartEntry =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as PersistedCartEntry).productId === 'string' &&
          typeof (item as PersistedCartEntry).quantity === 'number' &&
          (item as PersistedCartEntry).quantity > 0,
      );
    } catch {
      return null;
    }
  },

  saveCart(entries: PersistedCartEntry[]): void {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // no-op
    }
  },

  loadWishlist(): string[] {
    try {
      const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((id): id is string => typeof id === 'string');
    } catch {
      return [];
    }
  },

  saveWishlist(ids: string[]): void {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // no-op
    }
  },

  exportSnapshotJson(snapshot: StoreSnapshot): string {
    return JSON.stringify(snapshot, null, 2);
  },

  exportProductsCsv(products: Product[]): string {
    const headers = [
      'ID',
      'SKU',
      'Name (AR)',
      'Name (EN)',
      'Category',
      'Price (SAR)',
      'Compare At Price',
      'Stock',
      'Rating',
      'Visible',
      'Best Seller',
    ];
    const escapeCell = (val: string | number | boolean | undefined): string => {
      const str = String(val ?? '');
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };
    const rows = products.map((p) =>
      [
        p.id,
        p.sku,
        p.name.ar,
        p.name.en,
        p.category,
        p.price,
        p.compareAtPrice ?? '',
        p.stock,
        p.rating,
        p.isVisible,
        p.isBestSeller,
      ]
        .map(escapeCell)
        .join(','),
    );
    return `\uFEFF${[headers.join(','), ...rows].join('\n')}`;
  },
};

export function validateSnapshot(value: unknown): value is StoreSnapshot {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Partial<StoreSnapshot>;
  return (
    Array.isArray(candidate.products) &&
    Array.isArray(candidate.categories) &&
    Array.isArray(candidate.orders) &&
    Array.isArray(candidate.heroSlides) &&
    Array.isArray(candidate.trustItems) &&
    typeof candidate.settings === 'object' &&
    candidate.settings !== null
  );
}

export function triggerFileDownload(
  content: string,
  filename: string,
  mimeType: string,
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
