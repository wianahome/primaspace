'use client';

import { useEffect, useState } from 'react';
import { supabase, CryptoSignal } from '@/lib/supabase';
import KpiCards from './components/KpiCards';
import ChainPerformanceTable from './components/ChainPerformanceTable';
import SignalsTable from './SignalsTable';

export default function CryptoDashboardPage() {
  const [signals, setSignals] = useState<CryptoSignal[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedChain, setSelectedChain] = useState<string>('all');
  const [targetGainPct, setTargetGainPct] = useState<number>(30);

  async function loadSignals() {
    setLoading(true);
    const { data, error } = await supabase
      .from('crypto_hype_signals')
      .select('*')
      .order('detected_at', { ascending: false })
      .limit(200);

    if (!error && data) {
      setSignals(data as CryptoSignal[]);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadSignals();
  }, []);

  const chains = Array.from(
    new Set(signals.map((s) => (s.chain_id || '').toLowerCase()).filter(Boolean))
  );

  const filteredSignals =
    selectedChain === 'all'
      ? signals
      : signals.filter(
          (s) => (s.chain_id || '').toLowerCase() === selectedChain
        );

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Header & Filter Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
              n8n + Supabase Signal Analytics
            </span>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Early Hype Crypto Performance Dashboard
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Evaluasi win-rate, puncak kenaikan 24 jam, dan performa per jaringan
              dari sinyal DEX otomatis.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selectedChain}
              onChange={(e) => setSelectedChain(e.target.value)}
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 focus:border-cyan-500 focus:outline-none"
            >
              <option value="all">Semua Chain</option>
              {chains.map((chain) => (
                <option key={chain} value={chain}>
                  {chain.toUpperCase()}
                </option>
              ))}
            </select>

            <select
              value={targetGainPct}
              onChange={(e) => setTargetGainPct(Number(e.target.value))}
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 focus:border-cyan-500 focus:outline-none"
            >
              <option value={20}>Target Win: +20%</option>
              <option value={30}>Target Win: +30%</option>
              <option value={50}>Target Win: +50%</option>
              <option value={100}>Target Win: +100% (2x)</option>
            </select>

            <button
              onClick={loadSignals}
              className="rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-4 py-2 text-sm font-medium text-cyan-300 transition hover:bg-cyan-500/25"
            >
              Refresh Data
            </button>
          </div>
        </div>

        {loading ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-12 text-center text-sm text-zinc-400">
            Memuat data sinyal dari Supabase...
          </div>
        ) : (
          <>
            <KpiCards
              signals={filteredSignals}
              targetGainPct={targetGainPct}
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-1">
                <ChainPerformanceTable
                  signals={filteredSignals}
                  targetGainPct={targetGainPct}
                />
              </div>
              <div className="lg:col-span-2">
                <SignalsTable signals={filteredSignals} />
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
