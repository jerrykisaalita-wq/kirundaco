import { getConfiguredStorageProvider } from './_lib/db.js';

export async function GET(): Promise<Response> {
  const storageProvider = getConfiguredStorageProvider();
  const crmConfigured = Boolean(process.env.CRM_WEBHOOK_URL?.trim());
  console.info('[api/health] Health check:', { storageProvider, crmConfigured });
  return Response.json(
    {
      ok: true,
      service: 'kirunda-co-lead-engine',
      storageProvider,
      storageConfigured: storageProvider !== 'unconfigured',
      crmWebhookConfigured: crmConfigured,
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
