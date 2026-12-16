'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import ProductLogo from '@/components/console/ProductLogo';
import { ExternalLink } from 'lucide-react';
import { consoleProducts, webApps } from '@/lib/console/data';

/** Frame for every signed-in console page. The console is its own space, so it carries no marketing navigation. */
export default function ConsoleShell({ owner, children }: { owner: string; children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const signOut = async () => {
    await fetch('/api/console/logout', { method: 'POST' });
    router.refresh();
  };

  return (
    <div className="console-rounded min-h-screen bg-mist text-ink">
      <header className="bg-primary-depth text-white">
        <div className="flex h-16 items-center justify-between gap-4 px-5 sm:px-6">
          <Link href="/console" className="flex items-center gap-3">
            <span className="relative block size-8">
              <Image src="/img/logo.svg" alt="" fill className="object-contain" />
            </span>
            <span className="font-serif text-[1.35rem] leading-none">Receipters</span>
            <span className="hidden border-l border-white/30 pl-3 text-[15px] font-semibold sm:inline">Owners console</span>
          </Link>
          <div className="flex items-center gap-5 text-sm">
            <span className="hidden text-white/80 md:inline">{owner}</span>
            <button type="button" onClick={signOut} className="font-semibold text-white/90 hover:text-white">
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div role="note" className="border-b border-line bg-white">
        <p className="px-5 py-2.5 text-sm text-muted sm:px-6">
          Invites email the person you invite. Admin accounts are not stored yet, so this list empties when you reload the page.
        </p>
      </div>

      <div className="flex gap-8 px-5 py-6 sm:px-6 lg:py-8">
        <nav aria-label="Products" className="hidden w-52 shrink-0 lg:block">
          <h2 className="pb-1 font-serif text-2xl font-medium tracking-tight">Your apps</h2>
          <ul className="m-0 mt-4 list-none space-y-2 p-0">
            {webApps.map((a) => (
              <li key={a.url}>
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-xl border border-line bg-white px-3 py-2.5 transition-colors hover:border-primary/50"
                >
                  <span className="flex items-center gap-3 text-[15px] font-semibold text-ink group-hover:text-primary">
                    <span className="relative block size-[30px] shrink-0 rounded-md border border-line bg-white p-1">
                      <Image src="/img/logo.svg" alt="" fill className="object-contain p-1" />
                    </span>
                    <span className="min-w-0 flex-1">{a.name}</span>
                    <ExternalLink className="size-3.5 shrink-0 text-muted group-hover:text-primary" aria-hidden="true" />
                  </span>
                  <span className="mt-1 block truncate pl-[42px] text-xs text-muted">{a.host}</span>
                </a>
              </li>
            ))}
          </ul>

          <h2 className="mt-8 pb-1 font-serif text-2xl font-medium tracking-tight">Products</h2>
          <ul className="m-0 mt-4 list-none space-y-2 p-0">
            {consoleProducts.map((p) => {
              const href = `/console/${p.slug}`;
              const active = pathname === `/console/${p.slug}`;
              const cls = `flex items-center gap-3 rounded-xl border bg-white px-3 py-2.5 text-[15px] font-semibold transition-colors ${active ? 'border-primary text-ink shadow-[0_8px_20px_-14px_rgba(14,20,51,0.45)]' : 'border-line text-ink hover:border-primary/50 hover:text-primary'}`;
              const inner = (
                <>
                  <ProductLogo product={p} size={30} />
                  <span className="min-w-0 flex-1">
                    <span className={`inline-block max-w-full truncate align-middle ${active ? 'rounded-md bg-primary px-2 py-0.5 text-white' : ''}`}>{p.name}</span>
                  </span>
                </>
              );
              return (
                <li key={p.slug}>
                  <Link href={href} aria-current={active ? 'page' : undefined} className={cls}>{inner}</Link>
                </li>
              );
            })}
          </ul>

        </nav>
        <main className="min-w-0 flex-1">
          {/* Phones and tablets have no Products list, so they choose the product here. */}
          <div className="mb-5 flex items-center gap-3 lg:hidden">
            <label htmlFor="switch-product" className="text-sm font-semibold text-muted">Product</label>
            <select
              id="switch-product"
              value={pathname.split('/')[2] ?? ''}
              onChange={(e) => router.push(`/console/${e.target.value}`)}
              className="flex-1 border border-line bg-white px-3 py-2.5 text-sm font-semibold text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              {consoleProducts.map((p) => (
                <option key={p.slug} value={p.slug}>{p.name}</option>
              ))}
            </select>
          </div>
          {/* Phones and tablets: the web apps sit in one row above the page. */}
          <div className="mb-5 flex flex-wrap gap-2 lg:hidden">
            {webApps.map((a) => (
              <a
                key={a.url}
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-ink hover:border-primary/50 hover:text-primary"
              >
                {a.name}
                <ExternalLink className="size-3.5 text-muted" aria-hidden="true" />
              </a>
            ))}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
