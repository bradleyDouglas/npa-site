// Sends a checked form entry to the webhook, or by email through Resend.

const LABELS: Record<string, string> = {
  form: 'Form',
  type: 'Type',
  fullname: 'Name',
  email: 'Email',
  phone: 'Phone',
  facility: 'Facility',
  courts: 'Courts',
  district: 'District',
  level: 'Level',
  how: 'How they are joining',
  team: 'Team',
  size: 'Team size',
  div: 'Division',
  dupr: 'Has DUPR',
  rating: 'DUPR rating',
  receivedAt: 'Received',
};

function entryText(entry: Record<string, string>): string {
  return Object.entries(entry)
    .map(([key, value]) => `${LABELS[key] ?? key}: ${value}`)
    .join('\n');
}

async function postWebhook(url: string, entry: Record<string, string>) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(entry),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Webhook answered ${res.status}`);
}

async function sendResend(entry: Record<string, string>) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.FORM_TO_EMAIL;
  if (!apiKey || !to) throw new Error('Email delivery is not configured');

  const from = process.env.FORM_FROM_EMAIL || 'NPA Site <beth.t@example.com>';
  const district = entry.district ? ` (${entry.district})` : '';
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${apiKey}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: entry.email,
      subject: `NPA ${entry.form} form${district}`,
      text: entryText(entry),
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Resend answered ${res.status}${detail ? `: ${detail}` : ''}`);
  }
}

export function deliveryConfigured(): boolean {
  return Boolean(process.env.FORM_WEBHOOK_URL || (process.env.RESEND_API_KEY && process.env.FORM_TO_EMAIL));
}

export async function deliverEntry(entry: Record<string, string>) {
  if (process.env.FORM_WEBHOOK_URL) {
    await postWebhook(process.env.FORM_WEBHOOK_URL, entry);
    return;
  }
  await sendResend(entry);
}
