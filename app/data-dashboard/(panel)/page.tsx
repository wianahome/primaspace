import Link from 'next/link';
import { requireAuth } from '../_lib/auth';
import { countRows, listTables } from '../_lib/db';
import { BASE } from '../_lib/menu';

export default async function OverviewPage() {
  await requireAuth();
  const tables = await listTables();
  const counts = await Promise.all(tables.map((t) => countRows(t.name)));

  return (
    <div>
      <h1 className="text-xl font-semibold text-white">Ringkasan</h1>
      <p className="mt-1 text-sm text-neutral-400">
        {tables.length} tabel dan view di database. Klik salah satu untuk melihat isinya.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {tables.map((t, i) => (
          <Link
            key={t.name}
            href={`${BASE}/table/${encodeURIComponent(t.name)}`}
            className="rounded-lg border border-white/10 bg-neutral-900 p-4 transition-colors hover:border-white/30"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-medium text-white">{t.name}</span>
              <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] text-neutral-300">
                {t.kind === 'view' ? 'view' : 'tabel'}
              </span>
            </div>
            <p className="mt-3 text-2xl font-semibold text-white">
              {counts[i] === null ? '—' : counts[i]!.toLocaleString('id-ID')}
            </p>
            <p className="text-xs text-neutral-500">baris</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
