import React from 'react';
import { Award, Building2, CheckCircle2, Globe, PenTool } from 'lucide-react';

interface PartnerBrand {
  name: string;
  sector: string;
  origin: string;
  logoUrl?: string; // Opsional: isi path logo SVG/PNG transparan jika sudah tersedia
}

const DESIGN_BUILD_PARTNERS: PartnerBrand[] = [
  {
    name: 'ATELIER EXPO STUDIO',
    sector: '3D Spatial & Stand Design',
    origin: 'Singapore',
  },
  {
    name: 'SOUTHERN CROSS MICE',
    sector: 'International Trade Exhibitions',
    origin: 'Australia',
  },
  {
    name: 'VANGUARD BRAND LAB',
    sector: 'Experiential Architecture',
    origin: 'United Kingdom',
  },
  {
    name: 'KINETIC PAVILION GROUP',
    sector: 'Global Summit Organizers',
    origin: 'Hong Kong',
  },
  {
    name: 'PACIFIC TRADE ALLIANCE',
    sector: 'Country Pavilion Delegations',
    origin: 'Japan',
  },
  {
    name: 'AERO & ENERGY SUMMITS',
    sector: 'Flagship B2B Conferences',
    origin: 'United Arab Emirates',
  },
];

const BALI_VENUES = [
  'BNDCC Nusa Dua',
  'BICC The Westin Nusa Dua',
  'Bali Beach Convention Sanur',
  'InterContinental Bali Resort',
  'The Mulia & Apurva Kempinski',
  'Trans Resort & Kuta Venues',
];

export default function ClientLogos() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900">
      {/* Top Credibility Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-slate-900 border border-fuchsia-500/30 text-fuchsia-300">
          <Globe className="w-3.5 h-3.5 text-fuchsia-400" />
          Trusted by Global Design Studios &amp; Exhibitors
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
          Translating International 3D Concepts Into{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Show-Ready Stands in Bali
          </span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-400">
          Partnering with overseas experiential agencies, 3D exhibition designers, and corporate exhibitors from Singapore, Australia, Europe, and Asia-Pacific.
        </p>
      </div>

      {/* Partner / Client Logo Cards Grid */}
      <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {DESIGN_BUILD_PARTNERS.map((partner, index) => (
          <div
            key={index}
            className="group relative rounded-xl bg-slate-900/50 border border-slate-800/80 p-4 flex flex-col items-center justify-center text-center hover:border-fuchsia-500/40 hover:bg-slate-900/80 transition-all duration-300 min-h-[112px]"
          >
            {partner.logoUrl ? (
              <img
                src={partner.logoUrl}
                alt={`${partner.name} - PrimaSpace Bali Design & Build Partner`}
                className="max-h-10 w-auto object-contain grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all"
              />
            ) : (
              <div className="space-y-1.5">
                <p className="text-xs sm:text-sm font-extrabold tracking-wider text-slate-200 group-hover:text-fuchsia-300 transition-colors">
                  {partner.name}
                </p>
                <p className="text-[11px] text-slate-400 line-clamp-1">
                  {partner.sector}
                </p>
                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-slate-950 border border-slate-800 text-cyan-400">
                  {partner.origin}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Venue Engineering & Track Record Strip */}
      <div className="mt-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Experienced Venues List */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
              <Building2 className="w-4 h-4 text-cyan-400" />
              <span>Engineered for Structural &amp; Rigging Standards At:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {BALI_VENUES.map((venue) => (
                <span
                  key={venue}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-950/90 border border-slate-800 text-slate-300"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  {venue}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Trust Metrics */}
          <div className="flex items-center justify-around sm:justify-start gap-6 sm:gap-8 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-800 lg:pl-8 shrink-0">
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-1.5 text-cyan-400 font-extrabold text-xl">
                <PenTool className="w-5 h-5" />
                <span>3D → CAD</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">Millimeter CNC Precision</p>
            </div>

            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-1.5 text-fuchsia-400 font-extrabold text-xl">
                <Award className="w-5 h-5" />
                <span>100%</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">On-Time Stand Handover</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}