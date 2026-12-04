'use client';

import { CryptoSignal } from '@/lib/supabase';

interface KpiCardsProps {
  signals: CryptoSignal[];
  targetGainPct: number;
}

export default function KpiCards({ signals, targetGainPct }: KpiCardsProps) {
  const evaluated = signals.filter((s) => s.evaluated_at !== null);
  const totalEvaluated = evaluated.length;

  const hits = evaluated.filter(
    (s) => (s.max_gain_pct ?? 0) >= targetGainPct
  ).length;

  const winRate =
    totalEvaluated > 0 ? ((hits / totalEvaluated) * 100).toFixed(1) : '0.0';

  const avgMaxGain =
    totalEvaluated > 0
      ? (
          evaluated.reduce((acc, s) => acc + (s.max_gain_pct ?? 0), 0) /
          totalEvaluated
        ).toFixed(1)
      : '0.0';

  const avgClose24h =
    totalEvaluated > 0
      ? (
          evaluated.reduce(
            (acc, s) => acc + (s.final_change_24h_pct ?? 0),
            0
          ) / totalEvaluated
        ).toFixed(1)
      : '0.0';

  const cards = [
    {
      label: 'Total Sinyal Tercatat',
      value: signals.length.toString(),
      sub: `${totalEvaluated} sudah dievaluasi 24j`,
      accent: 'text-cyan-400',
    },
    {
      label: `Win-Rate (Target +${targetGainPct}%)`,
      value: `${winRate}%`,
      sub: `${hits} dari ${totalEvaluated} sinyal mencapai target`,
      accent: 'text-emerald-400',
    },
    {
      label: 'Rata-Rata Puncak Gain (24j)',
      value: `${Number(avgMaxGain) >= 0 ? '+' : ''}${avgMaxGain}%`,
      sub: 'Potensi puncak tertinggi sinyal',
      accent: 'text-amber-400',
    },
    {
      label: 'Rata-Rata Hasil Close 24j',
      value: `${Number(avgClose24h) >= 0 ? '+' : ''}${avgClose24h}%`,
      sub: 'Jika ditahan penuh 24 jam',
      accent:
        Number(avgClose24h) >= 0 ? 'text-emerald-400' : 'text-rose-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 backdrop-blur-sm"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
            {card.label}
          </p>
          <p className={`mt-2 text-3xl font-bold tracking-tight ${card.accent}`}>
            {card.value}
          </p>
          <p className="mt-1.5 text-xs text-zinc-500">{card.sub}</p>
        </div>
      ))}
    </div>
  );
}
