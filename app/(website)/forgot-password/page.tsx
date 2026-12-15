"use client";

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/Button';
import TextInput from '@/components/TextInput';

/** Sends a Firebase password reset link to the email address entered. */
export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [noAccount, setNoAccount] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setNoAccount(false);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) setSent(true);
      else {
        setNoAccount(Boolean(data.noAccount));
        setError(data.message || 'We could not send the email. Try again shortly.');
      }
    } catch {
      setError('Check your internet connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Reset your password</h2>
          <p className="mt-3 text-base text-gray-600">Enter the email you sign in with. We will email you a link to choose a new password.</p>
        </div>

        <div className="bg-white py-8 px-6 shadow rounded-lg sm:px-8">
          {sent ? (
            <div role="status" className="space-y-4 text-center">
              <p className="text-base text-gray-900">
                We sent a reset link to <span className="font-semibold">{email.trim()}</span>. Check your inbox, and your spam folder if it is not there within a few minutes.
              </p>
              <div className="flex justify-center gap-6 text-sm font-medium">
                <Link href="/login" className="text-indigo-600 hover:text-indigo-500">Back to sign in</Link>
                <Link href="/signup" className="text-indigo-600 hover:text-indigo-500">Create an account</Link>
              </div>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <TextInput name="email" label="Email address" type="email" autoComplete="email" value={email} onTextChange={setEmail} required />
              {error && (
                <div role="alert" className="text-red-600 text-sm text-center">
                  {error}
                  {noAccount && (
                    <>
                      {' '}
                      <Link href="/signup" className="font-semibold text-indigo-600 underline hover:text-indigo-500">Create an account</Link>
                    </>
                  )}
                </div>
              )}
              <Button type="submit" disabled={loading}>{loading ? 'Sending…' : 'Email me a reset link'}</Button>
              <p className="text-center text-sm">
                <Link href="/login" className="font-medium text-indigo-600 hover:text-indigo-500">Back to sign in</Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
