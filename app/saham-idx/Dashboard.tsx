'use client';

import { useMemo, useState } from 'react';
import TradingViewChart from './TradingViewChart';
import type { History, Signal } from './types';

const fmtPrice = (n: number | null | undefined) =>
  n == null ? '-' : Math.round(n).toLocaleString('id-ID');

const fmtDate = (d: string | null | undefined) =>
  d
    ? new Date(d + 'T00:00:00').toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '-';

const pctOf = (to: number | null | undefined, from: number | null | undefined) =>
  to == null || !from ? null : ((to - from) / from) * 100;

function Pct({ v }: { v: number | null | undefined }) {
  if (v == null || Number.isNaN(v)) return <span className="text-slate-400">-</span>;
  const cls = v > 0 ? 'text-emerald-600' : v < 0 ? 'text-red-600' : 'text-slate-500';
  return (
    <span className={`font-medium tabular-nums ${cls}`}>
      {v > 0 ? '+' : ''}
      {v.toFixed(2)}%
    </span>
  );
}

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="text-xs uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold text-slate-900">{children}</div>
    </div>
  );
}

export default function Dashboard({
  signals,
  history,
}: {
  signals: Signal[];
  history: History;
}) {
  const [q, setQ] = useState('');
  const [kat, setKat] = useState('');
  const [kw, setKw] = useState('');
  const [selId, setSelId] = useState<number | null>(null);

  const rows = useMemo(
    () =>
      signals.map((s) => {
        const h = history[s.kode] ?? [];
        const last = h.length ? h[h.length - 1] : null;
        return {
          ...s,
          last: last?.c ?? null,
          lastDate: last?.d ?? null,
          pctSince: pctOf(last?.c, s.price_at_capture),
        };
      }),
    [signals, history],
  );

  const kategoriOpts = useMemo(
    () => [...new Set(signals.flatMap((s) => s.kategori ?? []))].sort(),
    [signals],
  );
  const kataKunciOpts = useMemo(
    () => [...new Set(signals.flatMap((s) => s.kata_kunci ?? []))].sort(),
    [signals],
  );

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (!ql || r.kode.toLowerCase().includes(ql) || (r.judul ?? '').toLowerCase().includes(ql)) &&
        (!kat || (r.kategori ?? []).includes(kat)) &&
        (!kw || (r.kata_kunci ?? []).includes(kw)),
    );
  }, [rows, q, kat, kw]);

  const sel = filtered.find((r) => r.id === selId) ?? filtered[0] ?? null;

  const stats = useMemo(() => {
    const withH1 = filtered.filter((r) => r.change_pct != null);
    const avg = withH1.length
      ? withH1.reduce((a, r) => a + Number(r.change_pct), 0) / withH1.length
      : null;
    const win = withH1.length
      ? (withH1.filter((r) => Number(r.change_pct) > 0).length / withH1.length) * 100
      : null;
    return {
      total: filtered.length,
      unik: new Set(filtered.map((r) => r.kode)).size,
      avg,
      win,
      nH1: withH1.length,
    };
  }, [filtered]);

  // perubahan harga harian sejak saham terfilter
  const daily = useMemo(() => {
    if (!sel || !sel.price_at_capture) return [];
    const base = Number(sel.price_at_capture);
    let prev = base;
    return (history[sel.kode] ?? [])
      .filter((x) => x.d > sel.capture_date)
      .map((x) => {
        const row = { d: x.d, c: x.c, fromCap: pctOf(x.c, base), day: pctOf(x.c, prev) };
        prev = x.c;
        return row;
      });
  }, [sel, history]);

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Sinyal Keterbukaan Informasi IDX</h1>
        <p className="text-sm text-slate-500">
          Saham yang tertangkap workflow, kata kuncinya, harga saat terfilter, dan perubahan harga harian.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Total sinyal">{stats.total}</Stat>
        <Stat label="Saham unik">{stats.unik}</Stat>
        <Stat label={`Rata-rata H+1 (${stats.nH1})`}>
          <Pct v={stats.avg} />
        </Stat>
        <Stat label="Naik di H+1">
          {stats.win == null ? <span className="text-slate-400">-</span> : `${stats.win.toFixed(0)}%`}
        </Stat>
      </div>

      <div className="flex flex-wrap gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari kode / judul…"
          className="w-56 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        />
        <select
          value={kat}
          onChange={(e) => setKat(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">Semua kategori</option>
          {kategoriOpts.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
        <select
          value={kw}
          onChange={(e) => setKw(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">Semua kata kunci</option>
          {kataKunciOpts.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Tabel sinyal */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-3">
          <div className="max-h-[560px] overflow-auto">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-3 py-2">Tanggal</th>
                  <th className="px-3 py-2">Kode</th>
                  <th className="px-3 py-2">Kata kunci</th>
                  <th className="px-3 py-2 text-right">Harga terfilter</th>
                  <th className="px-3 py-2 text-right">Terakhir</th>
                  <th className="px-3 py-2 text-right">Sejak</th>
                  <th className="px-3 py-2 text-right">H+1</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((r) => (
                  <tr
                    key={r.id}
                    onClick={() => setSelId(r.id)}
                    className={`cursor-pointer hover:bg-slate-50 ${sel?.id === r.id ? 'bg-sky-50' : ''}`}
                  >
                    <td className="whitespace-nowrap px-3 py-2 text-slate-600">{fmtDate(r.capture_date)}</td>
                    <td className="px-3 py-2 font-semibold text-slate-900">{r.kode}</td>
                    <td className="px-3 py-2">
                      <div className="flex flex-wrap gap-1">
                        {(r.kata_kunci ?? []).map((k) => (
                          <span key={k} className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-700">
                            {k}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">{fmtPrice(r.price_at_capture)}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{fmtPrice(r.last)}</td>
                    <td className="px-3 py-2 text-right"><Pct v={r.pctSince} /></td>
                    <td className="px-3 py-2 text-right"><Pct v={r.change_pct} /></td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-3 py-10 text-center text-slate-400">
                      Belum ada data.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail saham terpilih */}
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 lg:col-span-2">
          {sel ? (
            <>
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-900">{sel.kode}</h2>
                  <a
                    href={`https://www.tradingview.com/symbols/IDX-${sel.kode}/`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-sky-600 hover:underline"
                  >
                    Buka di TradingView ↗
                  </a>
                </div>
                <p className="mt-1 text-sm text-slate-700">{sel.judul}</p>
                {sel.perihal && sel.perihal !== sel.judul && (
                  <p className="text-xs text-slate-500">{sel.perihal}</p>
                )}
                <div className="mt-2 flex flex-wrap gap-1">
                  {(sel.kategori ?? []).map((k) => (
                    <span key={k} className="rounded-full bg-sky-100 px-2 py-0.5 text-xs text-sky-800">
                      {k}
                    </span>
                  ))}
                </div>
                {sel.lampiran?.[0] && (
                  <a
                    href={sel.lampiran[0]}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block text-xs text-sky-600 hover:underline"
                  >
                    📎 Lampiran pengumuman
                  </a>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-sm">
                <div className="rounded-lg bg-slate-50 p-2">
                  <div className="text-xs text-slate-500">Saat terfilter</div>
                  <div className="font-semibold tabular-nums">{fmtPrice(sel.price_at_capture)}</div>
                </div>
                <div className="rounded-lg bg-slate-50 p-2">
                  <div className="text-xs text-slate-500">Terakhir</div>
                  <div className="font-semibold tabular-nums">{fmtPrice(sel.last)}</div>
                </div>
                <div className="rounded-lg bg-slate-50 p-2">
                  <div className="text-xs text-slate-500">Sejak terfilter</div>
                  <div><Pct v={sel.pctSince} /></div>
                </div>
              </div>

              <div>
                <h3 className="mb-1 text-sm font-semibold text-slate-700">Perubahan harga harian</h3>
                <div className="max-h-56 overflow-auto rounded-lg border border-slate-100">
                  <table className="w-full text-sm">
                    <thead className="sticky top-0 bg-slate-50 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-2 py-1 text-left">Tanggal</th>
                        <th className="px-2 py-1 text-right">Penutupan</th>
                        <th className="px-2 py-1 text-right">Harian</th>
                        <th className="px-2 py-1 text-right">Sejak terfilter</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {daily.map((d) => (
                        <tr key={d.d}>
                          <td className="px-2 py-1 text-slate-600">{fmtDate(d.d)}</td>
                          <td className="px-2 py-1 text-right tabular-nums">{fmtPrice(d.c)}</td>
                          <td className="px-2 py-1 text-right"><Pct v={d.day} /></td>
                          <td className="px-2 py-1 text-right"><Pct v={d.fromCap} /></td>
                        </tr>
                      ))}
                      {daily.length === 0 && (
                        <tr>
                          <td colSpan={4} className="px-2 py-4 text-center text-slate-400">
                            Belum ada hari bursa setelah tanggal terfilter.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <p className="py-10 text-center text-slate-400">Pilih saham di tabel.</p>
          )}
        </div>
      </div>

      {sel && (
        <div className="rounded-xl border border-slate-200 bg-white p-2">
          <TradingViewChart kode={sel.kode} />
        </div>
      )}

      <p className="text-xs text-slate-400">
        Harga dari Yahoo Finance (bisa tertunda) dan tidak resmi. Bukan rekomendasi investasi.
      </p>
    </div>
  );
}