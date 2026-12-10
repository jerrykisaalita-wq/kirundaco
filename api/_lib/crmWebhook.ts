import { createHmac } from 'node:crypto';

export type CrmEventType = 'lead.resource_unlocked' | 'lead.client_intake_submitted';

export interface CrmWebhookResult {
  dispatched: boolean;
  configured: boolean;
  statusCode?: number;
  error?: string;
}

export async function dispatchToCrmWebhook(
  event: CrmEventType,
  payload: Record<string, unknown>
): Promise<CrmWebhookResult> {
  const webhookUrl = process.env.CRM_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    console.info('[crm-webhook] CRM_WEBHOOK_URL not configured; skipping external webhook dispatch for event:', event);
    return { dispatched: false, configured: false };
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(webhookUrl);
    if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
      throw new Error('Unsupported CRM_WEBHOOK_URL protocol');
    }
  } catch (error) {
    console.error('[crm-webhook] Invalid CRM_WEBHOOK_URL configuration:', error);
    return {
      dispatched: false,
      configured: true,
      error: 'Invalid CRM_WEBHOOK_URL',
    };
  }

  const envelope = {
    event,
    source: 'kirunda-co-website',
    version: '1.0',
    timestamp: new Date().toISOString(),
    data: payload,
  };

  const body = JSON.stringify(envelope);
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'User-Agent': 'KirundaCo-LeadEngine/1.0',
    'X-Kirunda-Event': event,
  };

  const secret = process.env.CRM_WEBHOOK_SECRET?.trim();
  if (secret) {
    const signature = createHmac('sha256', secret).update(body).digest('hex');
    headers['X-Kirunda-Signature-256'] = `sha256=${signature}`;
  }

  const bearerToken = process.env.CRM_WEBHOOK_TOKEN?.trim();
  if (bearerToken) {
    headers['Authorization'] = `Bearer ${bearerToken}`;
  }

  try {
    const response = await fetch(parsedUrl.toString(), {
      method: 'POST',
      headers,
      body,
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error(`[crm-webhook] Upstream CRM endpoint returned HTTP ${response.status} for event ${event}`);
      return {
        dispatched: false,
        configured: true,
        statusCode: response.status,
        error: `CRM endpoint responded with HTTP ${response.status}`,
      };
    }

    return {
      dispatched: true,
      configured: true,
      statusCode: response.status,
    };
  } catch (error) {
    console.error(`[crm-webhook] Failed dispatching ${event} to CRM webhook:`, error);
    return {
      dispatched: false,
      configured: true,
      error: error instanceof Error ? error.message : 'CRM dispatch failed',
    };
  }
}
