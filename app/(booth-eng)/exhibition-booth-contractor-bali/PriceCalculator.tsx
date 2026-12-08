'use client';

import React, { useState } from 'react';
import {
  Calculator,
  Check,
  Info,
  MessageSquare,
  Sparkles,
} from 'lucide-react';

type BuildTier = 'shell-upgrade' | 'custom-standard' | 'custom-premium';
type Currency = 'USD' | 'IDR';

interface TierOption {
  id: BuildTier;
  name: string;
  tagline: string;
  rateUsdPerSqm: number;
  features: string[];
}

const BUILD_TIERS: TierOption[] = [
  {
    id: 'shell-upgrade',
    name: 'Upgraded Modular / Hybrid',
    tagline: 'R8 Maxima structure + custom fascia & full branding',
    rateUsdPerSqm: 130,
    features: [
      'Aluminum modular frame with custom printed panels',
      'Raised platform & exhibition needle-punch carpet',
      'Basic LED spotlights, 1 power socket & reception desk',
    ],
  },
  {
    id: 'custom-standard',
    name: 'Custom Timber & HPL Stand',
    tagline: 'Most popular for international trade show exhibitors',
    rateUsdPerSqm: 230,
    features: [
      'CNC-cut multiplex structure with HPL / matte paint finish',
      '3D illuminated acrylic logo & custom display counters',
      'Raised flooring, warm LED strip accents & lockable storage',
    ],
  },
  {
    id: 'custom-premium',
    name: 'Bespoke Flagship / Pavilion',
    tagline: 'Architectural spray-duco finish, rigging & VIP lounge',
    rateUsdPerSqm: 340,
    features: [
      'High-end spray duco finish, curved walls & double-height headers',
      'Reinforced structural framing for overhead rigging / LED walls',
      'Custom lounge bar, meeting area & full electrical distribution',
    ],
  },
];

const VENUE_OPTIONS = [
  { id: 'bndcc', label: 'BNDCC / BICC Nusa Dua', surchargeMultiplier: 1.0 },
  { id: 'sanur', label: 'Bali Beach Convention, Sanur', surchargeMultiplier: 1.0 },
  { id: 'jimbaran-kuta', label: 'Jimbaran / Kuta / Seminyak Resorts', surchargeMultiplier: 1.0 },
  { id: 'ubud-other', label: 'Ubud / Other Bali Venues', surchargeMultiplier: 1.08 },
];

const ADDONS = [
  {
    id: 'design-3d',
    label: '3D Concept Design & CAD Drawings',
    priceUsd: 250,
    note: 'Waived / credited upon build confirmation',
  },
  {
    id: 'led-screen',
    label: 'P2.6 Indoor LED Videotron (3m × 2m)',
    priceUsd: 950,
    note: 'Includes processor, rigging frame & operator',
  },
  {
    id: 'furniture-pack',
    label: 'Executive Furniture & 55" Smart TV Pack',
    priceUsd: 320,
    note: '1 sofa set, coffee table, 2 barstools, 1 TV stand',
  },
  {
    id: 'rigging-banner',
    label: 'Overhead Hanging Banner / Truss Rigging',
    priceUsd: 480,
    note: 'Excludes venue ceiling point rental fee',
  },
];

const USD_TO_IDR = 16000;

