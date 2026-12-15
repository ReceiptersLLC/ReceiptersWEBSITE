'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ArrowRight, BookOpen, Briefcase, KeyRound, LayoutDashboard, LogOut, Trash2, UserRound } from 'lucide-react';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';

type Profile = { firstName: string; middleName: string; lastName: string; phoneNumber: string };
const EMPTY: Profile = { firstName: '', middleName: '', lastName: '', phoneNumber: '' };

const field =
  'w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-[15px] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20';
const card = 'rounded-xl border border-line bg-white p-6';

/**
 * The signed-in account page for everyone who is not Receipters staff. Reached after the Login page
 * (and its emailed code). Visitors who are not signed in are sent to Login. It shows the person's own
 * profile, security, the app, careers and reading, and account deletion; never any product console.
 */
export default function AccountPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const [profile, setProfile] = useState<Profile>(EMPTY);
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [resetNote, setResetNote] = useState('');

  useEffect(() => {
    if (!loading && !user) router.replace('/login');
  }, [loading, user, router]);

  useEffect(() => {
    if (!user || !db) return;
    getDoc(doc(db, 'users', user.uid))
      .then((snap) => {
        const d = (snap.exists() ? snap.data() : {}) as Partial<Profile>;
        setProfile({
          firstName: d.firstName ?? user.displayName?.split(' ')[0] ?? '',
          middleName: d.middleName ?? '',
          lastName: d.lastName ?? user.displayName?.split(' ').slice(1).join(' ') ?? '',
          phoneNumber: d.phoneNumber ?? user.phoneNumber ?? '',
        });
      })
      .catch(() => setNotice({ ok: false, text: 'We could not load your details. Reload the page to try again.' }))
      .finally(() => setLoaded(true));
  }, [user]);

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !db) return;
    if (!profile.firstName.trim() || !profile.lastName.trim()) {
      setNotice({ ok: false, text: 'Enter your first and last name.' });
      return;
    }
    setSaving(true);
    setNotice(null);
    try {
      await setDoc(
        doc(db, 'users', user.uid),
        {
          firstName: profile.firstName.trim(),
          middleName: profile.middleName.trim(),
          lastName: profile.lastName.trim(),
          phoneNumber: profile.phoneNumber.trim(),
          email: user.email ?? '',
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );
      setNotice({ ok: true, text: 'Your details are saved.' });
    } catch {
      setNotice({ ok: false, text: 'We could not save your details. Try again shortly.' });
    } finally {
      setSaving(false);
    }
  };

  const sendReset = async () => {
    if (!user?.email) return;
    setResetNote('Sending…');
    const res = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: user.email }),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    setResetNote(res?.ok ? `We emailed a link to ${user.email}. Use it to choose a new password.` : data.message || 'We could not send the email. Try again shortly.');
  };

  const signOut = async () => {
    await logout().catch(() => undefined);
    router.replace('/login');
  };

  if (loading || !user) {
    return <div className="min-h-[60vh]" aria-busy="true" />;
  }

  const staff = (user.email ?? '').toLowerCase().endsWith('@receipters.com');
  const name = [profile.firstName, profile.lastName].filter(Boolean).join(' ');

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            {name ? `Hello, ${profile.firstName}` : 'Your account'}
          </h1>
          <p className="mt-2 text-[15px] text-muted">Signed in as {user.email}</p>
        </div>
        <div className="flex items-center gap-3">
          {staff && (
            <Link href="/console" className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink">
              <LayoutDashboard className="size-4" aria-hidden="true" /> Owners console
            </Link>
          )}
          <button type="button" onClick={signOut} className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-primary">
            <LogOut className="size-4" aria-hidden="true" /> Sign out
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        {/* Profile */}
        <section className={card} aria-labelledby="profile-h">
          <h2 id="profile-h" className="flex items-center gap-2 text-lg font-semibold text-ink">
            <UserRound className="size-5 text-primary" aria-hidden="true" /> Your details
          </h2>
          <form onSubmit={save} className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="firstName" className="mb-1.5 block text-sm font-semibold">First name</label>
              <input id="firstName" autoComplete="given-name" className={field} value={profile.firstName} onChange={(e) => setProfile({ ...profile, firstName: e.target.value })} disabled={!loaded} />
            </div>
            <div>
              <label htmlFor="lastName" className="mb-1.5 block text-sm font-semibold">Last name</label>
              <input id="lastName" autoComplete="family-name" className={field} value={profile.lastName} onChange={(e) => setProfile({ ...profile, lastName: e.target.value })} disabled={!loaded} />
            </div>
            <div>
              <label htmlFor="middleName" className="mb-1.5 block text-sm font-semibold">Middle name <span className="font-normal text-muted">(optional)</span></label>
              <input id="middleName" autoComplete="additional-name" className={field} value={profile.middleName} onChange={(e) => setProfile({ ...profile, middleName: e.target.value })} disabled={!loaded} />
            </div>
            <div>
              <label htmlFor="phoneNumber" className="mb-1.5 block text-sm font-semibold">Phone</label>
              <input id="phoneNumber" type="tel" autoComplete="tel" className={field} value={profile.phoneNumber} onChange={(e) => setProfile({ ...profile, phoneNumber: e.target.value })} disabled={!loaded} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Email</label>
              <input id="email" className={`${field} bg-mist text-muted`} value={user.email ?? ''} readOnly />
              <p className="mt-1 text-sm text-muted">Your email is how you sign in, so it cannot be changed here.</p>
            </div>
            {notice && (
              <p role={notice.ok ? 'status' : 'alert'} className={`sm:col-span-2 text-sm ${notice.ok ? 'text-green-700' : 'text-red-600'}`}>{notice.text}</p>
            )}
            <div className="sm:col-span-2">
              <button type="submit" disabled={saving || !loaded} className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-ink disabled:opacity-60">
                {saving ? 'Saving…' : 'Save my details'}
              </button>
            </div>
          </form>
        </section>

        <div className="grid content-start gap-5">
          {/* Security */}
          <section className={card} aria-labelledby="security-h">
            <h2 id="security-h" className="flex items-center gap-2 text-lg font-semibold text-ink">
              <KeyRound className="size-5 text-primary" aria-hidden="true" /> Password and sign-in
            </h2>
            <p className="mt-2 text-[15px] text-muted">Each sign-in asks for your password and a code we email you.</p>
            <button type="button" onClick={sendReset} className="mt-4 rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:border-primary">
              Email me a link to change my password
            </button>
            {resetNote && <p role="status" className="mt-3 text-sm text-muted">{resetNote}</p>}
          </section>

          {/* App */}
          <section className={card} aria-labelledby="app-h">
            <h2 id="app-h" className="text-lg font-semibold text-ink">Get the Receipters app</h2>
            <p className="mt-2 text-[15px] text-muted">Keep your receipts on your phone.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href="https://apps.apple.com/gb/app/receipters/id6740431170" target="_blank" rel="noopener noreferrer">
                <Image src="/assets/app-store.svg" alt="Download on the App Store" width={150} height={45} />
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.receipters.app" target="_blank" rel="noopener noreferrer">
                <Image src="/assets/google-play.svg" alt="Get it on Google Play" width={150} height={45} />
              </a>
            </div>
          </section>
        </div>
      </div>

      {/* Careers and reading */}
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Link href="/careers" className={`${card} group flex items-start gap-4 hover:border-primary`}>
          <Briefcase className="mt-0.5 size-6 shrink-0 text-primary" aria-hidden="true" />
          <span>
            <span className="flex items-center gap-1.5 text-lg font-semibold text-ink">
              Jobs at Receipters <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
            <span className="mt-1 block text-[15px] text-muted">See open roles and apply with your account details.</span>
          </span>
        </Link>
        <Link href="/blogs" className={`${card} group flex items-start gap-4 hover:border-primary`}>
          <BookOpen className="mt-0.5 size-6 shrink-0 text-primary" aria-hidden="true" />
          <span>
            <span className="flex items-center gap-1.5 text-lg font-semibold text-ink">
              Read more <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
            <span className="mt-1 block text-[15px] text-muted">Articles and news about digital receipts and Receipters.</span>
          </span>
        </Link>
      </div>

      {/* Delete */}
      <section className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-red-200 bg-white p-6" aria-labelledby="delete-h">
        <div>
          <h2 id="delete-h" className="flex items-center gap-2 text-lg font-semibold text-ink">
            <Trash2 className="size-5 text-red-600" aria-hidden="true" /> Delete my account
          </h2>
          <p className="mt-1 text-[15px] text-muted">Removes your account and its data. This cannot be undone.</p>
        </div>
        <Link href="/delete-account" className="rounded-lg border border-red-600 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50">
          Delete my account
        </Link>
      </section>
    </div>
  );
}
