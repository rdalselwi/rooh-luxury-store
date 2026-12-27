export interface CustomerAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  createdAt: string;
}

interface StoredCustomerRecord extends CustomerAccount {
  passwordHash: string;
}

const CUSTOMERS_KEY = 'rooh_customers_db_v1';
const ACTIVE_CUSTOMER_KEY = 'rooh_active_customer_v1';

async function hashPassword(password: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoded = new TextEncoder().encode(`rooh-salt-v1:${password}`);
    const digest = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return btoa(unescape(encodeURIComponent(`rooh-salt-v1:${password}`)));
}

function loadRecords(): StoredCustomerRecord[] {
  try {
    const raw = window.localStorage.getItem(CUSTOMERS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredCustomerRecord[]) : [];
  } catch {
    return [];
  }
}

function saveRecords(records: StoredCustomerRecord[]): void {
  try {
    window.localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(records));
  } catch {
    // Gracefully handle Safari Private Mode / storage quota limits
  }
}

function stripPassword(record: StoredCustomerRecord): CustomerAccount {
  const { passwordHash: _, ...account } = record;
  return account;
}

/**
 * Customer Auth & Accounts Service
 * Persists accounts locally with SHA-256 password hashing right now.
 * Swap these async methods to Supabase / Firebase / Laravel REST API
 * when connecting a live cloud database.
 */
export const customerAuthService = {
  getActiveAccount(): CustomerAccount | null {
    try {
      const raw = window.localStorage.getItem(ACTIVE_CUSTOMER_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<CustomerAccount>;
      if (typeof parsed.id === 'string' && typeof parsed.email === 'string') {
        return parsed as CustomerAccount;
      }
      return null;
    } catch {
      return null;
    }
  },

  getAllCustomers(): CustomerAccount[] {
    return loadRecords().map(stripPassword);
  },

  async register(input: {
    name: string;
    email: string;
    phone: string;
    city: string;
    password: string;
  }): Promise<
    | { ok: true; account: CustomerAccount }
    | { ok: false; errorAr: string; errorEn: string }
  > {
    const name = input.name.trim();
    const email = input.email.trim().toLowerCase();
    const phone = input.phone.trim();
    const city = input.city.trim();

    if (name.length < 2) {
      return {
        ok: false,
        errorAr: 'يرجى إدخال الاسم الكامل (حرفين على الأقل).',
        errorEn: 'Please enter your full name (at least 2 characters).',
      };
    }
    if (!email || !email.includes('@')) {
      return {
        ok: false,
        errorAr: 'يرجى إدخال بريد إلكتروني صحيح.',
        errorEn: 'Please enter a valid email address.',
      };
    }
    if (input.password.length < 6) {
      return {
        ok: false,
        errorAr: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.',
        errorEn: 'Password must be at least 6 characters long.',
      };
    }

    const records = loadRecords();
    if (records.some((r) => r.email.toLowerCase() === email)) {
      return {
        ok: false,
        errorAr: 'هذا البريد الإلكتروني مسجل مسبقاً. يمكنك تسجيل الدخول.',
        errorEn: 'This email is already registered. Please sign in instead.',
      };
    }

    const passwordHash = await hashPassword(input.password);
    const newRecord: StoredCustomerRecord = {
      id: `cust-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      email,
      phone,
      city,
      createdAt: new Date().toISOString(),
      passwordHash,
    };

    saveRecords([newRecord, ...records]);
    const account = stripPassword(newRecord);
    try {
      window.localStorage.setItem(ACTIVE_CUSTOMER_KEY, JSON.stringify(account));
    } catch {
      // no-op
    }

    return { ok: true, account };
  },

  async login(
    email: string,
    password: string,
  ): Promise<
    | { ok: true; account: CustomerAccount }
    | { ok: false; errorAr: string; errorEn: string }
  > {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password) {
      return {
        ok: false,
        errorAr: 'يرجى إدخال البريد الإلكتروني وكلمة المرور.',
        errorEn: 'Please enter both email and password.',
      };
    }

    const records = loadRecords();
    const match = records.find((r) => r.email.toLowerCase() === normalizedEmail);
    if (!match) {
      return {
        ok: false,
        errorAr: 'لا يوجد حساب مسجل بهذا البريد الإلكتروني.',
        errorEn: 'No account found with this email address.',
      };
    }

    const hash = await hashPassword(password);
    if (match.passwordHash !== hash) {
      return {
        ok: false,
        errorAr: 'كلمة المرور غير صحيحة.',
        errorEn: 'Incorrect password.',
      };
    }

    const account = stripPassword(match);
    try {
      window.localStorage.setItem(ACTIVE_CUSTOMER_KEY, JSON.stringify(account));
    } catch {
      // no-op
    }
    return { ok: true, account };
  },

  logout(): void {
    try {
      window.localStorage.removeItem(ACTIVE_CUSTOMER_KEY);
    } catch {
      // no-op
    }
  },
};
