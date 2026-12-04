import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAuth } from '../../../_lib/auth';
import { getRows, listTables } from '../../../_lib/db';
import { BASE } from '../../../_lib/menu';

const PAGE_SIZE = 25;
const MAX_CELL = 100;

type Props = {
  params: Promise<{ name: string }>;
  searchParams: Promise<{ page?: string; sort?: string; dir?: string }>;
};

function format(value: unknown): string {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

export default async function TablePage({ params, searchParams }: Props) {
  await requireAuth();

  const { name } = await params;
  const sp = await searchParams;

  // Hanya nama yang benar-benar ada di database yang boleh dibuka.
  const tables = await listTables();
  const info = tables.find((t) => t.name === name);
  if (!info) notFound();

  const page = Math.max(1, parseInt(sp.page ?? '1', 10) || 1);
  const sort = sp.sort && /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(sp.sort) ? sp.sort : undefined;
  const dir: 'asc' | 'desc' = sp.dir === 'asc' ? 'asc' : 'desc';

  const { rows, total, error } = await getRows(name, page, PAGE_SIZE, sort, dir);
  const columns = rows.length > 0 ? Object.keys(rows[0]) : [];
  const totalPages = total === null ? null : Math.max(1, Math.ceil(total / PAGE_SIZE));

  const basePath = `${BASE}/table/${encodeURIComponent(name)}`;
  const href = (p: number, s?: string, d?: string) => {
    const q = new URLSearchParams();
    if (p > 1) q.set('page', String(p));
    if (s) q.set('sort', s);
    if (s && d) q.set('dir', d);
    const qs = q.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-3">
        <h1 className="text-xl font-semibold text-white">{name}</h1>
        <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] text-neutral-300">
          {info.kind === 'view' ? 'view' : 'tabel'}
        </span>
        {total !== null && (
          <span className="text-sm text-neutral-400">{total.toLocaleString('id-ID')} baris</span>
        )}
      </div>

      {error && (
        <p className="mt-4 rounded-md border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          Gagal memuat data: {error}
        </p>
      )}

      {!error && rows.length === 0 && (
        <p className="mt-6 text-sm text-neutral-400">Tidak ada data.</p>
      )}

      {rows.length > 0 && (
        <div className="mt-4 overflow-x-auto rounded-lg border border-white/10">
          <table className="min-w-full text-left text-xs">
            <thead className="bg-neutral-900 text-neutral-300">
              <tr>
                {columns.map((col) => {
                  const nextDir = sort === col && dir === 'desc' ? 'asc' : 'desc';
                  const arrow = sort === col ? (dir === 'asc' ? ' ↑' : ' ↓') : '';
                  return (
                    <th key={col} className="whitespace-nowrap px-3 py-2 font-medium">
                      <Link href={href(1, col, nextDir)} className="hover:text-white">
                        {col}
                        {arrow}
                      </Link>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {rows.map((row, i) => (
                <tr key={i} className="hover:bg-white/5">
                  {columns.map((col) => {
                    const text = format(row[col]);
                    const short = text.length > MAX_CELL ? text.slice(0, MAX_CELL) + '…' : text;
                    return (
                      <td
                        key={col}
                        title={text.length > MAX_CELL ? text : undefined}
                        className={[
                          'max-w-xs px-3 py-2 align-top',
                          text === '—' ? 'text-neutral-600' : 'text-neutral-200',
                        ].join(' ')}
                      >
                        {short}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPages !== null && totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between text-sm text-neutral-400">
          <span>
            Halaman {page} dari {totalPages}
          </span>
          <div className="flex gap-2">
            {page > 1 && (
              <Link
                href={href(page - 1, sort, sort ? dir : undefined)}
                className="rounded-md border border-white/10 px-3 py-1.5 hover:bg-white/5"
              >
                ← Sebelumnya
              </Link>
            )}
            {page < totalPages && (
              <Link
                href={href(page + 1, sort, sort ? dir : undefined)}
                className="rounded-md border border-white/10 px-3 py-1.5 hover:bg-white/5"
              >
                Berikutnya →
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
