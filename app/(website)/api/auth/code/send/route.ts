import { NextResponse } from 'next/server';
import { sendEmail } from '@/lib/console/auth';
import { renderEmail } from '@/lib/console/emailTemplate';
import { accountFromIdToken, issueCode, loginCodeConfigured } from '@/lib/loginCode';

/** Emails a 6-digit sign-in code to the signed-in Firebase account. */
export async function POST(request: Request) {
  if (!loginCodeConfigured()) {
    console.error('Sign-in code: Firebase admin credentials or CONSOLE_SESSION_SECRET are missing.');
    return NextResponse.json({ message: 'Sign-in codes are not set up yet.' }, { status: 503 });
  }
  const { idToken } = (await request.json().catch(() => ({}))) as { idToken?: string };
  const account = await accountFromIdToken(idToken);
  if (!account) return NextResponse.json({ message: 'Your sign-in has expired. Sign in again.' }, { status: 401 });

  try {
    const issued = await issueCode(account.uid);
    if ('wait' in issued) {
      return NextResponse.json({ message: `A code was just sent. You can ask for a new one in ${issued.wait} seconds.` }, { status: 429 });
    }
    const { html, text } = renderEmail({
      eyebrow: 'Sign-in code',
      heading: 'Your Receipters sign-in code',
      intro: ['Enter this code on the Receipters website to finish signing in. It works once and expires in 10 minutes.'],
      code: { value: issued.code, caption: 'Sign-in code' },
      notice: {
        title: 'Keep this code to yourself.',
        body: 'Nobody from Receipters will ever ask you for it. If you did not try to sign in, change your password.',
      },
      reason: `You received this because someone signed in to receipters.com as ${account.email}.`,
    });
    const sent = await sendEmail({ to: account.email, subject: `${issued.code} is your Receipters sign-in code`, html, text });
    if (!sent) {
      if (process.env.NODE_ENV !== 'production') {
        console.log('[sign-in code] Email not configured. Development code:', issued.code);
        return NextResponse.json({ email: account.email });
      }
      return NextResponse.json({ message: 'We could not send the code. Try again shortly.' }, { status: 503 });
    }
    return NextResponse.json({ email: account.email });
  } catch (error) {
    console.error('Sign-in code send failed:', error);
    return NextResponse.json({ message: 'We could not send the code. Try again shortly.' }, { status: 503 });
  }
}
