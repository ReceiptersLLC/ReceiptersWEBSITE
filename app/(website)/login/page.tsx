"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/Button';
import { useTranslation } from 'react-i18next';
import TextInput from '@/components/TextInput';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState({ google: false, facebook: false });
  const { t } = useTranslation('common');
  const router = useRouter();
  const { login, loginWithGoogle, loginWithFacebook, authAvailable } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await login(email, password);
      toast.success(t('login.toast.success') || 'Logged in successfully!');
      router.push('/download');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('login.toast.failed');
      toast.error(message);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setOauthLoading(prev => ({ ...prev, google: true }));
    setError(null);

    try {
      await loginWithGoogle();
      toast.success('Logged in with Google!');
      router.push('/download');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Google login failed';
      toast.error(message);
      setError(message);
    } finally {
      setOauthLoading(prev => ({ ...prev, google: false }));
    }
  };

  const handleFacebookLogin = async () => {
    setOauthLoading(prev => ({ ...prev, facebook: true }));
    setError(null);

    try {
      await loginWithFacebook();
      toast.success('Logged in with Facebook!');
      router.push('/download');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Facebook login failed';
      toast.error(message);
      setError(message);
    } finally {
      setOauthLoading(prev => ({ ...prev, facebook: false }));
    }
  };


  // Return to the page the visitor came from on this site; otherwise go home.
  const handleBack = () => {
    let cameFromThisSite = false;
    try {
      // Reached by an in-app link: the page first loaded was a different one.
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
      if (nav && new URL(nav.name).pathname !== window.location.pathname) cameFromThisSite = true;
      // Reached by a full page load from another page on this site.
      if (document.referrer && new URL(document.referrer).origin === window.location.origin) cameFromThisSite = true;
    } catch {
      cameFromThisSite = false;
    }
    if (cameFromThisSite && window.history.length > 1) router.back();
    else router.push('/');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-2 border-2 border-primary bg-white px-5 py-3 text-base font-semibold text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ArrowLeft className="size-5" strokeWidth={2.25} aria-hidden="true" />
          {t('login.back')}
        </button>
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">{t('login.title')}</h2>
        </div>

        <div className="bg-white py-8 px-6 shadow rounded-lg sm:px-8">
          {!authAvailable && (
            <div role="alert" className="mb-6 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              Sign-in is temporarily unavailable on the website. Please use the Receipters app
              {' '}(<a href="/download" className="font-medium underline">download it here</a>).
            </div>
          )}
          <div className="space-y-3 mb-6">
            <button
              onClick={handleGoogleLogin}
              disabled={oauthLoading.google}
              className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {oauthLoading.google ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></div>
              ) : (
                <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              )}
              {t('login.continueWithGoogle')}
            </button>

            <button
              onClick={handleFacebookLogin}
              disabled={oauthLoading.facebook}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {oauthLoading.facebook ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></div>
              ) : (
                <svg width="20" height="20" fill="currentColor" className="mr-2 text-blue-600">
                  <path d="M22.675 0h-21.35C.6 0 0 .6 0 1.326v21.348C0 23.4.6 24 1.326 24H12.82v-9.294H9.692V11.01h3.127V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.686.235 2.686.235v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.696h-3.12V24h6.116C23.4 24 24 23.4 24 22.674V1.326C24 .6 23.4 0 22.675 0" />
                </svg>
              )}
              {t('login.continueWithFacebook')}
            </button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">{t('login.orContinueWithEmail')}</span>
            </div>
          </div>

          <form method="post" className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-4">
              <TextInput
                name="email"
                label={t('login.emailLabel')}
                type="email"
                value={email}
                onTextChange={setEmail}
                required
              />
              <TextInput
                name="password"
                label={t('login.passwordLabel')}
                type="password"
                value={password}
                onTextChange={setPassword}
                required
              />
              {error && <div className="text-red-500 text-sm text-center">{error}</div>}
              <Button type="submit" disabled={loading}>
                {loading ? t('login.button.signingIn') : t('login.button.signIn')}
              </Button>
            </div>
          </form>

          <div className="mt-4 text-center text-sm text-gray-600">
            {t('login.dontHaveAccount')}{' '}
            <a href="/signup" className="text-indigo-600 hover:text-indigo-500 font-medium">
              {t('login.signUp')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
