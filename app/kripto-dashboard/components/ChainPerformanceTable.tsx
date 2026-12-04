'use client';

import { CryptoSignal } from '@/lib/supabase';

interface ChainPerformanceTableProps {
  signals: CryptoSignal[];
  targetGainPct: number;
}

export default function ChainPerformanceTable({
  signals,
  targetGainPct,
}: ChainPerformanceTableProps) {
  const evaluated = signals.filter((s) => s.evaluated_at !== null);

  const grouped = new Map<
    string,
    { total: number; hits: number; sumMaxGain: number; sumClose: number }
  >();

  for (const row of evaluated) {
    const chain = (row.chain_id || 'unknown').toLowerCase();
    const current = grouped.get(chain) || {
      total: 0,
      hits: 0,
      sumMaxGain: 0,
      sumClose: 0,
    };

    current.total += 1;
    if ((row.max_gain_pct ?? 0) >= targetGainPct) current.hits += 1;
    current.sumMaxGain += row.max_gain_pct ?? 0;
    current.sumClose += row.final_change_24h_pct ?? 0;

    grouped.set(chain, current);
  }

  const rows = Array.from(grouped.entries())
    .map(([chain, stats]) => ({
      chain,
      total: stats.total,
      hits: stats.hits,
      winRate: (stats.hits / stats.total) * 100,
      avgMaxGain: stats.sumMaxGain / stats.total,
      avgClose: stats.sumClose / stats.total,
    }))
    .sort((a, b) => b.winRate - a.winRate);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-zinc-100">
            Performa Berdasarkan Chain
          </h2>
          <p className="text-xs text-zinc-400">
            Hanya menghitung sinyal yang telah selesai dievaluasi 24 jam
          </p>
        </div>
      </div>

      {rows.length === 0 ? (
        <p className="py-8 text-center text-sm text-zinc-500">
          Belum ada data sinyal yang selesai dievaluasi 24 jam.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-xs uppercase text-zinc-400">
                <th className="pb-3 pr-4">Chain</th>
                <th className="pb-3 px-4">Sinyal</th>
                <th className="pb-3 px-4">Win-Rate</th>
                <th className="pb-3 px-4">Avg Max Gain</th>
                <th className="pb-3 pl-4 text-right">Avg Close 24j</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/70">
              {rows.map((r) => (
                <tr key={r.chain} className="hover:bg-zinc-800/30">
                  <td className="py-3 pr-4 font-semibold uppercase text-cyan-400">
                    {r.chain}
                  </td>
                  <td className="py-3 px-4 text-zinc-300">
                    {r.hits}/{r.total}
                  </td>
                  <td className="py-3 px-4 font-semibold text-emerald-400">
                    {r.winRate.toFixed(1)}%
                  </td>
                  <td className="py-3 px-4 text-amber-400">
                    +{r.avgMaxGain.toFixed(1)}%
                  </td>
                  <td
                    className={`py-3 pl-4 text-right font-medium ${
                      r.avgClose >= 0 ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {r.avgClose >= 0 ? '+' : ''}
                    {r.avgClose.toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
