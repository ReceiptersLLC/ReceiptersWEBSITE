'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { LogOut, RefreshCw } from 'lucide-react';
import {
  FURSAPAY_OWNER_EMAIL,
  fursaOverview,
  loadFursaSession,
  saveFursaSession,
  sendFursaCode,
  verifyFursaCode,
  type FursaOverview,
  type FursaSession,
} from '@/lib/console/fursapay';

const input =
  'w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-[15px] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20';
const button =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink disabled:opacity-60';

const kes = (cents?: number) =>
  `KES ${(Number(cents || 0) / 100).toLocaleString('en-KE', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
const num = (n?: number) => Number(n || 0).toLocaleString('en-KE');

/**
 * FursaPay in the owners console: sign in to FursaPay itself as its owner/admin account
 * (receipters@receipters.com, with a code FursaPay emails), then show FursaPay's back-office numbers.
 */
export default function FursaPayOwner() {
  const [session, setSession] = useState<FursaSession | null>(null);
  const [email, setEmail] = useState(FURSAPAY_OWNER_EMAIL);
  const [code, setCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<FursaOverview | null>(null);
  const [loadedAt, setLoadedAt] = useState<Date | null>(null);

  const signOut = useCallback(() => {
    saveFursaSession(null);
    setSession(null);
    setData(null);
    setCode('');
    setCodeSent(false);
  }, []);

  const load = useCallback(
    async (s: FursaSession) => {
      setBusy(true);
      setError('');
      try {
        setData(await fursaOverview(s.token));
        setLoadedAt(new Date());
      } catch (e) {
        if ((e as { expired?: boolean }).expired) signOut();
        setError((e as Error).message);
      } finally {
        setBusy(false);
      }
    },
    [signOut]
  );

  useEffect(() => {
    const saved = loadFursaSession();
    if (saved) {
      setSession(saved);
      void load(saved);
    }
  }, [load]);

  const askCode = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await sendFursaCode(email.trim().toLowerCase());
      setCodeSent(true);
    } catch (e2) {
      setError((e2 as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const checkCode = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const s = await verifyFursaCode(email.trim().toLowerCase(), code.trim());
      saveFursaSession(s);
      setSession(s);
      setBusy(false);
      await load(s);
    } catch (e2) {
      setError((e2 as Error).message);
      setBusy(false);
    }
  };

  if (!session) {
    return (
      <section className="max-w-md rounded-xl border border-line bg-white p-6">
        <h2 className="font-serif text-2xl font-medium tracking-tight">Sign in to FursaPay</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          Use the FursaPay owner/admin account. FursaPay emails a 6-digit code to it.
        </p>
        {!codeSent ? (
          <form onSubmit={askCode} className="mt-5 space-y-4">
            <div>
              <label htmlFor="fp-email" className="mb-1.5 block text-sm font-semibold">Owner/Admin email</label>
              <input id="fp-email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
            </div>
            {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
            <button type="submit" disabled={busy} className={`${button} w-full`}>{busy ? 'Sending…' : 'Email me a code'}</button>
          </form>
        ) : (
          <form onSubmit={checkCode} className="mt-5 space-y-4">
            <p className="text-[15px]">We sent a code to <span className="font-semibold">{email.trim()}</span>.</p>
            <div>
              <label htmlFor="fp-code" className="mb-1.5 block text-sm font-semibold">Sign-in code</label>
              <input
                id="fp-code"
                inputMode="numeric"
                autoComplete="one-time-code"
                required
                autoFocus
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 8))}
                className={`${input} text-center font-mono text-xl tracking-[0.4em]`}
              />
            </div>
            {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
            <button type="submit" disabled={busy || code.length < 6} className={`${button} w-full`}>{busy ? 'Checking…' : 'Sign in'}</button>
            <button type="button" onClick={() => { setCodeSent(false); setCode(''); setError(''); }} className="text-sm font-semibold text-primary hover:underline">
              Use another email or send a new code
            </button>
          </form>
        )}
      </section>
    );
  }

  const booksOk = data && Number(data.books_balance || 0) === 0;
  const tiles: Array<[string, string, string?]> = data
    ? [
        ['Customers', num(data.customers), `${num(data.new_7d)} new this week`],
        ['Customer money', kes(data.customer_money), 'Wallets and savings'],
        ['Payments, last 24 hours', num(data.tx_24h), kes(data.tx_24h_amount)],
        ['Withdrawals waiting', num(data.payouts_waiting), kes(data.payouts_waiting_amount)],
        ['Top-ups waiting', num(data.topups_waiting)],
        ['IDs to review', num(data.ids_waiting), `${num(data.ids_verified)} verified`],
        ['Mchango to review', num(data.mchango_review)],
        ['Messages to answer', num(data.messages_open)],
      ]
    : [];

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white px-5 py-3.5">
        <p className="text-[15px]">
          Signed in to FursaPay as <span className="font-semibold">{session.email}</span>
          {data?.mode === 'test' && <span className="ml-2 rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">Test mode</span>}
        </p>
        <div className="flex items-center gap-4 text-sm font-semibold">
          <button type="button" onClick={() => void load(session)} disabled={busy} className="inline-flex items-center gap-1.5 text-primary hover:underline disabled:opacity-60">
            <RefreshCw className={`size-4 ${busy ? 'animate-spin' : ''}`} aria-hidden="true" /> Refresh
          </button>
          <button type="button" onClick={signOut} className="inline-flex items-center gap-1.5 text-muted hover:text-ink">
            <LogOut className="size-4" aria-hidden="true" /> Sign out of FursaPay
          </button>
        </div>
      </div>

      {error && <p role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-[15px] text-red-700">{error}</p>}

      {data && (
        <>
          <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {tiles.map(([label, value, sub]) => (
              <div key={label} className="rounded-xl border border-line bg-white p-5">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="mt-1 font-mono text-2xl font-medium text-ink">{value}</dd>
                {sub && <dd className="mt-1 text-sm text-muted">{sub}</dd>}
              </div>
            ))}
          </dl>
          <p className={`mt-4 rounded-xl border px-5 py-3 text-[15px] ${booksOk ? 'border-green-200 bg-green-50 text-green-800' : 'border-red-200 bg-red-50 text-red-700'}`}>
            {booksOk ? 'The books add up: every shilling in is matched by a shilling out.' : `The books are off by ${kes(data.books_balance)}. Check the ledger.`}
          </p>
          {loadedAt && <p className="mt-3 text-sm text-muted">Updated {loadedAt.toLocaleTimeString()}. Figures come straight from FursaPay.</p>}
        </>
      )}
    </section>
  );
}
