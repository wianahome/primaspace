import React from 'react';
import {
  BadgeDollarSign,
  Building2,
  Cpu,
  FileCheck2,
  Headphones,
  ShieldCheck,
} from 'lucide-react';

interface FeatureItem {
  number: string;
  title: string;
  highlight: string;
  description: string;
  icon: React.ReactNode;
  accent: 'cyan' | 'fuchsia';
}

const FEATURES: FeatureItem[] = [
  {
    number: '01',
    title: '100% Direct Bali Workshop',
    highlight: 'Zero Middleman Markup',
    description:
      'All carpentry, CNC routing, spray duco painting, and metal fabrication happen inside our own Denpasar workshop—giving overseas agencies direct factory pricing and full quality control.',
    icon: <Cpu className="w-6 h-6 text-cyan-400" />,
    accent: 'cyan',
  },
  {
    number: '02',
    title: 'Save Up to 60% vs. Freight & Customs',
    highlight: 'No ATA Carnet or Sea Cargo Delays',
    description:
      'Eliminate international shipping fees, Indonesian customs clearance bottlenecks, and port storage risks by fabricating your booth locally in Bali to exact global specs.',
    icon: <BadgeDollarSign className="w-6 h-6 text-fuchsia-400" />,
    accent: 'fuchsia',
  },
  {
    number: '03',
    title: 'BNDCC, BICC & Resort Rule Compliance',
    highlight: 'Smooth Venue Permit Clearance',
    description:
      'We handle contractor badges, loading dock schedules, height limits, fire-retardant standards, and electrical safety inspections across all major Bali convention venues.',
    icon: <Building2 className="w-6 h-6 text-cyan-400" />,
    accent: 'cyan',
  },
  {
    number: '04',
    title: 'Pre-Assembly Trial Before Show Days',
    highlight: 'Photo & Video Proof from Workshop',
    description:
      'Complex structures and custom pavilions are test-fitted at our workshop prior to transport—with daily progress photos and videos sent straight to your team.',
    icon: <ShieldCheck className="w-6 h-6 text-fuchsia-400" />,
    accent: 'fuchsia',
  },
  {
    number: '05',
    title: 'English-Speaking Project Managers',
    highlight: 'Clear Time-Zone Communication',
    description:
      'Work directly with a dedicated English-fluent Project Manager via WhatsApp, Zoom, or Email—from initial 3D CAD review until final post-event dismantling.',
    icon: <Headphones className="w-6 h-6 text-cyan-400" />,
    accent: 'cyan',
  },
  {
    number: '06',
    title: 'International Invoicing & Payments',
    highlight: 'USD / IDR Transparent BOQ',
    description:
      'Receive itemized Bills of Quantities (BOQ), official corporate tax invoices, and seamless international wire transfer support via SWIFT or Wise.',
    icon: <FileCheck2 className="w-6 h-6 text-fuchsia-400" />,
    accent: 'fuchsia',
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
          Why International Organizers Choose PrimaSpace
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Engineered for{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Stress-Free Exhibitions
          </span>{' '}
          in Bali
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Organizing an event overseas comes with tight build-up windows and strict venue rules. Our local infrastructure removes logistical friction so your brand shines on the show floor.
        </p>
      </div>

      {/* 6-Card Features Grid */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {FEATURES.map((feature) => {
          const isCyan = feature.accent === 'cyan';

          return (
            <div
              key={feature.number}
              className={`group relative rounded-2xl bg-slate-900/60 border border-slate-800/90 p-6 sm:p-7 transition-all duration-300 ${
                isCyan
                  ? 'hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/5'
                  : 'hover:border-fuchsia-500/50 hover:shadow-lg hover:shadow-fuchsia-500/5'
              }`}
            >
              {/* Top Row: Number Badge + Icon */}
              <div className="flex items-center justify-between mb-5">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
                    isCyan
                      ? 'bg-cyan-500/10 border-cyan-500/20'
                      : 'bg-fuchsia-500/10 border-fuchsia-500/20'
                  }`}
                >
                  {feature.icon}
                </div>
                <span className="text-2xl font-extrabold tracking-tight text-slate-800 group-hover:text-slate-700 transition-colors">
                  {feature.number}
                </span>
              </div>

              {/* Highlight Tag */}
              <p
                className={`text-xs font-semibold uppercase tracking-wider mb-1.5 ${
                  isCyan ? 'text-cyan-400' : 'text-fuchsia-400'
                }`}
              >
                {feature.highlight}
              </p>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-cyan-200 transition-colors">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}