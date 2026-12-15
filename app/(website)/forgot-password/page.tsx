"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/Button';
import TextInput from '@/components/TextInput';
import { authErrorMessage } from '@/lib/authErrors';

/** Sends a Firebase password reset link to the email address entered. */
export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await resetPassword(email.trim());
      setSent(true);
    } catch (err) {
      const code = (err as { code?: string })?.code;
      // Same answer whether or not an account exists, so the page does not reveal who has one.
      if (code === 'auth/user-not-found') setSent(true);
      else setError(authErrorMessage(err, 'We could not send the email. Try again shortly.'));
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
                If an account uses <span className="font-semibold">{email.trim()}</span>, a reset link is on its way. Check your inbox and spam folder.
              </p>
              <p className="text-sm text-gray-600">No email after a few minutes? You may not have an account yet.</p>
              <div className="flex justify-center gap-6 text-sm font-medium">
                <Link href="/login" className="text-indigo-600 hover:text-indigo-500">Back to sign in</Link>
                <Link href="/signup" className="text-indigo-600 hover:text-indigo-500">Create an account</Link>
              </div>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <TextInput name="email" label="Email address" type="email" autoComplete="email" value={email} onTextChange={setEmail} required />
              {error && <div role="alert" className="text-red-600 text-sm text-center">{error}</div>}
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
