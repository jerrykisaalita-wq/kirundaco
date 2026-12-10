import { neon } from '@neondatabase/serverless';
import { Redis } from '@upstash/redis';

export interface PageVisitRecord {
  path: string;
  title?: string;
  category?: string;
  viewedAt: string;
  dwellMs?: number;
}

export interface LeadUnlockProfileRecord {
  id: string;
  email: string;
  fullName?: string;
  organization?: string;
  sessionId: string;
  resourceId: string;
  resourceTitle: string;
  browsingHistory: PageVisitRecord[];
  inferredInterests: string[];
  leadScore: number;
  createdAt: string;
}

export interface ClientIntakeRecord {
  referenceId: string;
  sessionId: string;
  email: string;
  fullName: string;
  phone?: string;
  organization?: string;
  clientType: string;
  jurisdiction: string;
  practiceArea: string;
  matterStage: string;
  urgency: string;
  opposingParty?: string;
  preferredFeeModel: string;
  estimatedBudgetBracket?: string;
  costEstimateSummary?: Record<string, unknown> | null;
  summary: string;
  browsingHistory: PageVisitRecord[];
  inferredInterests: string[];
  leadScore: number;
  routingDepartment: string;
  crmMappedFields: Record<string, unknown>;
  createdAt: string;
}

export interface PersistenceResult {
  persisted: boolean;
  provider: 'neon-postgres' | 'upstash-redis' | 'supabase-rest' | 'unconfigured';
  recordId: string;
  error?: string;
}

let neonSchemaInitialized = false;

function getPostgresUrl(): string | undefined {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL;
}

function getRedisClient(): Redis | null {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

async function ensureNeonTables(sql: ReturnType<typeof neon>): Promise<void> {
  if (neonSchemaInitialized) return;
  await sql`
    CREATE TABLE IF NOT EXISTS kca_lead_profiles (
      id TEXT PRIMARY KEY,
      session_id TEXT NOT NULL,
      email TEXT NOT NULL,
      full_name TEXT,
      organization TEXT,
      resource_id TEXT NOT NULL,
      resource_title TEXT NOT NULL,
      browsing_history JSONB NOT NULL DEFAULT '[]'::jsonb,
      inferred_interests JSONB NOT NULL DEFAULT '[]'::jsonb,
      lead_score INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS kca_intake_submissions (
      reference_id TEXT PRIMARY KEY,
      session_id TEXT NOT NULL,
      email TEXT NOT NULL,
      full_name TEXT NOT NULL,
      phone TEXT,
      organization TEXT,
      client_type TEXT NOT NULL,
      jurisdiction TEXT NOT NULL,
      practice_area TEXT NOT NULL,
      matter_stage TEXT NOT NULL,
      urgency TEXT NOT NULL,
      opposing_party TEXT,
      preferred_fee_model TEXT NOT NULL,
      estimated_budget_bracket TEXT,
      cost_estimate_summary JSONB,
      summary TEXT NOT NULL,
      browsing_history JSONB NOT NULL DEFAULT '[]'::jsonb,
      inferred_interests JSONB NOT NULL DEFAULT '[]'::jsonb,
      lead_score INTEGER NOT NULL DEFAULT 0,
      routing_department TEXT NOT NULL,
      crm_mapped_fields JSONB NOT NULL DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;
  neonSchemaInitialized = true;
}

export async function saveLeadUnlockProfile(
  record: LeadUnlockProfileRecord
): Promise<PersistenceResult> {
  const pgUrl = getPostgresUrl();
  if (pgUrl) {
    try {
      const sql = neon(pgUrl);
      await ensureNeonTables(sql);
      await sql`
        INSERT INTO kca_lead_profiles (
          id, session_id, email, full_name, organization,
          resource_id, resource_title, browsing_history,
          inferred_interests, lead_score, created_at
        )
        VALUES (
          ${record.id},
          ${record.sessionId},
          ${record.email},
          ${record.fullName ?? null},
          ${record.organization ?? null},
          ${record.resourceId},
          ${record.resourceTitle},
          ${JSON.stringify(record.browsingHistory)}::jsonb,
          ${JSON.stringify(record.inferredInterests)}::jsonb,
          ${record.leadScore},
          ${record.createdAt}
        )
        ON CONFLICT (id) DO NOTHING;
      `;
      return { persisted: true, provider: 'neon-postgres', recordId: record.id };
    } catch (error) {
      console.error('[db] Failed saving lead unlock profile to Neon Postgres:', error);
      return {
        persisted: false,
        provider: 'neon-postgres',
        recordId: record.id,
        error: error instanceof Error ? error.message : 'Postgres error',
      };
    }
  }

  const redis = getRedisClient();
  if (redis) {
    try {
      await redis.set(`kca:lead:${record.id}`, record, { ex: 60 * 60 * 24 * 365 });
      await redis.lpush(`kca:email:${record.email.toLowerCase()}`, record.id);
      return { persisted: true, provider: 'upstash-redis', recordId: record.id };
    } catch (error) {
      console.error('[db] Failed saving lead unlock profile to Upstash Redis:', error);
      return {
        persisted: false,
        provider: 'upstash-redis',
        recordId: record.id,
        error: error instanceof Error ? error.message : 'Redis error',
      };
    }
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (supabaseUrl && supabaseKey) {
    try {
      const resp = await fetch(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/kca_lead_profiles`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          id: record.id,
          session_id: record.sessionId,
          email: record.email,
          full_name: record.fullName ?? null,
          organization: record.organization ?? null,
          resource_id: record.resourceId,
          resource_title: record.resourceTitle,
          browsing_history: record.browsingHistory,
          inferred_interests: record.inferredInterests,
          lead_score: record.leadScore,
          created_at: record.createdAt,
        }),
      });
      if (!resp.ok) {
        throw new Error(`Supabase REST HTTP ${resp.status}`);
      }
      return { persisted: true, provider: 'supabase-rest', recordId: record.id };
    } catch (error) {
      console.error('[db] Failed saving lead unlock profile to Supabase REST:', error);
      return {
        persisted: false,
        provider: 'supabase-rest',
        recordId: record.id,
        error: error instanceof Error ? error.message : 'Supabase error',
      };
    }
  }

  console.info('[db] No database env configured (DATABASE_URL / KV_REST_API_URL / SUPABASE_URL); processed in stateless mode:', record.id);
  return { persisted: false, provider: 'unconfigured', recordId: record.id };
}

