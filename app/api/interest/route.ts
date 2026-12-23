import { NextResponse } from 'next/server';
import { track } from '@vercel/analytics/server';
import { deliverEntry, deliveryConfigured } from '@/lib/deliver-entry';
import { allowRequest, clientKey } from '@/lib/rate-limit';

const FORMS = ['home', 'facility', 'league', 'district', 'join'];
const FIELDS = [
  'form', 'type', 'fullname', 'email', 'phone', 'facility', 'courts', 'district',
  'level', 'how', 'team', 'size', 'div', 'dupr', 'rating',
];

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  if (!allowRequest(clientKey(request))) {
    return NextResponse.json(
      { error: 'Please wait a few minutes and try again.' },
      { status: 429, headers: { 'retry-after': '600' } },
    );
  }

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

  if (!deliveryConfigured()) return fail('This form is not connected yet, so nothing was sent.', 503);

  try {
    await deliverEntry({ ...entry, receivedAt: new Date().toISOString() });
  } catch (error) {
    console.error('Form delivery failed', error);
    return fail('That did not go through. Please try again in a minute.', 502);
  }

  // Hobby plans do not show custom events, so the log line is the count that
  // always works. track() records the same event when the plan allows it.
  console.info('form_submit', entry.form);
  try {
    await track('form_submit', { form: entry.form });
  } catch (error) {
    console.error('Form analytics failed', error);
  }
  return NextResponse.json({ ok: true });
}
