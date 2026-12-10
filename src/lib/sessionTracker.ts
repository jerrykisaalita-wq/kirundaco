export interface PageVisit {
  path: string;
  title: string;
  category: string;
  viewedAt: string;
  dwellMs?: number;
}

export interface StoredCostEstimate {
  serviceTitle: string;
  currency: 'USD' | 'UGX';
  minFee: number;
  maxFee: number;
  turnaround: string;
  complexity: string;
  addOns: string[];
  estimatedAt: string;
}

const SESSION_ID_KEY = 'kca_session_id';
const HISTORY_KEY = 'kca_page_history';
const UNLOCKED_RESOURCES_KEY = 'kca_unlocked_resources';
const VISITOR_PROFILE_KEY = 'kca_visitor_profile';
const LAST_ESTIMATE_KEY = 'kca_last_cost_estimate';
const MAX_HISTORY_ENTRIES = 50;

let activeVisitStartedAt = typeof Date !== 'undefined' ? Date.now() : 0;

function generateRandomSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `kca_${crypto.randomUUID()}`;
  }
  const rand = Math.random().toString(36).slice(2, 10);
  const ts = Date.now().toString(36);
  return `kca_${ts}_${rand}`;
}

export function classifyPathCategory(pathname: string): string {
  const lower = pathname.toLowerCase();
  if (lower.includes('tax')) return 'Tax Law Practice';
  if (lower.includes('thought-leadership') || lower.includes('insights')) return 'Thought Leadership & Research';
  if (lower.includes('barristers')) return 'Advocates & Counsel';
  if (lower.includes('specialties')) return 'Practice Areas';
  if (lower.includes('international')) return 'East African Cross-Border';
  if (lower.includes('clerk')) return 'Administration & Briefing';
  if (lower.includes('contact')) return 'Client Intake & Enquiries';
  if (lower.includes('apprenticeship')) return 'Apprenticeship & Clerkship';
  if (lower.includes('about')) return 'About Chambers';
  return 'Chambers Overview';
}

export function getSessionId(): string {
  if (typeof window === 'undefined') return 'kca_ssr';
  try {
    let sid = window.localStorage.getItem(SESSION_ID_KEY);
    if (!sid || sid.trim().length < 6) {
      sid = generateRandomSessionId();
      window.localStorage.setItem(SESSION_ID_KEY, sid);
    }
    return sid;
  } catch {
    return generateRandomSessionId();
  }
}

export function getBrowsingHistory(): PageVisit[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function trackPageView(path: string, title?: string): PageVisit[] {
  if (typeof window === 'undefined') return [];
  getSessionId();
  const normalizedPath = path || window.location.pathname || '/';
  const pageTitle = title || document.title || 'Kirunda & Co. Advocates';
  const now = Date.now();

  try {
    const history = getBrowsingHistory();
    if (history.length > 0 && activeVisitStartedAt > 0) {
      const prev = history[history.length - 1];
      if (!prev.dwellMs) {
        prev.dwellMs = Math.max(0, Math.min(now - activeVisitStartedAt, 1000 * 60 * 30));
      }
    }
    activeVisitStartedAt = now;

    const last = history[history.length - 1];
    // Avoid logging duplicate consecutive hits of the same path on initial hydration/reload
    if (last && last.path === normalizedPath) {
      return history;
    }

    const nextHistory = [
      ...history,
      {
        path: normalizedPath,
        title: pageTitle,
        category: classifyPathCategory(normalizedPath),
        viewedAt: new Date(now).toISOString(),
      },
    ].slice(-MAX_HISTORY_ENTRIES);

    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(nextHistory));
    return nextHistory;
  } catch {
    return [];
  }
}

export function initSessionTracker(): string {
  const sid = getSessionId();
  if (typeof window !== 'undefined') {
    trackPageView(window.location.pathname + window.location.search, document.title);
  }
  return sid;
}

export function getUnlockedResourceIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(UNLOCKED_RESOURCES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isResourceUnlocked(resourceId: string): boolean {
  return getUnlockedResourceIds().includes(resourceId);
}

export function markResourceUnlocked(email: string, resourceId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const current = getUnlockedResourceIds();
    if (!current.includes(resourceId)) {
      window.localStorage.setItem(UNLOCKED_RESOURCES_KEY, JSON.stringify([...current, resourceId]));
    }
    window.localStorage.setItem(
      VISITOR_PROFILE_KEY,
      JSON.stringify({ email, lastUnlockedAt: new Date().toISOString() })
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function getSavedVisitorEmail(): string {
  if (typeof window === 'undefined') return '';
  try {
    const raw = window.localStorage.getItem(VISITOR_PROFILE_KEY);
    if (!raw) return '';
    const parsed = JSON.parse(raw) as { email?: string };
    return typeof parsed.email === 'string' ? parsed.email : '';
  } catch {
    return '';
  }
}

export function saveLastCostEstimate(estimate: StoredCostEstimate): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LAST_ESTIMATE_KEY, JSON.stringify(estimate));
  } catch {
    // Ignore
  }
}

export function getLastCostEstimate(): StoredCostEstimate | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LAST_ESTIMATE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredCostEstimate;
  } catch {
    return null;
  }
}
