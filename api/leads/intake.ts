import { randomUUID } from 'node:crypto';
import { saveClientIntakeRecord, type PageVisitRecord } from '../_lib/db.js';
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

function determineRoutingDepartment(practiceArea: string): {
  department: string;
  leadPartner: string;
} {
  const lower = practiceArea.toLowerCase();
  if (lower.includes('tax')) {
    return { department: 'Tax Law & Transfer Pricing', leadPartner: 'Robert Kirunda / Olga Karungi' };
  }
  if (lower.includes('science') || lower.includes('tech') || lower.includes('intellectual') || lower.includes('ai')) {
    return { department: 'Law, Science, Technology & IP', leadPartner: 'Robert Kirunda / Olga Karungi' };
  }
  if (lower.includes('dispute') || lower.includes('arbitration') || lower.includes('mediation')) {
    return { department: 'Dispute Resolution & Arbitration', leadPartner: 'Robert Kirunda / Muziki Moses' };
  }
  if (lower.includes('infrastructure') || lower.includes('construction') || lower.includes('ppp')) {
    return { department: 'Projects, Infrastructure & Construction', leadPartner: 'Lillian Drabo / Victoria Kirunda-Kobel' };
  }
  if (lower.includes('regional') || lower.includes('international')) {
    return { department: 'EAC Regional Integration & Trade', leadPartner: 'Victoria Kirunda-Kobel / Lillian Drabo' };
  }
  return { department: 'Corporate Advisory & Special Counsel', leadPartner: 'Sheilagh Watuwa Nakityo Kirunda / Lillian Drabo' };
}

function calculateLeadScore(params: {
  clientType: string;
  urgency: string;
  jurisdiction: string;
  hasEstimate: boolean;
  historyCount: number;
}): number {
  let score = 45;
  if (/multinational|corporate|institution/i.test(params.clientType)) score += 20;
  if (/urgent|emergency|priority/i.test(params.urgency)) score += 15;
  if (/international|east africa/i.test(params.jurisdiction)) score += 10;
  if (params.hasEstimate) score += 5;
  score += Math.min(params.historyCount * 2, 10);
  return Math.min(100, score);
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
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const summary = typeof body.summary === 'string' ? body.summary.trim() : '';

    if (!EMAIL_REGEX.test(email) || !fullName || !summary) {
      return Response.json(
        { ok: false, error: 'Full name, valid email, and matter summary are required.' },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const sessionId =
      typeof body.sessionId === 'string' && body.sessionId.trim()
        ? body.sessionId.trim().slice(0, 128)
        : `kca_srv_${randomUUID()}`;
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 60) : undefined;
    const organization = typeof body.organization === 'string' ? body.organization.trim().slice(0, 160) : undefined;
    const clientType = typeof body.clientType === 'string' ? body.clientType.trim().slice(0, 80) : 'Corporate Enterprise';
    const jurisdiction = typeof body.jurisdiction === 'string' ? body.jurisdiction.trim().slice(0, 80) : 'Uganda';
    const practiceArea = typeof body.practiceArea === 'string' ? body.practiceArea.trim().slice(0, 120) : 'Corporate Advisory';
    const matterStage = typeof body.matterStage === 'string' ? body.matterStage.trim().slice(0, 80) : 'Initial Advisory';
    const urgency = typeof body.urgency === 'string' ? body.urgency.trim().slice(0, 80) : 'Standard (3–5 Business Days)';
    const opposingParty = typeof body.opposingParty === 'string' && body.opposingParty.trim()
      ? body.opposingParty.trim().slice(0, 160)
      : undefined;
    const preferredFeeModel = typeof body.preferredFeeModel === 'string' ? body.preferredFeeModel.trim().slice(0, 80) : 'Fixed Milestone';
    const estimatedBudgetBracket = typeof body.estimatedBudgetBracket === 'string' ? body.estimatedBudgetBracket.trim().slice(0, 80) : undefined;
    const costEstimateSummary =
      body.costEstimateSummary && typeof body.costEstimateSummary === 'object'
        ? (body.costEstimateSummary as Record<string, unknown>)
        : null;

    const browsingHistory = sanitizeHistory(body.browsingHistory);
    const inferredInterests = Array.from(
      new Set([
        practiceArea,
        ...browsingHistory.map((b) => b.category).filter((c): c is string => Boolean(c)),
      ])
    );

    const routing = determineRoutingDepartment(practiceArea);
    const leadScore = calculateLeadScore({
      clientType,
      urgency,
      jurisdiction,
      hasEstimate: Boolean(costEstimateSummary),
      historyCount: browsingHistory.length,
    });

    const referenceId = `KCA-${new Date().getFullYear()}-${randomUUID().slice(0, 8).toUpperCase()}`;
    const createdAt = new Date().toISOString();

    const crmMappedFields: Record<string, unknown> = {
      contact_full_name: fullName,
      contact_email: email,
      contact_phone: phone ?? null,
      company_name: organization ?? null,
      client_segment: clientType,
      jurisdiction,
      practice_group: practiceArea,
      routing_department: routing.department,
      assigned_counsel_lead: routing.leadPartner,
      matter_stage: matterStage,
      urgency_tier: urgency,
      conflict_counterparty: opposingParty ?? 'None disclosed',
      fee_arrangement: preferredFeeModel,
      estimated_budget: estimatedBudgetBracket ?? null,
      calculator_estimate: costEstimateSummary,
      lead_score: leadScore,
      session_id: sessionId,
      pages_viewed_count: browsingHistory.length,
    };

    const intakeRecord = {
      referenceId,
      sessionId,
      email,
      fullName,
      phone,
      organization,
      clientType,
      jurisdiction,
      practiceArea,
      matterStage,
      urgency,
      opposingParty,
      preferredFeeModel,
      estimatedBudgetBracket,
      costEstimateSummary,
      summary,
      browsingHistory,
      inferredInterests,
      leadScore,
      routingDepartment: routing.department,
      crmMappedFields,
      createdAt,
    };

    const persistence = await saveClientIntakeRecord(intakeRecord);
    const crm = await dispatchToCrmWebhook('lead.client_intake_submitted', {
      referenceId,
      intake: crmMappedFields,
      matterSummary: summary,
      browsingHistory,
    });

    return Response.json(
      {
        ok: true,
        referenceId,
        leadScore,
        routingDepartment: routing.department,
        assignedCounselLead: routing.leadPartner,
        crmMappedFields,
        persistence,
        crm,
      },
      { status: 200, headers: CORS_HEADERS }
    );
  } catch (error) {
    console.error('[api/leads/intake] Unhandled error:', error);
    return Response.json(
      { ok: false, error: 'Unable to submit intake questionnaire right now.' },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
