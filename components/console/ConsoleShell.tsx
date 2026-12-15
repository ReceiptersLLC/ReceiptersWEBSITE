'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ExternalLink } from 'lucide-react';
import ProductLogo from '@/components/console/ProductLogo';
import { consoleProducts } from '@/lib/console/data';

/** Frame for every signed-in console page. The console is its own space, so it carries no marketing navigation. */
export default function ConsoleShell({ owner, children }: { owner: string; children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const signOut = async () => {
    await fetch('/api/console/logout', { method: 'POST' });
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-mist text-ink">
      <header className="bg-primary-depth text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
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
        <p className="mx-auto max-w-7xl px-5 py-2.5 text-sm text-muted sm:px-8">
          <strong className="font-semibold text-ink">Sample data.</strong> The accounts below are examples and are not saved.
          Invites are real: they email the person you invite.
        </p>
      </div>

      <div className="mx-auto flex max-w-7xl gap-10 px-5 py-10 sm:px-8 lg:py-14">
        <nav aria-label="Products" className="hidden w-56 shrink-0 lg:block">
          <Link
            href="/console"
            className={`block border-b-2 pb-3 font-serif text-2xl font-medium tracking-tight ${pathname === '/console' ? 'border-primary text-ink' : 'border-line text-ink hover:border-primary'}`}
          >
            Products
          </Link>
          <ul className="m-0 mt-2 list-none p-0">
            {consoleProducts.map((p) => {
              const href = p.externalConsoleUrl ?? `/console/${p.slug}`;
              const active = pathname === `/console/${p.slug}`;
              const cls = `flex items-center gap-3 border-b border-line py-2.5 text-[15px] font-semibold transition-colors ${active ? 'text-primary' : 'text-ink hover:text-primary'}`;
              const inner = (
                <>
                  <ProductLogo product={p} size={30} />
                  <span className={`min-w-0 flex-1 truncate ${active ? 'underline decoration-2 underline-offset-4' : ''}`}>{p.name}</span>
                  {p.externalConsoleUrl && <ExternalLink className="size-3.5 text-muted" aria-label="Opens in a new tab" />}
                </>
              );
              return (
                <li key={p.slug}>
                  {p.externalConsoleUrl ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                  ) : (
                    <Link href={href} aria-current={active ? 'page' : undefined} className={cls}>{inner}</Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
