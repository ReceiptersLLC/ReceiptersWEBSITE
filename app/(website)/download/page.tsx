'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ArrowRight, BookOpen, Briefcase, CheckCircle2, KeyRound, LayoutDashboard, LogOut, Smartphone, Trash2, UserRound, type LucideIcon } from 'lucide-react';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';

type Section = 'details' | 'security' | 'app' | 'explore' | 'delete';

const SECTIONS: Array<{ id: Section; label: string; icon: LucideIcon }> = [
  { id: 'details', label: 'Your details', icon: UserRound },
  { id: 'security', label: 'Password and sign-in', icon: KeyRound },
  { id: 'app', label: 'Get the app', icon: Smartphone },
  { id: 'explore', label: 'Jobs and reading', icon: Briefcase },
  { id: 'delete', label: 'Delete account', icon: Trash2 },
];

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
  const [section, setSection] = useState<Section>('details');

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

  const navItem = (active: boolean) =>
    `flex w-full items-center gap-3 rounded-xl border bg-white px-4 py-3 text-left text-[15px] font-semibold transition-colors ${
      active ? 'border-primary text-primary shadow-[0_8px_20px_-14px_rgba(14,20,51,0.45)]' : 'border-line text-ink hover:border-primary/50 hover:text-primary'
    }`;

  return (
    <div className="flex w-full flex-col gap-6 px-5 py-6 sm:px-6 lg:flex-row lg:gap-8 lg:py-8">
      {/* Sections */}
      <aside className="lg:w-64 lg:shrink-0">
        <div className="mb-4 rounded-xl border border-line bg-white p-4">
          <p className="font-serif text-xl font-medium text-ink">{name ? `Hello, ${profile.firstName}` : 'Your account'}</p>
          <p className="mt-1 truncate text-sm text-muted" title={user.email ?? ''}>{user.email}</p>
        </div>
        <nav aria-label="Account" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
          {SECTIONS.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" onClick={() => setSection(id)} aria-current={section === id ? 'page' : undefined} className={`${navItem(section === id)} shrink-0 lg:shrink`}>
              <Icon className={`size-5 shrink-0 ${id === 'delete' ? 'text-red-600' : 'text-primary'}`} aria-hidden="true" />
              <span className="whitespace-nowrap">{label}</span>
            </button>
          ))}
          {staff && (
            <Link href="/console" className={`${navItem(false)} shrink-0 lg:shrink`}>
              <LayoutDashboard className="size-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="whitespace-nowrap">Owners console</span>
            </Link>
          )}
        </nav>
        <button type="button" onClick={signOut} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 py-3 text-[15px] font-semibold text-ink hover:border-red-300 hover:text-red-600 lg:mt-6">
          <LogOut className="size-5" aria-hidden="true" /> Log out
        </button>
      </aside>

      {/* Selected section, full width */}
      <main className="min-w-0 flex-1">
        {section === 'details' && (
          <section className={card} aria-labelledby="profile-h">
            <h1 id="profile-h" className="font-serif text-3xl font-medium tracking-tight text-ink">Your details</h1>
            <p className="mt-2 text-[15px] text-muted">Keep your name and phone up to date. Receipters uses them on your receipts and when you apply for a job.</p>
            <form onSubmit={save} className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              <div>
                <label htmlFor="firstName" className="mb-1.5 block text-sm font-semibold">First name</label>
                <input id="firstName" autoComplete="given-name" className={field} value={profile.firstName} onChange={(e) => setProfile({ ...profile, firstName: e.target.value })} disabled={!loaded} />
              </div>
              <div>
                <label htmlFor="middleName" className="mb-1.5 block text-sm font-semibold">Middle name <span className="font-normal text-muted">(optional)</span></label>
                <input id="middleName" autoComplete="additional-name" className={field} value={profile.middleName} onChange={(e) => setProfile({ ...profile, middleName: e.target.value })} disabled={!loaded} />
              </div>
              <div>
                <label htmlFor="lastName" className="mb-1.5 block text-sm font-semibold">Last name</label>
                <input id="lastName" autoComplete="family-name" className={field} value={profile.lastName} onChange={(e) => setProfile({ ...profile, lastName: e.target.value })} disabled={!loaded} />
              </div>
              <div>
                <label htmlFor="phoneNumber" className="mb-1.5 block text-sm font-semibold">Phone</label>
                <input id="phoneNumber" type="tel" autoComplete="tel" placeholder="+254 7XX XXX XXX" className={field} value={profile.phoneNumber} onChange={(e) => setProfile({ ...profile, phoneNumber: e.target.value })} disabled={!loaded} />
              </div>
              <div className="md:col-span-1 xl:col-span-2">
                <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Email</label>
                <input id="email" className={`${field} bg-mist text-muted`} value={user.email ?? ''} readOnly />
                <p className="mt-1 text-sm text-muted">Your email is how you sign in, so it cannot be changed here.</p>
              </div>
              {notice && (
                <p role={notice.ok ? 'status' : 'alert'} className={`md:col-span-2 xl:col-span-3 text-sm ${notice.ok ? 'text-green-700' : 'text-red-600'}`}>{notice.text}</p>
              )}
              <div className="md:col-span-2 xl:col-span-3">
                <button type="submit" disabled={saving || !loaded} className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-ink disabled:opacity-60">
                  {saving ? 'Saving…' : 'Save my details'}
                </button>
              </div>
            </form>
          </section>
        )}

        {section === 'security' && (
          <section className={card} aria-labelledby="security-h">
            <h1 id="security-h" className="font-serif text-3xl font-medium tracking-tight text-ink">Password and sign-in</h1>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                ['Password', 'Only you know it. We store a protected version, never the password itself.'],
                ['Emailed code', 'Each sign-in also asks for a 6-digit code sent to your email.'],
                ['Remember me', 'Untick it on shared computers so you are signed out when the browser closes.'],
              ].map(([t, d]) => (
                <div key={t} className="rounded-xl border border-line bg-mist p-4">
                  <p className="flex items-center gap-2 font-semibold text-ink"><CheckCircle2 className="size-4 text-green-600" aria-hidden="true" />{t}</p>
                  <p className="mt-1 text-sm text-muted">{d}</p>
                </div>
              ))}
            </div>
            <h2 className="mt-8 text-lg font-semibold text-ink">Change your password</h2>
            <p className="mt-1 text-[15px] text-muted">We email a link to {user.email}. The link works once and expires in 1 hour.</p>
            <button type="button" onClick={sendReset} className="mt-4 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-ink">
              Email me a link to change my password
            </button>
            {resetNote && <p role="status" className="mt-3 text-sm text-muted">{resetNote}</p>}
          </section>
        )}

        {section === 'app' && (
          <section className={card} aria-labelledby="app-h">
            <h1 id="app-h" className="font-serif text-3xl font-medium tracking-tight text-ink">Get the Receipters app</h1>
            <p className="mt-2 text-[15px] text-muted">Sign in to the app with the same email to keep your receipts and documents on your phone.</p>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {[
                'Receive digital receipts from shops that use Receipters.',
                'Find any receipt in seconds with search and filters.',
                'Keep proof of purchase for returns and warranties.',
                'Track your spending and claim expenses.',
              ].map((t) => (
                <li key={t} className="flex items-start gap-2 text-[15px] text-ink">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green-600" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://apps.apple.com/gb/app/receipters/id6740431170" target="_blank" rel="noopener noreferrer">
                <Image src="/assets/app-store.svg" alt="Download on the App Store" width={170} height={51} />
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.receipters.app" target="_blank" rel="noopener noreferrer">
                <Image src="/assets/google-play.svg" alt="Get it on Google Play" width={170} height={51} />
              </a>
            </div>
          </section>
        )}

        {section === 'explore' && (
          <section aria-labelledby="explore-h">
            <h1 id="explore-h" className="mb-5 font-serif text-3xl font-medium tracking-tight text-ink">Jobs and reading</h1>
            <div className="grid gap-5 md:grid-cols-2">
              <Link href="/careers" className={`${card} group flex items-start gap-4 hover:border-primary`}>
                <Briefcase className="mt-0.5 size-7 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <span className="flex items-center gap-1.5 text-xl font-semibold text-ink">
                    Jobs at Receipters <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1 block text-[15px] text-muted">See open roles and apply with your account details.</span>
                </span>
              </Link>
              <Link href="/blogs" className={`${card} group flex items-start gap-4 hover:border-primary`}>
                <BookOpen className="mt-0.5 size-7 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <span className="flex items-center gap-1.5 text-xl font-semibold text-ink">
                    Read more <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1 block text-[15px] text-muted">Articles and news about digital receipts, documents and Receipters.</span>
                </span>
              </Link>
              <Link href="/about" className={`${card} group flex items-start gap-4 hover:border-primary md:col-span-2`}>
                <UserRound className="mt-0.5 size-7 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <span className="flex items-center gap-1.5 text-xl font-semibold text-ink">
                    About Receipters <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1 block text-[15px] text-muted">Who we are, what we build and where we work.</span>
                </span>
              </Link>
            </div>
          </section>
        )}

        {section === 'delete' && (
          <section className="rounded-xl border border-red-200 bg-white p-6" aria-labelledby="delete-h">
            <h1 id="delete-h" className="font-serif text-3xl font-medium tracking-tight text-ink">Delete my account</h1>
            <p className="mt-2 max-w-2xl text-[15px] text-muted">
              Deleting removes your Receipters account and its data. This cannot be undone.
            </p>
            <Link href="/delete-account" className="mt-6 inline-flex rounded-lg border border-red-600 px-6 py-3 text-sm font-semibold text-red-600 hover:bg-red-50">
              Continue to delete my account
            </Link>
          </section>
        )}
      </main>
    </div>
  );
}
