export interface AdminSession {
  email: string;
  name: string;
  role: string;
  loggedInAt: string;
}

const SESSION_KEY = 'rooh_admin_session_v1';

/**
 * Isolated mock admin credentials for instant testing.
 * Replace `authenticate` with your REST / Laravel Sanctum endpoint in production.
 */
export const DEMO_ADMIN_CREDENTIALS = {
  email: 'admin@roohluxury.com',
  password: 'Rooh@2026',
} as const;

export const authService = {
  getSession(): AdminSession | null {
    try {
      const persistent = window.localStorage.getItem(SESSION_KEY);
      const transient = window.sessionStorage.getItem(SESSION_KEY);
      const raw = persistent ?? transient;
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<AdminSession>;
      if (typeof parsed.email === 'string' && typeof parsed.name === 'string') {
        return parsed as AdminSession;
      }
      return null;
    } catch {
      return null;
    }
  },

  authenticate(
    email: string,
    password: string,
    remember: boolean,
  ): { ok: true; session: AdminSession } | { ok: false; errorAr: string; errorEn: string } {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password.trim()) {
      return {
        ok: false,
        errorAr: 'يرجى إدخال البريد الإلكتروني وكلمة المرور.',
        errorEn: 'Please enter both email and password.',
      };
    }

    if (
      normalizedEmail !== DEMO_ADMIN_CREDENTIALS.email ||
      password !== DEMO_ADMIN_CREDENTIALS.password
    ) {
      return {
        ok: false,
        errorAr: 'بيانات الدخول غير صحيحة. يرجى التحقق والمحاولة مجدداً.',
        errorEn: 'Invalid credentials. Please verify your email and password.',
      };
    }

    const session: AdminSession = {
      email: DEMO_ADMIN_CREDENTIALS.email,
      name: 'المدير التنفيذي — رُوح',
      role: 'Executive Admin',
      loggedInAt: new Date().toISOString(),
    };

    try {
      const serialized = JSON.stringify(session);
      if (remember) {
        window.localStorage.setItem(SESSION_KEY, serialized);
        window.sessionStorage.removeItem(SESSION_KEY);
      } else {
        window.sessionStorage.setItem(SESSION_KEY, serialized);
        window.localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Safe fallback in Safari Private Mode
    }

    return { ok: true, session };
  },

  logout(): void {
    try {
      window.localStorage.removeItem(SESSION_KEY);
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // no-op
    }
  },
};
