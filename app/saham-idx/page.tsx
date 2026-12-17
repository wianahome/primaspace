import type { Metadata } from 'next';
import Dashboard from './Dashboard';
import type { Candle, History, Signal } from './types';

export const metadata: Metadata = {
  title: 'Dashboard Sinyal IDX',
  robots: { index: false, follow: false },
};
export const dynamic = 'force-dynamic';

const SB_URL = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY; // JANGAN pakai awalan NEXT_PUBLIC_
const DASH_KEY = process.env.IDX_DASHBOARD_KEY;

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

async function getSignals(): Promise<Signal[]> {
  const res = await fetch(
    `${SB_URL}/rest/v1/idx_signals?select=*&order=captured_at.desc&limit=500`,
    {
      headers: { apikey: SB_KEY!, Authorization: `Bearer ${SB_KEY}` },
      cache: 'no-store',
    },
  );
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  return res.json();
}

async function getCandles(kode: string): Promise<[string, Candle[]]> {
  try {
    const res = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(kode)}.JK?interval=1d&range=3mo`,
      { headers: { 'User-Agent': UA, Accept: 'application/json' }, next: { revalidate: 900 } },
    );
    if (!res.ok) return [kode, []];
    const j = await res.json();
    const r = j?.chart?.result?.[0];
    const ts: number[] = r?.timestamp ?? [];
    const closes: (number | null)[] = r?.indicators?.quote?.[0]?.close ?? [];
    const out: Candle[] = [];
    ts.forEach((t, i) => {
      const c = closes[i];
      if (c != null) out.push({ d: new Date((t + 7 * 3600) * 1000).toISOString().slice(0, 10), c });
    });
    return [kode, out];
  } catch {
    return [kode, []];
  }
}

async function getHistory(kodes: string[]): Promise<History> {
  const out: History = {};
  for (let i = 0; i < kodes.length; i += 6) {
    const part = await Promise.all(kodes.slice(i, i + 6).map(getCandles));
    for (const [k, v] of part) out[k] = v;
  }
  return out;
}

function Msg({ title, body }: { title: string; body: string }) {
  return (
    <div className="mx-auto max-w-lg p-10 text-center">
      <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
      <p className="mt-2 text-sm text-slate-500">{body}</p>
    </div>
  );
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const { key } = await searchParams;

  // Aman secara default: tanpa IDX_DASHBOARD_KEY di server, halaman tertutup.
  if (!DASH_KEY || key !== DASH_KEY) {
    return <Msg title="Akses ditolak" body="Buka dengan ?key=KUNCI_DASHBOARD_ANDA." />;
  }
  if (!SB_URL || !SB_KEY) {
    return <Msg title="Konfigurasi belum lengkap" body="Isi SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di .env.local." />;
  }

  try {
    const signals = await getSignals();
    const kodes = [...new Set(signals.map((s) => s.kode))].filter((k) => /^[A-Z0-9]{3,5}$/.test(k));
    const history = await getHistory(kodes);
    return <Dashboard signals={signals} history={history} />;
  } catch (e) {
    return <Msg title="Gagal memuat data" body={e instanceof Error ? e.message : String(e)} />;
  }
}