'use client';

import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, RefreshCw } from 'lucide-react';

type Connection = {
  connected: boolean;
  environment?: string;
  cu_type?: string;
  tin?: string;
  bhf_id?: string;
  device_serial?: string;
  taxpayer?: string | null;
  cu_id?: string | null;
  mrc_no?: string | null;
  connected_at?: string | null;
};
type Product = { product_id: string; code: string; name: string; active: boolean; businesses: number; last_used_at: string | null };
type Business = {
  receipters_id: string;
  product: string;
  ref: string;
  name: string | null;
  created_at: string;
  sales_sent: number;
  refused: number;
  last_call_at: string | null;
};
type Call = {
  id: string;
  at: string;
  product: string | null;
  business: string | null;
  op: string;
  ref: string | null;
  result_cd: string;
  result_msg: string | null;
  ms: number | null;
};
type Overview = {
  connection: Connection;
  last_24h: { sales: number; refused: number; calls: number };
  products: Product[];
  businesses: Business[];
  calls: Call[];
};

const OK_CODES = new Set(['000', '921', '994', '001']);
const OPS: Record<string, string> = {
  saveSale: 'Sale',
  saveItem: 'Product',
  init: 'Device set-up',
  notices: 'Notices',
  codes: 'Code lists',
  itemClasses: 'Item classes',
  saveStockIO: 'Stock movement',
  saveStockMaster: 'Stock level',
  savePurchase: 'Purchase',
};

const when = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleString('en-KE', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'Never';
const num = (n?: number) => Number(n || 0).toLocaleString('en-KE');

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6 rounded-xl border border-line bg-white">
      <h2 className="border-b border-line px-5 py-3.5 text-[15px] font-semibold">{title}</h2>
      {children}
    </section>
  );
}

