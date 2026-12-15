"use client";

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { auth } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/Button';

/** Second sign-in step: enter the 6-digit code emailed to the account. */
export default function VerifyCodePage() {
  const router = useRouter();
  const { user, loading: authLoading, logout } = useAuth();
  const [email, setEmail] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [checking, setChecking] = useState(false);
  const sentOnce = useRef(false);

  const idToken = async () => (auth?.currentUser ? auth.currentUser.getIdToken() : null);

  const sendCode = useCallback(async () => {
    setSending(true);
    setError(null);
    try {
      const token = await idToken();
      if (!token) return router.replace('/login');
      const res = await fetch('/api/auth/code/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken: token }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setEmail(data.email ?? null);
        toast.success('We emailed you a sign-in code.');
      } else {
        setError(data.message || 'We could not send the code. Try again shortly.');
      }
    } finally {
      setSending(false);
    }
  }, [router]);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.replace('/login');
      return;
    }
    if (!sentOnce.current) {
      sentOnce.current = true;
      void sendCode();
    }
  }, [authLoading, user, router, sendCode]);

  const handleVerify = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setChecking(true);
    setError(null);
    try {
      const token = await idToken();
      if (!token) return router.replace('/login');
      const res = await fetch('/api/auth/code/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken: token, code }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && typeof data.next === 'string') {
        toast.success('Signed in.');
        // A full page load, so the console reads its new session cookie.
        window.location.assign(data.next);
      } else {
        setError(data.message || 'We could not check the code. Try again shortly.');
      }
    } finally {
      setChecking(false);
    }
  };

  const handleCancel = async () => {
    await logout().catch(() => undefined);
    router.replace('/login');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Check your email</h2>
          <p className="mt-3 text-base text-gray-600">
            {email ? (
              <>We sent a 6-digit code to <span className="font-semibold text-gray-900">{email}</span>. Enter it to finish signing in.</>
            ) : (
              'We are sending a 6-digit code to your email.'
            )}
          </p>
        </div>

        <div className="bg-white py-8 px-6 shadow rounded-lg sm:px-8">
          <form className="space-y-6" onSubmit={handleVerify}>
            <div>
              <label htmlFor="code" className="block text-sm font-medium text-gray-700">
                Sign-in code
              </label>
              <input
                id="code"
                name="code"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                maxLength={6}
                required
                autoFocus
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="mt-2 block w-full border border-gray-300 px-4 py-3 text-center font-mono text-2xl tracking-[0.5em] text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            {error && (
              <div role="alert" className="text-red-600 text-sm text-center">
                {error}
              </div>
            )}
            <Button type="submit" disabled={checking || code.length !== 6}>
              {checking ? 'Checking…' : 'Verify and continue'}
            </Button>
          </form>

          <div className="mt-6 flex items-center justify-between text-sm">
            <button type="button" onClick={() => void sendCode()} disabled={sending} className="font-medium text-indigo-600 hover:text-indigo-500 disabled:opacity-50">
              {sending ? 'Sending…' : 'Send a new code'}
            </button>
            <button type="button" onClick={() => void handleCancel()} className="font-medium text-gray-600 hover:text-gray-900">
              Cancel and sign out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
