import { randomUUID } from 'node:crypto';
import { saveLeadUnlockProfile, type PageVisitRecord } from '../_lib/db.js';
import { dispatchToCrmWebhook } from '../_lib/crmWebhook.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

function sanitizeHistory(rawHistory: unknown): PageVisitRecord[] {
  if (!Array.isArray(rawHistory)) return [];
  return rawHistory
    .slice(-50)
    .filter((entry): entry is Record<string, unknown> => Boolean(entry && typeof entry === 'object'))
    .map((entry) => ({
      path: typeof entry.path === 'string' ? entry.path.slice(0, 200) : '/',
      title: typeof entry.title === 'string' ? entry.title.slice(0, 180) : undefined,
      category: typeof entry.category === 'string' ? entry.category.slice(0, 80) : undefined,
      viewedAt: typeof entry.viewedAt === 'string' ? entry.viewedAt : new Date().toISOString(),
      dwellMs: typeof entry.dwellMs === 'number' && entry.dwellMs >= 0 ? Math.round(entry.dwellMs) : undefined,
    }));
}

function inferInterests(history: PageVisitRecord[], resourceTitle: string): string[] {
  const tokens = new Set<string>();
  for (const visit of history) {
    const p = visit.path.toLowerCase();
    if (p.includes('tax')) tokens.add('Tax Law');
    if (p.includes('science') || p.includes('tech') || p.includes('ai') || p.includes('thought-leadership')) {
      tokens.add('AI, Technology & TMT');
    }
    if (p.includes('dispute') || p.includes('barristers')) tokens.add('Dispute Resolution');
    if (p.includes('international')) tokens.add('East African Cross-Border');
    if (p.includes('specialties') || p.includes('corporate')) tokens.add('Corporate & Advisory');
    if (p.includes('clerk') || p.includes('contact')) tokens.add('Instruction & Briefing');
  }
  if (/ai|tmt|tech|digital|ledger/i.test(resourceTitle)) tokens.add('AI, Technology & TMT');
  if (/tax/i.test(resourceTitle)) tokens.add('Tax Law');
  return Array.from(tokens);
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) {
      return Response.json(
        { ok: false, error: 'Invalid JSON request body' },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (!EMAIL_REGEX.test(email)) {
      return Response.json(
        { ok: false, error: 'Please provide a valid work or personal email address.' },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const sessionId =
      typeof body.sessionId === 'string' && body.sessionId.trim().length > 0
        ? body.sessionId.trim().slice(0, 128)
        : `kca_srv_${randomUUID()}`;
    const resourceId =
      typeof body.resourceId === 'string' && body.resourceId.trim().length > 0
        ? body.resourceId.trim().slice(0, 128)
        : 'general-publication';
    const resourceTitle =
      typeof body.resourceTitle === 'string' && body.resourceTitle.trim().length > 0
        ? body.resourceTitle.trim().slice(0, 240)
        : 'Kirunda & Co. Resource';
    const resourceUrl =
      typeof body.resourceUrl === 'string' ? body.resourceUrl.trim().slice(0, 300) : '';
    const fullName =
      typeof body.fullName === 'string' && body.fullName.trim()
        ? body.fullName.trim().slice(0, 140)
        : undefined;
    const organization =
      typeof body.organization === 'string' && body.organization.trim()
        ? body.organization.trim().slice(0, 160)
        : undefined;

    const browsingHistory = sanitizeHistory(body.browsingHistory);
    const inferredInterests = inferInterests(browsingHistory, resourceTitle);
    const leadScore = Math.min(
      100,
      35 + Math.min(browsingHistory.length * 8, 40) + (organization ? 15 : 0) + (fullName ? 10 : 0)
    );

    const recordId = `kca_lead_${randomUUID()}`;
    const createdAt = new Date().toISOString();

    const profileRecord = {
      id: recordId,
      email,
      fullName,
      organization,
      sessionId,
      resourceId,
      resourceTitle,
      browsingHistory,
      inferredInterests,
      leadScore,
      createdAt,
    };

    const persistence = await saveLeadUnlockProfile(profileRecord);
    const crm = await dispatchToCrmWebhook('lead.resource_unlocked', {
      leadProfile: {
        id: recordId,
        email,
        fullName: fullName ?? null,
        organization: organization ?? null,
        sessionId,
        leadScore,
        inferredInterests,
      },
      unlockedResource: {
        resourceId,
        resourceTitle,
        resourceUrl,
      },
      browsingHistory,
      analytics: {
        pagesViewedCount: browsingHistory.length,
        lastVisitedPath: browsingHistory[browsingHistory.length - 1]?.path ?? null,
      },
    });

    return Response.json(
      {
        ok: true,
        profileId: recordId,
        sessionId,
        email,
        resourceId,
        unlockedResourceUrl: resourceUrl,
        pagesPaired: browsingHistory.length,
        inferredInterests,
        leadScore,
        persistence,
        crm,
      },
      { status: 200, headers: CORS_HEADERS }
    );
  } catch (error) {
    console.error('[api/leads/unlock] Unhandled error:', error);
    return Response.json(
      { ok: false, error: 'Unable to unlock resource right now. Please try again.' },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