/** The eTIMS hub in the owners console: Receipters' KRA connection, the products and businesses using it, and what went to KRA. */
export default function EtimsHub() {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [loadedAt, setLoadedAt] = useState<Date | null>(null);

  const load = useCallback(async () => {
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/console/etims', { cache: 'no-store' });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.message || 'The eTIMS hub did not answer. Try again shortly.');
      setData(body as Overview);
      setLoadedAt(new Date());
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const c = data?.connection;
  const live = c?.environment === 'production';

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white px-5 py-3.5">
        <p className="text-[15px]">
          {c ? (
            c.connected ? (
              <>
                <span className="mr-2 inline-block size-2.5 rounded-full bg-green-500 align-middle" aria-hidden="true" />
                Connected to KRA
              </>
            ) : (
              <>
                <span className="mr-2 inline-block size-2.5 rounded-full bg-red-500 align-middle" aria-hidden="true" />
                Not connected to KRA
              </>
            )
          ) : (
            'Loading the hub…'
          )}
          {c && (
            <span className={`ml-2 rounded-md px-2 py-0.5 text-xs font-semibold ${live ? 'bg-green-100 text-green-900' : 'bg-amber-100 text-amber-900'}`}>
              {live ? 'Live' : 'Sandbox'}
            </span>
          )}
        </p>
        <div className="flex items-center gap-4 text-sm font-semibold">
          <button type="button" onClick={() => void load()} disabled={busy} className="inline-flex items-center gap-1.5 text-primary hover:underline disabled:opacity-60">
            <RefreshCw className={`size-4 ${busy ? 'animate-spin' : ''}`} aria-hidden="true" /> Refresh
          </button>
          <a href="https://etims.receipters.com/health" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-ink">
            Health <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {error && <p role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-[15px] text-red-700">{error}</p>}

      {data && c && (
        <>
          <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {(
              [
                ['Sales sent to KRA, last 24 hours', num(data.last_24h.sales)],
                ['Refused by KRA, last 24 hours', num(data.last_24h.refused)],
                ['Products', num(data.products.length)],
                ['Businesses', num(data.businesses.length)],
              ] as Array<[string, string]>
            ).map(([label, value]) => (
              <div key={label} className="rounded-xl border border-line bg-white p-5">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="mt-1 font-mono text-2xl font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          <Card title="KRA connection">
            <dl className="grid grid-cols-1 gap-x-8 gap-y-3 px-5 py-4 text-[15px] sm:grid-cols-2 lg:grid-cols-3">
              {(
                [
                  ['Taxpayer', c.taxpayer],
                  ['KRA PIN', c.tin],
                  ['Branch', c.bhf_id],
                  ['Device serial', c.device_serial],
                  ['Control unit', c.cu_id],
                  ['Type', c.cu_type?.toUpperCase()],
                  ['Connected', c.connected_at ? when(c.connected_at) : null],
                ] as Array<[string, string | null | undefined]>
              ).map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="font-mono">{value || '—'}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card title="Products">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[15px]">
                <thead className="text-sm text-muted">
                  <tr>
                    <th className="px-5 py-2.5 font-medium">Product</th>
                    <th className="px-5 py-2.5 font-medium">Receipters ID</th>
                    <th className="px-5 py-2.5 font-medium">Businesses</th>
                    <th className="px-5 py-2.5 font-medium">Last call</th>
                  </tr>
                </thead>
                <tbody>
                  {data.products.map((p) => (
                    <tr key={p.product_id} className="border-t border-line">
                      <td className="px-5 py-3 font-semibold">
                        {p.name}
                        {!p.active && <span className="ml-2 rounded-md bg-gray-100 px-2 py-0.5 text-xs font-semibold text-muted">Off</span>}
                      </td>
                      <td className="px-5 py-3 font-mono">{p.product_id}</td>
                      <td className="px-5 py-3">{num(p.businesses)}</td>
                      <td className="px-5 py-3 text-muted">{when(p.last_used_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card title="Businesses">
            {data.businesses.length === 0 ? (
              <p className="px-5 py-4 text-[15px] text-muted">
                No business has turned on eTIMS yet. A business appears here when its admin turns on eTIMS-KRA in its product.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[15px]">
                  <thead className="text-sm text-muted">
                    <tr>
                      <th className="px-5 py-2.5 font-medium">Receipters ID</th>
                      <th className="px-5 py-2.5 font-medium">Business</th>
                      <th className="px-5 py-2.5 font-medium">Product</th>
                      <th className="px-5 py-2.5 font-medium">Sales sent</th>
                      <th className="px-5 py-2.5 font-medium">Refused</th>
                      <th className="px-5 py-2.5 font-medium">Last call</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.businesses.map((b) => (
                      <tr key={b.receipters_id} className="border-t border-line">
                        <td className="px-5 py-3 font-mono">{b.receipters_id}</td>
                        <td className="px-5 py-3 font-semibold">{b.name || `#${b.ref}`}</td>
                        <td className="px-5 py-3">{b.product}</td>
                        <td className="px-5 py-3">{num(b.sales_sent)}</td>
                        <td className={`px-5 py-3 ${b.refused ? 'font-semibold text-red-700' : ''}`}>{num(b.refused)}</td>
                        <td className="px-5 py-3 text-muted">{when(b.last_call_at)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>

          <Card title="Latest calls to KRA">
            {data.calls.length === 0 ? (
              <p className="px-5 py-4 text-[15px] text-muted">Nothing has been sent to KRA yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[15px]">
                  <thead className="text-sm text-muted">
                    <tr>
                      <th className="px-5 py-2.5 font-medium">When</th>
                      <th className="px-5 py-2.5 font-medium">What</th>
                      <th className="px-5 py-2.5 font-medium">Business</th>
                      <th className="px-5 py-2.5 font-medium">KRA said</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.calls.map((k) => {
                      const ok = OK_CODES.has(k.result_cd);
                      return (
                        <tr key={k.id} className="border-t border-line">
                          <td className="whitespace-nowrap px-5 py-3 text-muted">{when(k.at)}</td>
                          <td className="px-5 py-3">
                            {OPS[k.op] || k.op}
                            {k.product && <span className="text-muted"> · {k.product}</span>}
                          </td>
                          <td className="px-5 py-3 font-mono text-sm">{k.business || '—'}</td>
                          <td className={`px-5 py-3 ${ok ? 'text-green-800' : 'text-red-700'}`}>
                            <span className="font-mono">{k.result_cd}</span> {k.result_msg}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Card>

          {loadedAt && <p className="mt-3 text-sm text-muted">Updated {loadedAt.toLocaleTimeString()}. Figures come straight from etims.receipters.com.</p>}
        </>
      )}
    </div>
  );
}
