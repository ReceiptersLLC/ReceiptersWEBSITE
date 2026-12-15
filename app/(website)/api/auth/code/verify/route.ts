import { NextResponse } from 'next/server';
import { setSessionCookie } from '@/lib/console/auth';
import { accountFromIdToken, checkCode, isStaffEmail, loginCodeConfigured } from '@/lib/loginCode';

/**
 * Checks the emailed code. Receipters staff (@receipters.com) get an owners console session and go
 * to /console; everyone else goes to /download.
 */
export async function POST(request: Request) {
  if (!loginCodeConfigured()) return NextResponse.json({ message: 'Sign-in codes are not set up yet.' }, { status: 503 });
  const { idToken, code } = (await request.json().catch(() => ({}))) as { idToken?: string; code?: string };
  const account = await accountFromIdToken(idToken);
  if (!account) return NextResponse.json({ message: 'Your sign-in has expired. Sign in again.' }, { status: 401 });
  if (typeof code !== 'string' || !/^\d{6}$/.test(code.trim())) {
    return NextResponse.json({ message: 'Enter the 6-digit code from the email.' }, { status: 400 });
  }

  try {
    const result = await checkCode(account.uid, code);
    if (result === 'wrong') return NextResponse.json({ message: 'That code is not correct. Check the email and try again.' }, { status: 401 });
    if (result === 'expired') return NextResponse.json({ message: 'That code has expired. Send a new code.' }, { status: 410 });
    if (result === 'locked') return NextResponse.json({ message: 'Too many wrong codes. Send a new code.' }, { status: 429 });

    const staff = isStaffEmail(account.email);
    const response = NextResponse.json({ next: staff ? '/console' : '/download' });
    if (staff) setSessionCookie(response, account.email);
    return response;
  } catch (error) {
    console.error('Sign-in code check failed:', error);
    return NextResponse.json({ message: 'We could not check the code. Try again shortly.' }, { status: 503 });
  }
}
