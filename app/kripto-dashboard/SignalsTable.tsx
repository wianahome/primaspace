'use client';

import { CryptoSignal } from '@/lib/supabase';

interface SignalsTableProps {
  signals: CryptoSignal[];
}

function formatUsd(val: number | null) {
  if (val === null || val === undefined || Number.isNaN(val)) return '-';
  if (val < 0.01) return `$${val.toFixed(6)}`;
  return `$${val.toLocaleString('en-US', { maximumFractionDigits: 4 })}`;
}

function formatCompactUsd(val: number | null) {
  if (val === null || val === undefined) return '-';
  return `$${val.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

export default function SignalsTable({ signals }: SignalsTableProps) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-zinc-100">
          Log Sinyal & Hasil Evaluasi
        </h2>
        <p className="text-xs text-zinc-400">
          Riwayat token lolos filter keamanan & likuiditas dari n8n
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-xs uppercase text-zinc-400">
              <th className="pb-3 pr-4">Token</th>
              <th className="pb-3 px-4">Chain</th>
              <th className="pb-3 px-4">Entry</th>
              <th className="pb-3 px-4">Likuiditas</th>
              <th className="pb-3 px-4">Max Gain</th>
              <th className="pb-3 px-4">Close 24j</th>
              <th className="pb-3 px-4">Status</th>
              <th className="pb-3 pl-4 text-right">Grafik</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/70">
            {signals.map((sig) => {
              const maxGain = sig.max_gain_pct ?? 0;
              const close24h = sig.final_change_24h_pct;

              return (
                <tr key={sig.id} className="hover:bg-zinc-800/30">
                  <td className="py-3.5 pr-4">
                    <div className="font-semibold text-zinc-100">
                      {sig.symbol}{' '}
                      <span className="text-xs font-normal text-zinc-400">
                        {sig.name || ''}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] text-zinc-500">
                      {sig.token_address.slice(0, 6)}...
                      {sig.token_address.slice(-4)}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 uppercase text-xs font-semibold text-cyan-400">
                    {sig.chain_id}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-zinc-200">
                    {formatUsd(sig.entry_price_usd)}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-300">
                    {formatCompactUsd(sig.liquidity_usd)}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-amber-400">
                    {sig.max_gain_pct !== null
                      ? `${maxGain >= 0 ? '+' : ''}${maxGain.toFixed(1)}%`
                      : 'Pending'}
                  </td>
                  <td
                    className={`py-3.5 px-4 font-semibold ${
                      close24h === null
                        ? 'text-zinc-500'
                        : close24h >= 0
                        ? 'text-emerald-400'
                        : 'text-rose-400'
                    }`}
                  >
                    {close24h !== null
                      ? `${close24h >= 0 ? '+' : ''}${close24h.toFixed(1)}%`
                      : 'Menunggu 24j'}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] text-emerald-300">
                      {sig.security_status || 'Verified'}
                    </span>
                  </td>
                  <td className="py-3.5 pl-4 text-right">
                    {sig.dex_url ? (
                      <a
                        href={sig.dex_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-cyan-400 hover:underline"
                      >
                        DEX Screener ↗
                      </a>
                    ) : (
                      '-'
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
