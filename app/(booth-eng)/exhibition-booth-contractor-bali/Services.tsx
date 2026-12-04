import React from 'react';
import {
  ArrowUpRight,
  Check,
  Compass,
  Globe2,
  Hammer,
  Layers,
  MonitorPlay,
  Sparkles,
} from 'lucide-react';

interface ServiceItem {
  id: string;
  badge: string;
  badgeColor: 'cyan' | 'fuchsia' | 'emerald';
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  icon: React.ReactNode;
  whatsappText: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'custom-booth',
    badge: 'Most Requested',
    badgeColor: 'cyan',
    title: 'Custom Exhibition Booth Design & Build',
    subtitle: 'Island, Peninsula & Inline Stands',
    description:
      'Bespoke wooden & steel structures fabricated in our Bali workshop with precision CNC machining, HPL/duco finishing, and seamless brand graphics.',
    deliverables: [
      '3D concept rendering & technical CAD shop drawings',
      'Multiplex, HPL, spray duco & 3D illuminated signage',
      'Electrical wiring, LED spotlights & venue safety compliance',
      'Full transport, on-site installation & post-event dismantling',
    ],
    icon: <Hammer className="w-6 h-6 text-cyan-400" />,
    whatsappText:
      'Hello PrimaSpace Bali, we would like to request a quote for a Custom Exhibition Booth in Bali.',
  },
  {
    id: 'country-pavilion',
    badge: 'For International EO',
    badgeColor: 'fuchsia',
    title: 'Country Pavilions & Multi-Booth Zones',
    subtitle: 'Large-Scale Summits & Trade Expos',
    description:
      'Turnkey production for national pavilions, sponsor zones, and multi-exhibitor halls with unified architectural branding and strict schedule management.',
    deliverables: [
      'Overhead suspended headers, archways & rigging coordination',
      'Individual exhibitor counters, lockable storage & showcases',
      'Dedicated English-speaking Project Manager on-site',
      'Pre-assembly quality control at our Denpasar workshop',
    ],
    icon: <Globe2 className="w-6 h-6 text-fuchsia-400" />,
    whatsappText:
      'Hello PrimaSpace Bali, we are organizing a pavilion / multi-booth exhibition in Bali and need a local production partner.',
  },
  {
    id: 'modular-shell',
    badge: 'Fast Turnaround',
    badgeColor: 'emerald',
    title: 'Modular System & Upgraded Shell Scheme',
    subtitle: 'R8 Maxima & Hybrid Booth Packages',
    description:
      'Cost-effective modular structures enhanced with custom fascia boards, full-wall tension fabrics, and tailored furniture for trade show organizers.',
    deliverables: [
      'Standard & upgraded 3m × 3m / 6m × 3m booth configurations',
      'High-resolution SEG fabric lightboxes & vinyl branding',
      'Reception desks, brochure racks, barstools & lounge sets',
      'Rapid overnight build-up for tight venue loading windows',
    ],
    icon: <Layers className="w-6 h-6 text-emerald-400" />,
    whatsappText:
      'Hello PrimaSpace Bali, we need pricing for Modular / Upgraded Shell Scheme booths for our event in Bali.',
  },
  {
    id: 'stage-backdrop',
    badge: 'Conference & Gala',
    badgeColor: 'cyan',
    title: 'Main Stage, Backdrops & Feature Walls',
    subtitle: 'Plenary Halls, Registration & Photo Ops',
    description:
      'Architectural stage sets, registration counters, media walls, and interactive brand activation structures engineered for international conferences.',
    deliverables: [
      'Multi-layered stage backdrops with integrated LED framing',
      'Custom speaker podiums, registration desks & wayfinding totems',
      'Structural load calculation for BNDCC & BICC rigging points',
      'On-site standby technician team throughout show days',
    ],
    icon: <Compass className="w-6 h-6 text-cyan-400" />,
    whatsappText:
      'Hello PrimaSpace Bali, we are looking for a contractor for Stage & Conference Backdrop production in Bali.',
  },
  {
    id: 'av-furniture',
    badge: 'Add-On Support',
    badgeColor: 'fuchsia',
    title: 'LED Videotron, AV & Furniture Rental',
    subtitle: 'One-Stop Booth Equipment Supply',
    description:
      'Eliminate third-party vendor coordination by bundling fine-pitch LED screens, smart TVs, sound systems, and designer furniture into one BOQ.',
    deliverables: [
      'P2.6 / P3.9 indoor LED screens & 55"–85" 4K presentation TVs',
      'Curated lounge sofas, meeting tables, chairs & display plinths',
      'Dedicated power distribution box & cable management',
      'Single consolidated invoice for international accounting',
    ],
    icon: <MonitorPlay className="w-6 h-6 text-fuchsia-400" />,
    whatsappText:
      'Hello PrimaSpace Bali, we would like to include LED screens, AV, and furniture rental in our booth package.',
  },
  {
    id: 'white-label',
    badge: 'Agency Partner',
    badgeColor: 'emerald',
    title: 'White-Label Fabrication for Overseas Agencies',
    subtitle: 'Your Local Production Arm in Bali',
    description:
      'Already have a finished 3D design from your overseas studio? Send us your CAD/3D files—we fabricate, install, and hand over under your agency brand.',
    deliverables: [
      'Strict NDA & white-label on-site crew uniforms upon request',
      'Material sample photos & daily workshop progress videos',
      'Venue permit & contractor badge administration handled locally',
      'Transparent itemized BOQ in USD or IDR with Wise/SWIFT payment',
    ],
    icon: <Sparkles className="w-6 h-6 text-emerald-400" />,
    whatsappText:
      'Hello PrimaSpace Bali, we are an overseas event agency looking for a white-label booth fabrication partner in Bali.',
  },
];

const BADGE_STYLES: Record<ServiceItem['badgeColor'], string> = {
  cyan: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300',
  fuchsia: 'bg-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-300',
  emerald: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
};

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900"
    >
      {/* Section Header (Matching Reference Screenshot) */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
          Our Core Capabilities
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Exhibition Fabrication{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Services in Bali
          </span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Precision-engineered using modern CNC machinery and commercial-grade materials tailored for Bali&apos;s premier convention centers and resort venues.
        </p>
      </div>

      {/* 3-Column Services Grid */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {SERVICES.map((service) => {
          const waHref = `https://wa.me/6281234567890?text=${encodeURIComponent(
            service.whatsappText
          )}`;

          return (
            <div
              key={service.id}
              className="group relative rounded-2xl bg-slate-900/60 border border-slate-800/90 p-6 sm:p-7 hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Top Row: Pill Badge + Icon */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                      BADGE_STYLES[service.badgeColor]
                    }`}
                  >
                    {service.badge}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center group-hover:border-slate-700 transition-colors">
                    {service.icon}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs font-medium text-fuchsia-400 mt-1">
                  {service.subtitle}
                </p>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed mt-3">
                  {service.description}
                </p>

                {/* Deliverables Checklist */}
                <ul className="mt-5 pt-5 border-t border-slate-800/80 space-y-2.5">
                  {service.deliverables.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer CTA */}
              <div className="mt-6 pt-4 border-t border-slate-800/60">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full text-sm font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors"
                >
                  <span>Inquire About This Service</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}