export default function PriceCalculator() {
  const [currency, setCurrency] = useState<Currency>('USD');
  const [width, setWidth] = useState<number>(6);
  const [depth, setDepth] = useState<number>(3);
  const [selectedTier, setSelectedTier] = useState<BuildTier>('custom-standard');
  const [selectedVenue, setSelectedVenue] = useState<string>('bndcc');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['furniture-pack']);

  const areaSqm = Math.max(6, width * depth);
  const tierObj = BUILD_TIERS.find((t) => t.id === selectedTier) || BUILD_TIERS[1];
  const venueObj =
    VENUE_OPTIONS.find((v) => v.id === selectedVenue) || VENUE_OPTIONS[0];

  const baseBuildUsd = areaSqm * tierObj.rateUsdPerSqm * venueObj.surchargeMultiplier;
  const addonsUsd = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (sum, item) => sum + item.priceUsd,
    0
  );

  const totalUsd = Math.round(baseBuildUsd + addonsUsd);
  const minRangeUsd = Math.round(totalUsd * 0.92);
  const maxRangeUsd = Math.round(totalUsd * 1.12);

  const formatMoney = (usdAmount: number) => {
    if (currency === 'USD') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
      }).format(usdAmount);
    }
    const idrAmount = Math.round((usdAmount * USD_TO_IDR) / 100000) * 100000;
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(idrAmount);
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedAddonNames = ADDONS.filter((a) =>
    selectedAddons.includes(a.id)
  ).map((a) => a.label);

  const whatsappMessage = `Hello PrimaSpace Bali, I used your online booth calculator and would like a formal quotation:
• Booth Size: ${width}m × ${depth}m (${areaSqm} sqm)
• Build Tier: ${tierObj.name}
• Venue: ${venueObj.label}
• Add-ons: ${selectedAddonNames.length > 0 ? selectedAddonNames.join(', ') : 'None'}
• Estimated Budget Range: ${formatMoney(minRangeUsd)} – ${formatMoney(maxRangeUsd)}`;

  const whatsappUrl = `https://wa.me/6282114507599?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section
      id="calculator"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-300">
          <Calculator className="w-3.5 h-3.5" />
          Instant Budget Estimator
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Estimate Your{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Exhibition Booth Cost
          </span>{' '}
          in Bali
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Configure your booth dimensions, finish level, and equipment below for an instant ballpark budget—built directly in our Bali workshop with zero agency markup.
        </p>

        {/* Currency Switcher */}
        <div className="pt-2 inline-flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800">
          <button
            type="button"
            onClick={() => setCurrency('USD')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              currency === 'USD'
                ? 'bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            USD ($) — International
          </button>
          <button
            type="button"
            onClick={() => setCurrency('IDR')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              currency === 'IDR'
                ? 'bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            IDR (Rp) — Local
          </button>
        </div>
      </div>

      {/* Main Calculator Grid */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 Columns: Controls */}
        <div className="lg:col-span-7 space-y-6 rounded-2xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8">
          {/* Step 1: Booth Dimensions */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-white uppercase tracking-wider">
                1. Booth Dimensions (Meters)
              </label>
              <span className="px-3 py-1 rounded-lg text-xs font-bold bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
                Total Area: {areaSqm} sqm ({width}m × {depth}m)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Frontage Width</span>
                  <span className="font-bold text-white">{width} meters</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={18}
                  step={1}
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>3m</span>
                  <span>9m</span>
                  <span>18m</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Booth Depth</span>
                  <span className="font-bold text-white">{depth} meters</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={12}
                  step={1}
                  value={depth}
                  onChange={(e) => setDepth(Number(e.target.value))}
                  className="w-full accent-fuchsia-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>2m</span>
                  <span>6m</span>
                  <span>12m</span>
                </div>
              </div>
            </div>

            {/* Quick Preset Buttons */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: '3m × 3m (9 sqm)', w: 3, d: 3 },
                { label: '6m × 3m (18 sqm)', w: 6, d: 3 },
                { label: '6m × 6m Island (36 sqm)', w: 6, d: 6 },
                { label: '9m × 6m Pavilion (54 sqm)', w: 9, d: 6 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setWidth(preset.w);
                    setDepth(preset.d);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                    width === preset.w && depth === preset.d
                      ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Construction & Finishing Tier */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <label className="block text-sm font-bold text-white uppercase tracking-wider">
              2. Construction & Finishing Level
            </label>
            <div className="grid grid-cols-1 gap-3">
              {BUILD_TIERS.map((tier) => {
                const isSelected = selectedTier === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTier(tier.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-950 border-cyan-400 shadow-md shadow-cyan-500/10'
                        : 'bg-slate-950/50 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm sm:text-base font-bold text-white">
                          {tier.name}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {tier.tagline}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-bold text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md">
                        ~{formatMoney(tier.rateUsdPerSqm)}/sqm
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Event Venue */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <label className="block text-sm font-bold text-white uppercase tracking-wider">
              3. Bali Event Venue
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {VENUE_OPTIONS.map((venue) => {
                const isSelected = selectedVenue === venue.id;
                return (
                  <button
                    key={venue.id}
                    type="button"
                    onClick={() => setSelectedVenue(venue.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold text-left border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-fuchsia-500/15 border-fuchsia-400 text-fuchsia-200'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    {venue.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Optional Equipment & Services */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <label className="block text-sm font-bold text-white uppercase tracking-wider">
              4. Optional AV, Furniture & Design Add-Ons
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ADDONS.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer flex items-start gap-3 ${
                      checked
                        ? 'bg-slate-950 border-cyan-500/60'
                        : 'bg-slate-950/40 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                        checked
                          ? 'bg-cyan-400 border-cyan-400 text-slate-950'
                          : 'border-slate-700 bg-slate-900'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-white">{addon.label}</p>
                      <p className="text-[11px] text-cyan-400 font-semibold">
                        +{formatMoney(addon.priceUsd)}
                      </p>
                      <p className="text-[10px] text-slate-400">{addon.note}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Sticky Summary Card */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-cyan-500/30 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
              <Sparkles className="w-4 h-4" />
              Estimated Fabrication Budget
            </span>
            <span className="text-xs text-slate-400">{areaSqm} sqm</span>
          </div>

          {/* Estimated Range Display */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
            <p className="text-xs text-slate-400">Ballpark Turnkey Estimate:</p>
            <p className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
              {formatMoney(minRangeUsd)} – {formatMoney(maxRangeUsd)}
            </p>
            <p className="text-[11px] text-slate-400 pt-1">
              Includes workshop fabrication, Bali transport, on-site assembly & post-event dismantling.
            </p>
          </div>

          {/* Included Specs List */}
          <div className="space-y-2.5 text-xs">
            <p className="font-bold text-white uppercase tracking-wider">
              Included in {tierObj.name}:
            </p>
            {tierObj.features.map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2 text-slate-300">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="space-y-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl font-bold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-cyan-400 to-fuchsia-500 hover:opacity-95 transition-all shadow-lg shadow-cyan-500/20"
            >
              <MessageSquare className="w-5 h-5" />
              Send Estimate & Request Official BOQ
            </a>

            <p className="flex items-start gap-2 text-[11px] text-slate-400 leading-relaxed">
              <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <span>
                Final BOQ depends on structural height, 3D complexity, and venue electrical/rigging fees. Official itemized quotes are delivered within 24–48 hours.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}