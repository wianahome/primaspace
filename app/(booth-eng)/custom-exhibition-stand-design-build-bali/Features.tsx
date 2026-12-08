import React from 'react';
import {
  BadgeDollarSign,
  Compass,
  Cpu,
  FileCheck2,
  Headphones,
  ShieldCheck,
} from 'lucide-react';

interface CustomFeatureItem {
  number: string;
  title: string;
  highlight: string;
  description: string;
  icon: React.ReactNode;
  accent: 'cyan' | 'fuchsia';
}

const CUSTOM_FEATURES: CustomFeatureItem[] = [
  {
    number: '01',
    title: 'True 3D Render-to-Build Fidelity',
    highlight: 'Designers & Builders Under One Roof',
    description:
      'Because our spatial designers, CAD drafters, and Bali workshop carpenters work as one team, curves, lighting angles, and material finishes match your approved 3D renders without translation loss.',
    icon: <Compass className="w-6 h-6 text-cyan-400" />,
    accent: 'cyan',
  },
  {
    number: '02',
    title: 'In-House CNC & Spray Duco Precision',
    highlight: 'Commercial-Grade Bali Workshop',
    description:
      'We machine panels with CNC routers and finish bespoke structures in our own Denpasar workshop—delivering crisp edges, smooth duco/HPL surfaces, and durable joinery built for multi-day exhibitions.',
    icon: <Cpu className="w-6 h-6 text-fuchsia-400" />,
    accent: 'fuchsia',
  },
  {
    number: '03',
    title: 'Eliminate Overseas Freight & Customs Risk',
    highlight: 'Save Budget vs. Imported Stands',
    description:
      'Avoid costly air/sea cargo, port handling delays, and customs clearance hurdles in Indonesia. Fabricating custom stands locally in Bali keeps budgets predictable and schedules resilient.',
    icon: <BadgeDollarSign className="w-6 h-6 text-cyan-400" />,
    accent: 'cyan',
  },
  {
    number: '04',
    title: 'Structural Engineering & Venue Compliance',
    highlight: 'BNDCC, BICC & Bali Resort Ready',
    description:
      'From freestanding island walls and hanging headers to mezzanine/double-decker concepts, we engineer structures that align with venue height limits, safety rules, and electrical requirements.',
    icon: <ShieldCheck className="w-6 h-6 text-fuchsia-400" />,
    accent: 'fuchsia',
  },
  {
    number: '05',
    title: 'Remote Workshop Proof & Pre-Assembly',
    highlight: 'Photo & Video Visibility From Abroad',
    description:
      'Overseas agencies and brand teams can review material swatches, daily fabrication videos, and pre-assembly checks remotely—knowing every panel is verified before loading onto venue trucks.',
    icon: <Headphones className="w-6 h-6 text-cyan-400" />,
    accent: 'cyan',
  },
  {
    number: '06',
    title: 'Transparent BOQ & International Billing',
    highlight: 'USD / IDR Clarity & NDA Support',
    description:
      'Receive clear itemized Bills of Quantities, NDA protection for confidential launches and white-label agency work, and straightforward invoicing in USD or IDR.',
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
          Why Custom Stand Design &amp; Build Matters
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Built for{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Architectural Impact
          </span>{' '}
          &amp; Zero Friction in Bali
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          A custom exhibition stand should do more than fill floor space—it should command attention, convert visitors, and install cleanly within tight Bali venue windows.
        </p>
      </div>

      {/* 6-Card Features Grid */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {CUSTOM_FEATURES.map((feature) => {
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