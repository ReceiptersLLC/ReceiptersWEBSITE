import { NextResponse } from 'next/server';
import { readToken } from '@/lib/console/auth';

/**
 * The eTIMS hub (etims.receipters.com) asks here whether a ticket it was handed is genuine and whose it is.
 * A ticket lives two minutes and only says which console owner asked; it opens nothing on this website.
 */
export async function GET(request: Request) {
  const ticket = new URL(request.url).searchParams.get('t') || undefined;
  const email = readToken('hub', ticket);
  if (!email) return NextResponse.json({ message: 'Not a valid ticket.' }, { status: 401, headers: { 'Cache-Control': 'no-store' } });
  return NextResponse.json({ email }, { headers: { 'Cache-Control': 'no-store' } });
}
