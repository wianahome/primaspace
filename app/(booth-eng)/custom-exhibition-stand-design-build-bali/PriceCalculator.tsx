'use client';

import React, { useState } from 'react';
import {
  Calculator,
  Check,
  Info,
  MessageSquare,
  Sparkles,
} from 'lucide-react';

type CustomStandTier = 'custom-inline' | 'bespoke-island' | 'double-decker';
type DesignStatus = 'need-3d' | 'have-3d';
type Currency = 'USD' | 'IDR';

interface StandTierOption {
  id: CustomStandTier;
  name: string;
  tagline: string;
  rateUsdPerSqm: number;
  features: string[];
}

const STAND_TIERS: StandTierOption[] = [
  {
    id: 'custom-inline',
    name: 'Custom Inline / Corner Stand',
    tagline: 'Tailored multiplex carpentry, HPL laminate & 3D logo signage',
    rateUsdPerSqm: 220,
    features: [
      'Custom CNC-cut backwall, fascia & lockable reception counter',
      'Commercial HPL / matte paint finish + 3D illuminated brand logo',
      'Raised platform flooring, needle-punch carpet & warm LED lighting',
    ],
  },
  {
    id: 'bespoke-island',
    name: 'Bespoke Island Stand (360° Open)',
    tagline: 'Most requested for international flagships & product launches',
    rateUsdPerSqm: 310,
    features: [
      'Sculpted curved walls, arches & automotive-grade spray duco finish',
      'Custom display plinths, recessed LED strips & semi-private lounge',
      'Reinforced framing for flush-mounted TVs/LED walls & overhead header',
    ],
  },
  {
    id: 'double-decker',
    name: 'Double-Decker / Architectural Pavilion',
    tagline: 'Two-story VIP deck or multi-zone country pavilion engineering',
    rateUsdPerSqm: 440,
    features: [
      'Load-certified steel mezzanine, staircase & safety balustrades',
      'Upper-level VIP meeting deck + ground-floor exhibition showcase',
      'Full workshop pre-assembly trial & BNDCC/BICC structural compliance',
    ],
  },
];

const VENUE_OPTIONS = [
  { id: 'bndcc', label: 'BNDCC / BICC Nusa Dua', multiplier: 1.0 },
  { id: 'sanur', label: 'Bali Beach Convention, Sanur', multiplier: 1.0 },
  { id: 'jimbaran-kuta', label: 'Jimbaran / Kuta / Seminyak Resorts', multiplier: 1.0 },
  { id: 'ubud-other', label: 'Ubud / Other Bali Venues', multiplier: 1.08 },
];

const ADDONS = [
  {
    id: 'led-wall',
    label: 'Flush-Mounted P2.6 Indoor LED Wall (3m × 2m)',
    priceUsd: 950,
    note: 'Integrated into stand structure with processor & operator',
  },
  {
    id: 'lounge-av',
    label: 'Designer Lounge Furniture & 65" 4K Smart TV',
    priceUsd: 380,
    note: 'Curated sofa set, coffee table, barstools & display mount',
  },
  {
    id: 'overhead-rigging',
    label: 'Overhead Hanging Halo / Truss Rigging',
    priceUsd: 520,
    note: 'Custom suspended brand structure (excludes venue rigging point fee)',
  },
  {
    id: 'interactive-display',
    label: 'Custom Illuminated Product Vitrines & Plinths (×3)',
    priceUsd: 420,
    note: 'Tempered glass showcases with dedicated spot lighting',
  },
];

const USD_TO_IDR = 16000;