export async function saveClientIntakeRecord(
  record: ClientIntakeRecord
): Promise<PersistenceResult> {
  const pgUrl = getPostgresUrl();
  if (pgUrl) {
    try {
      const sql = neon(pgUrl);
      await ensureNeonTables(sql);
      await sql`
        INSERT INTO kca_intake_submissions (
          reference_id, session_id, email, full_name, phone, organization,
          client_type, jurisdiction, practice_area, matter_stage, urgency,
          opposing_party, preferred_fee_model, estimated_budget_bracket,
          cost_estimate_summary, summary, browsing_history, inferred_interests,
          lead_score, routing_department, crm_mapped_fields, created_at
        )
        VALUES (
          ${record.referenceId},
          ${record.sessionId},
          ${record.email},
          ${record.fullName},
          ${record.phone ?? null},
          ${record.organization ?? null},
          ${record.clientType},
          ${record.jurisdiction},
          ${record.practiceArea},
          ${record.matterStage},
          ${record.urgency},
          ${record.opposingParty ?? null},
          ${record.preferredFeeModel},
          ${record.estimatedBudgetBracket ?? null},
          ${record.costEstimateSummary ? JSON.stringify(record.costEstimateSummary) : null}::jsonb,
          ${record.summary},
          ${JSON.stringify(record.browsingHistory)}::jsonb,
          ${JSON.stringify(record.inferredInterests)}::jsonb,
          ${record.leadScore},
          ${record.routingDepartment},
          ${JSON.stringify(record.crmMappedFields)}::jsonb,
          ${record.createdAt}
        )
        ON CONFLICT (reference_id) DO NOTHING;
      `;
      return { persisted: true, provider: 'neon-postgres', recordId: record.referenceId };
    } catch (error) {
      console.error('[db] Failed saving intake submission to Neon Postgres:', error);
      return {
        persisted: false,
        provider: 'neon-postgres',
        recordId: record.referenceId,
        error: error instanceof Error ? error.message : 'Postgres error',
      };
    }
  }

  const redis = getRedisClient();
  if (redis) {
    try {
      await redis.set(`kca:intake:${record.referenceId}`, record, { ex: 60 * 60 * 24 * 365 });
      await redis.lpush('kca:intakes:recent', record.referenceId);
      return { persisted: true, provider: 'upstash-redis', recordId: record.referenceId };
    } catch (error) {
      console.error('[db] Failed saving intake submission to Upstash Redis:', error);
      return {
        persisted: false,
        provider: 'upstash-redis',
        recordId: record.referenceId,
        error: error instanceof Error ? error.message : 'Redis error',
      };
    }
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (supabaseUrl && supabaseKey) {
    try {
      const resp = await fetch(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/kca_intake_submissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          reference_id: record.referenceId,
          session_id: record.sessionId,
          email: record.email,
          full_name: record.fullName,
          phone: record.phone ?? null,
          organization: record.organization ?? null,
          client_type: record.clientType,
          jurisdiction: record.jurisdiction,
          practice_area: record.practiceArea,
          matter_stage: record.matterStage,
          urgency: record.urgency,
          opposing_party: record.opposingParty ?? null,
          preferred_fee_model: record.preferredFeeModel,
          estimated_budget_bracket: record.estimatedBudgetBracket ?? null,
          cost_estimate_summary: record.costEstimateSummary ?? null,
          summary: record.summary,
          browsing_history: record.browsingHistory,
          inferred_interests: record.inferredInterests,
          lead_score: record.leadScore,
          routing_department: record.routingDepartment,
          crm_mapped_fields: record.crmMappedFields,
          created_at: record.createdAt,
        }),
      });
      if (!resp.ok) {
        throw new Error(`Supabase REST HTTP ${resp.status}`);
      }
      return { persisted: true, provider: 'supabase-rest', recordId: record.referenceId };
    } catch (error) {
      console.error('[db] Failed saving intake submission to Supabase REST:', error);
      return {
        persisted: false,
        provider: 'supabase-rest',
        recordId: record.referenceId,
        error: error instanceof Error ? error.message : 'Supabase error',
      };
    }
  }

  console.info('[db] No database env configured (DATABASE_URL / KV_REST_API_URL / SUPABASE_URL); processed intake statelessly:', record.referenceId);
  return { persisted: false, provider: 'unconfigured', recordId: record.referenceId };
}

export function getConfiguredStorageProvider(): PersistenceResult['provider'] {
  if (getPostgresUrl()) return 'neon-postgres';
  if (getRedisClient()) return 'upstash-redis';
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) return 'supabase-rest';
  return 'unconfigured';
}
