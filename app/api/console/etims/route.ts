import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, createToken, readToken } from '@/lib/console/auth';

export const dynamic = 'force-dynamic';

const HUB = process.env.ETIMS_HUB_URL || 'https://etims.receipters.com';

/** The eTIMS Hub page's numbers: fetched from the hub for the signed-in console owner. Read-only. */
export async function GET() {
  const owner = readToken('session', (await cookies()).get(SESSION_COOKIE)?.value);
  if (!owner) return NextResponse.json({ message: 'Sign in to the console.' }, { status: 401 });
  const ticket = createToken('hub', owner);
  if (!ticket) return NextResponse.json({ message: 'The console is not set up yet.' }, { status: 503 });
  try {
    const res = await fetch(`${HUB}/v1/console/overview`, {
      headers: { 'x-console-ticket': ticket, accept: 'application/json' },
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json({ message: data.resultMsg || 'The eTIMS hub did not answer. Try again shortly.' }, { status: res.status === 401 ? 401 : 502 });
    }
    return NextResponse.json(data, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ message: 'Could not reach etims.receipters.com. Try again shortly.' }, { status: 502 });
  }
}
