import { NextResponse } from 'next/server';

const FORMS = ['home', 'facility', 'league', 'district', 'join'];
const FIELDS = [
  'form', 'type', 'fullname', 'email', 'phone', 'facility', 'courts', 'district',
  'level', 'how', 'team', 'size', 'div', 'dupr', 'rating',
];

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 10_000) return fail('That entry is too long.', 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not an object');
    body = parsed as Record<string, unknown>;
  } catch {
    return fail('That entry could not be read.', 400);
  }

  // Only a bot fills in the hidden field. Accept quietly and drop it.
  if (body.website) return NextResponse.json({ ok: true });

  const entry: Record<string, string> = {};
  for (const key of FIELDS) {
    const value = body[key];
    if (typeof value === 'string' && value.trim()) entry[key] = value.trim().slice(0, 200);
  }

  if (!FORMS.includes(entry.form)) return fail('That form is not recognized.', 400);
  if (!entry.fullname) return fail('Please add your name.', 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email ?? '')) return fail('Please check your email address.', 400);

  const target = process.env.FORM_WEBHOOK_URL;
  if (!target) return fail('This form is not connected yet, so nothing was sent.', 503);

  try {
    const res = await fetch(target, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...entry, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook answered ${res.status}`);
  } catch (error) {
    console.error('Form delivery failed', error);
    return fail('That did not go through. Please try again in a minute.', 502);
  }
  return NextResponse.json({ ok: true });
}
