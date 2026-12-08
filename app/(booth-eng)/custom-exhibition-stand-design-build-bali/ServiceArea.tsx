import React from 'react';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  Truck,
} from 'lucide-react';

interface VenueSpecCard {
  id: string;
  region: string;
  name: string;
  driveTime: string;
  standCapabilities: string;
  architecturalNotes: string[];
  accent: 'cyan' | 'fuchsia';
}

const BALI_CUSTOM_VENUES: VenueSpecCard[] = [
  {
    id: 'bndcc',
    region: 'Nusa Dua (ITDC Complex)',
    name: 'Bali Nusa Dua Convention Center (BNDCC)',
    driveTime: '~25 mins from Denpasar CNC Workshop',
    standCapabilities: 'Double-Decker Stands, Country Pavilions & Large Island Booths',
    architecturalNotes: [
      'High-ceiling hall clearance ideal for multi-story & suspended headers',
      'Direct heavy-truck loading bay access for oversized custom carpentry',
      'Full ITDC structural safety, rigging load & fire-retardant compliance',
    ],
    accent: 'cyan',
  },
  {
    id: 'bicc',
    region: 'Nusa Dua (ITDC Complex)',
    name: 'Bali International Convention Centre (BICC The Westin)',
    driveTime: '~25 mins from Denpasar CNC Workshop',
    standCapabilities: 'Custom Island Stands, Medical Congress Flagships & VIP Lounges',
    architecturalNotes: [
      'CAD elevations tailored to Mangupura Hall rigging & height rules',
      'Pre-registered contractor passes & strict overnight build-up schedules',
      'Architectural spray-duco & CNC finishes matching 5-star hotel specs',
    ],
    accent: 'fuchsia',
  },
  {
    id: 'sanur',
    region: 'Sanur Beachfront',
    name: 'Bali Beach Convention (The Meru Sanur)',
    driveTime: '~15 mins from Denpasar CNC Workshop',
    standCapabilities: 'Bespoke Peninsula Stands, Main Stage Sets & Sponsor Zones',
    architecturalNotes: [
      'Closest major convention center to our Denpasar fabrication facility',
      'Rapid CNC modifications, fresh print swaps & standby crew dispatch',
      'Seamless integration of grand ballroom backdrops & custom island booths',
    ],
    accent: 'cyan',
  },
  {
    id: 'jimbaran',
    region: 'Jimbaran Bay',
    name: 'InterContinental Bali Resort & Jimbaran Venues',
    driveTime: '~30 mins from Denpasar CNC Workshop',
    standCapabilities: 'Luxury Brand Showcases, Incentive Expos & Reception Hubs',
    architecturalNotes: [
      'Indoor ballroom & covered garden pavilion structural engineering',
      'Low-noise pre-fabricated modular assembly for active resort venues',
      'Custom timber feature walls, product vitrines & warm spotlighting',
    ],
    accent: 'fuchsia',
  },
  {
    id: 'mulia-nusadua',
    region: 'Nusa Dua South',
    name: 'The Mulia, Apurva Kempinski & Luxury Resorts',
    driveTime: '~35 mins from Denpasar CNC Workshop',
    standCapabilities: 'Automotive Launches, Executive Summits & Architectural Displays',
    architecturalNotes: [
      'Gallery-grade spray duco, fluted wood & brushed metal detailing',
      'Strict marble/carpet floor protection & zero-damage installation',
      'Dedicated site engineer coordinating directly with hotel operations',
    ],
    accent: 'cyan',
  },
  {
    id: 'kuta-seminyak',
    region: 'Kuta, Legian & Seminyak',
    name: 'Trans Resort, Discovery Kartika & Kuta Convention Venues',
    driveTime: '~20 mins from Denpasar CNC Workshop',
    standCapabilities: 'Custom Corner Booths, Interactive Activations & Shell Upgrades',
    architecturalNotes: [
      'Timed truck logistics outside peak coastal traffic windows',
      'Turnkey custom counters, LED videotron walls & lounge furniture',
      'Same-day Denpasar workshop backup for last-minute design additions',
    ],
    accent: 'fuchsia',
  },
];

export default function ServiceArea() {
  const whatsappUrl =
    'https://wa.me/6282114507599?text=Hello%20PrimaSpace%20Bali,%20we%20are%20planning%20a%20Custom%20Exhibition%20Stand%20Design%20%26%20Build%20at%20a%20venue%20in%20Bali.';

  return (
    <section
      id="venues"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
          <MapPin className="w-3.5 h-3.5" />
          Bali Convention &amp; Resort Coverage
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Engineered for Bali&apos;s{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Premier Exhibition Venues
          </span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Every venue has unique ceiling heights, rigging limits, and loading dock rules. Our Denpasar workshop designs and builds custom stands calibrated to each venue&apos;s exact technical manual.
        </p>
      </div>

      {/* 6 Venue Cards Grid */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {BALI_CUSTOM_VENUES.map((venue) => {
          const isCyan = venue.accent === 'cyan';

          return (
            <div
              key={venue.id}
              className={`group rounded-2xl bg-slate-900/60 border border-slate-800/90 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between ${
                isCyan
                  ? 'hover:border-cyan-500/50'
                  : 'hover:border-fuchsia-500/50'
              }`}
            >
              <div>
                {/* Top Region & Icon */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                      isCyan
                        ? 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300'
                        : 'bg-fuchsia-500/10 border-fuchsia-500/25 text-fuchsia-300'
                    }`}
                  >
                    {venue.region}
                  </span>
                  <Building2 className="w-5 h-5 text-slate-500 group-hover:text-fuchsia-400 transition-colors shrink-0" />
                </div>

                {/* Venue Name */}
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-fuchsia-200 transition-colors">
                  {venue.name}
                </h3>

                {/* Drive Time Pill */}
                <p className="inline-flex items-center gap-1.5 text-xs text-slate-400 mt-2">
                  <Truck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  {venue.driveTime}
                </p>

                {/* Recommended Stand Builds Box */}
                <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-slate-800/80">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                    Custom Stand Formats
                  </p>
                  <p className="text-xs font-medium text-slate-200 mt-0.5">
                    {venue.standCapabilities}
                  </p>
                </div>

                {/* Architectural & Compliance Notes */}
                <ul className="mt-4 space-y-2">
                  {venue.architecturalNotes.map((note, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Inquiry Link */}
              <div className="mt-6 pt-4 border-t border-slate-800/70">
                <a
                  href={`https://wa.me/6282114507599?text=${encodeURIComponent(
                    `Hello PrimaSpace Bali, we are planning a custom exhibition stand at ${venue.name} and would like a 3D design & build quote.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full text-xs sm:text-sm font-semibold text-slate-300 group-hover:text-cyan-300 transition-colors"
                >
                  <span>Request Custom Stand Quote Here</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Venue Technical Check Banner */}
      <div className="mt-12 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-start gap-4 text-left">
          <div className="w-12 h-12 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/30 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-fuchsia-400" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-bold text-white">
              Need a Venue Floor Plan or Rigging Feasibility Check?
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
              Send us your organizer&apos;s exhibitor manual or booth location map anywhere in Bali—we will verify maximum build height, power drops, and structural guidelines before you finalize your 3D design.
            </p>
          </div>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-fuchsia-300 bg-fuchsia-500/10 border border-fuchsia-500/30 hover:bg-fuchsia-500/20 transition-all"
        >
          Verify Venue Specs
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}