export default function PriceCalculator() {
  const [currency, setCurrency] = useState<Currency>('USD');
  const [width, setWidth] = useState<number>(6);
  const [depth, setDepth] = useState<number>(6);
  const [selectedTier, setSelectedTier] =
    useState<CustomStandTier>('bespoke-island');
  const [designStatus, setDesignStatus] = useState<DesignStatus>('need-3d');
  const [selectedVenue, setSelectedVenue] = useState<string>('bndcc');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['lounge-av']);

  const areaSqm = Math.max(9, width * depth);
  const tierObj =
    STAND_TIERS.find((t) => t.id === selectedTier) || STAND_TIERS[1];
  const venueObj =
    VENUE_OPTIONS.find((v) => v.id === selectedVenue) || VENUE_OPTIONS[0];

  const baseBuildUsd = areaSqm * tierObj.rateUsdPerSqm * venueObj.multiplier;
  const designFeeUsd = designStatus === 'need-3d' ? 350 : 0;
  const addonsUsd = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (sum, item) => sum + item.priceUsd,
    0
  );

  const totalUsd = Math.round(baseBuildUsd + designFeeUsd + addonsUsd);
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

  const whatsappMessage = `Hello PrimaSpace Bali, I used your Custom Stand Design & Build calculator and would like a formal proposal:
• Stand Size: ${width}m × ${depth}m (${areaSqm} sqm)
• Architecture Tier: ${tierObj.name}
• 3D Design Status: ${
    designStatus === 'need-3d'
      ? 'Need Custom 3D Concept & CAD'
      : 'Already Have 3D / CAD Files'
  }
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
          Custom Stand Budget Estimator
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Estimate Your{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Custom Exhibition Stand
          </span>{' '}
          Design &amp; Build
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Configure your floor footprint, architectural finish level, and 3D design requirements for an instant ballpark budget from our Bali CNC workshop.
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
          {/* Step 1: Stand Dimensions */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-white uppercase tracking-wider">
                1. Stand Footprint (Meters)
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
                  <span className="text-slate-400">Stand Depth</span>
                  <span className="font-bold text-white">{depth} meters</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={12}
                  step={1}
                  value={depth}
                  onChange={(e) => setDepth(Number(e.target.value))}
                  className="w-full accent-fuchsia-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>3m</span>
                  <span>6m</span>
                  <span>12m</span>
                </div>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: '6m × 3m Corner (18 sqm)', w: 6, d: 3 },
                { label: '6m × 6m Island (36 sqm)', w: 6, d: 6 },
                { label: '9m × 6m Flagship (54 sqm)', w: 9, d: 6 },
                { label: '12m × 6m Pavilion (72 sqm)', w: 12, d: 6 },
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

          {/* Step 2: 3D Design Status */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <label className="block text-sm font-bold text-white uppercase tracking-wider">
              2. 3D Architectural Design Status
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDesignStatus('need-3d')}
                className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer ${
                  designStatus === 'need-3d'
                    ? 'bg-slate-950 border-fuchsia-400 shadow-md shadow-fuchsia-500/10'
                    : 'bg-slate-950/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <p className="text-xs sm:text-sm font-bold text-white">
                  Design + Build From Scratch
                </p>
                <p className="text-[11px] text-fuchsia-300 font-semibold mt-0.5">
                  +{formatMoney(350)} (Credited upon build confirmation)
                </p>
                <p className="text-[10px] text-slate-400 mt-1">
                  Includes 3D concept renders, elevations &amp; CAD shop drawings
                </p>
              </button>

              <button
                type="button"
                onClick={() => setDesignStatus('have-3d')}
                className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer ${
                  designStatus === 'have-3d'
                    ? 'bg-slate-950 border-cyan-400 shadow-md shadow-cyan-500/10'
                    : 'bg-slate-950/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <p className="text-xs sm:text-sm font-bold text-white">
                  We Already Have 3D / CAD Files
                </p>
                <p className="text-[11px] text-cyan-300 font-semibold mt-0.5">
                  {formatMoney(0)} Design Fee — Build-to-Print
                </p>
                <p className="text-[10px] text-slate-400 mt-1">
                  Send SketchUp, 3ds Max, Rhino, or PDF drawings for direct BOQ
                </p>
              </button>
            </div>
          </div>

          {/* Step 3: Custom Architecture Tier */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <label className="block text-sm font-bold text-white uppercase tracking-wider">
              3. Architectural Build &amp; Finishing Level
            </label>
            <div className="grid grid-cols-1 gap-3">
              {STAND_TIERS.map((tier) => {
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

          {/* Step 4: Bali Venue */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <label className="block text-sm font-bold text-white uppercase tracking-wider">
              4. Bali Convention Venue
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

          {/* Step 5: Integrated AV & Custom Display Add-Ons */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <label className="block text-sm font-bold text-white uppercase tracking-wider">
              5. Integrated LED, Rigging &amp; Display Add-Ons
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
        <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-fuchsia-500/30 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-fuchsia-300">
              <Sparkles className="w-4 h-4" />
              Estimated Custom Build Budget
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
              Includes Denpasar CNC workshop production, Bali venue transport, on-site assembly &amp; dismantling.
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
              Request Official 3D Proposal &amp; BOQ
            </a>

            <p className="flex items-start gap-2 text-[11px] text-slate-400 leading-relaxed">
              <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <span>
                Final BOQ is calibrated to structural height, curved geometry, and venue rigging/power fees. Itemized quotes delivered within 24–48 hours.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}