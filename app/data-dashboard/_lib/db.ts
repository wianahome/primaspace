import { supabaseAdmin } from './supabase-admin';
import { hiddenTables } from './menu';

export type TableInfo = { name: string; kind: 'table' | 'view' };

type RpcRow = { table_name: string; kind: string };

// Daftar semua tabel dan view di schema public (lewat fungsi dashboard_list_tables).
export async function listTables(): Promise<TableInfo[]> {
  const { data, error } = await supabaseAdmin().rpc('dashboard_list_tables');
  if (error) {
    throw new Error(`Gagal membaca daftar tabel: ${error.message}. Sudah menjalankan dashboard-tables.sql?`);
  }
  return ((data ?? []) as RpcRow[])
    .filter((r) => !hiddenTables.includes(r.table_name))
    .map((r) => ({ name: r.table_name, kind: r.kind === 'view' ? 'view' : 'table' }));
}

export async function countRows(name: string): Promise<number | null> {
  const { count, error } = await supabaseAdmin()
    .from(name)
    .select('*', { count: 'exact', head: true });
  return error ? null : (count ?? 0);
}

export type RowsResult = {
  rows: Record<string, unknown>[];
  total: number | null;
  error: string | null;
};

export async function getRows(
  name: string,
  page: number,
  pageSize: number,
  sort?: string,
  dir: 'asc' | 'desc' = 'desc'
): Promise<RowsResult> {
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const run = async (orderCol?: string) => {
    const base = supabaseAdmin().from(name).select('*', { count: 'exact' });
    const query = orderCol
      ? base.order(orderCol, { ascending: dir === 'asc' }).range(from, to)
      : base.range(from, to);
    return await query;
  };

  // Default urut berdasarkan id terbaru; kalau tabel tidak punya kolom id, ulangi tanpa urutan.
  let res = await run(sort ?? 'id');
  if (res.error && !sort) res = await run();

  if (res.error) {
    return { rows: [], total: null, error: res.error.message };
  }
  return {
    rows: (res.data ?? []) as Record<string, unknown>[],
    total: res.count ?? null,
    error: null,
  };
}
