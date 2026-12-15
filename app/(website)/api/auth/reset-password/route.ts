import { createHash } from 'crypto';
import { NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebase-admin';
import { publicBaseUrl, sendEmail } from '@/lib/console/auth';
import { renderEmail } from '@/lib/console/emailTemplate';

const RESEND_MS = 60 * 1000;

/**
 * Sends a password reset link from Receipters' own address (Resend), or says plainly that no account
 * uses the email. Telling visitors whether an account exists was chosen on purpose, for clarity.
 */
export async function POST(request: Request) {
  const { email } = (await request.json().catch(() => ({}))) as { email?: string };
  const address = (email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
    return NextResponse.json({ message: 'Enter a valid email address.' }, { status: 400 });
  }
  if (!adminAuth || !adminDb || !process.env.FIREBASE_PRIVATE_KEY) {
    return NextResponse.json({ message: 'Password reset is not set up yet.' }, { status: 503 });
  }

  try {
    try {
      await adminAuth.getUserByEmail(address);
    } catch (err) {
      if ((err as { code?: string }).code === 'auth/user-not-found') {
        return NextResponse.json(
          { message: 'No account uses this email. Create a new account first.', noAccount: true },
          { status: 404 }
        );
      }
      throw err;
    }

    // One email a minute per address.
    const ref = adminDb.collection('password_resets').doc(createHash('sha256').update(address).digest('hex'));
    const last = ((await ref.get()).data() as { at?: number } | undefined)?.at ?? 0;
    if (Date.now() - last < RESEND_MS) {
      return NextResponse.json({ message: 'A reset link was just sent. Wait a minute before asking for another.' }, { status: 429 });
    }
    await ref.set({ at: Date.now() });

    const base = publicBaseUrl(new URL(request.url).origin);
    const link = await adminAuth.generatePasswordResetLink(address, { url: `${base}/login` });
    const { html, text } = renderEmail({
      eyebrow: 'Password reset',
      heading: 'Choose a new password',
      intro: ['Use the button below to choose a new password for your Receipters account. The link works once and expires in 1 hour.'],
      action: { label: 'Choose a new password', url: link },
      notice: {
        title: 'Did not ask for this?',
        body: 'Ignore this email. Your password stays as it is. Nobody from Receipters will ever ask you to forward this link.',
      },
      reason: `You received this because someone asked to reset the password for ${address} on receipters.com.`,
    });
    const sent = await sendEmail({ to: address, subject: 'Reset your Receipters password', html, text });
    if (!sent) return NextResponse.json({ message: 'We could not send the email. Try again shortly.' }, { status: 503 });
    return NextResponse.json({ sent: true });
  } catch (error) {
    console.error('Password reset failed:', error);
    return NextResponse.json({ message: 'We could not send the email. Try again shortly.' }, { status: 503 });
  }
}
