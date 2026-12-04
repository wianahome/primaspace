import React from 'react';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  Truck,
} from 'lucide-react';

interface VenueCard {
  id: string;
  region: string;
  name: string;
  driveTime: string;
  idealFor: string;
  technicalNotes: string[];
  accent: 'cyan' | 'fuchsia';
}

const BALI_VENUES: VenueCard[] = [
  {
    id: 'bndcc',
    region: 'Nusa Dua (ITDC Complex)',
    name: 'Bali Nusa Dua Convention Center (BNDCC)',
    driveTime: '~25 mins from Denpasar Workshop',
    idealFor: 'International Summits, Country Pavilions & Large Trade Expos',
    technicalNotes: [
      'Direct heavy-truck loading bay access to Pecatu & Nusa Dua Halls',
      'Full compliance with ITDC safety, rigging load & fire-retardant rules',
      'Fast overnight standby crew dispatch during multi-day summits',
    ],
    accent: 'cyan',
  },
  {
    id: 'bicc',
    region: 'Nusa Dua (ITDC Complex)',
    name: 'Bali International Convention Centre (BICC The Westin)',
    driveTime: '~25 mins from Denpasar Workshop',
    idealFor: 'Medical Congresses, Diplomatic Forums & Corporate Exhibitions',
    technicalNotes: [
      'Familiar with Mangupura Hall ceiling height & rigging regulations',
      'Pre-registered contractor pass & tight build-up schedule management',
      'Custom modular & bespoke carpentry booths built to hotel standards',
    ],
    accent: 'fuchsia',
  },
  {
    id: 'sanur',
    region: 'Sanur Beachfront',
    name: 'Bali Beach Convention (The Meru Sanur)',
    driveTime: '~15 mins from Denpasar Workshop',
    idealFor: 'Global Conferences, Wellness Expos & Brand Launches',
    technicalNotes: [
      'Closest major convention hall to our Denpasar fabrication facility',
      'Rapid restocking, last-minute print replacement & technical support',
      'Experienced with grand ballroom stage sets & sponsor booth zones',
    ],
    accent: 'cyan',
  },
  {
    id: 'jimbaran',
    region: 'Jimbaran Bay',
    name: 'InterContinental Bali Resort & Jimbaran Venues',
    driveTime: '~30 mins from Denpasar Workshop',
    idealFor: 'Incentive Conferences, Luxury Brand Showcases & Gala Events',
    technicalNotes: [
      'Indoor ballroom & covered outdoor pavilion booth engineering',
      'Low-noise assembly workflow tailored for 5-star resort operations',
      'Custom registration counters, feature walls & LED display setups',
    ],
    accent: 'fuchsia',
  },
  {
    id: 'mulia-nusadua',
    region: 'Nusa Dua South',
    name: 'The Mulia, Apurva Kempinski & Nusa Dua Resorts',
    driveTime: '~35 mins from Denpasar Workshop',
    idealFor: 'Automotive Launches, VIP Exhibitions & Executive Summits',
    technicalNotes: [
      'High-end spray duco & architectural finishes matching luxury venues',
      'Strict floor protection & zero-damage installation protocols',
      'Dedicated project supervisor coordinating directly with resort engineers',
    ],
    accent: 'cyan',
  },
  {
    id: 'kuta-seminyak',
    region: 'Kuta, Legian & Seminyak',
    name: 'Trans Resort, Discovery Kartika & Kuta Convention Venues',
    driveTime: '~20 mins from Denpasar Workshop',
    idealFor: 'B2B Trade Shows, Hospitality Expos & Product Activations',
    technicalNotes: [
      'Flexible truck delivery outside peak tourist traffic hours',
      'Turnkey shell-scheme upgrades, custom island booths & AV rental',
      'Same-day workshop fabrication backup for urgent client requests',
    ],
    accent: 'fuchsia',
  },
];

export default function ServiceArea() {
  const whatsappUrl =
    'https://wa.me/6281234567890?text=Hello%20PrimaSpace%20Bali,%20we%20are%20exhibiting%20at%20a%20venue%20in%20Bali%20and%20need%20a%20booth%20contractor.';

  return (
    <section
      id="venues"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
          <MapPin className="w-3.5 h-3.5" />
          Island-Wide Bali Coverage
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Major Exhibition &amp; MICE{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Venues We Serve in Bali
          </span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Strategically located in Denpasar—just 15 to 35 minutes from Bali&apos;s premier convention centers—ensuring fast delivery, smooth loading dock clearance, and rapid on-site support.
        </p>
      </div>

      {/* 6 Venue Cards Grid */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {BALI_VENUES.map((venue) => {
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
                  <Building2 className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 transition-colors shrink-0" />
                </div>

                {/* Venue Name */}
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                  {venue.name}
                </h3>

                {/* Drive Time Pill */}
                <p className="inline-flex items-center gap-1.5 text-xs text-slate-400 mt-2">
                  <Truck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  {venue.driveTime}
                </p>

                {/* Ideal Event Type */}
                <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-slate-800/80">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                    Typical Events
                  </p>
                  <p className="text-xs font-medium text-slate-200 mt-0.5">
                    {venue.idealFor}
                  </p>
                </div>

                {/* Technical Rules & Readiness Bullets */}
                <ul className="mt-4 space-y-2">
                  {venue.technicalNotes.map((note, idx) => (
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
                  href={`https://wa.me/6281234567890?text=${encodeURIComponent(
                    `Hello PrimaSpace Bali, we are planning an exhibition booth at ${venue.name} and would like to request a quote.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full text-xs sm:text-sm font-semibold text-slate-300 group-hover:text-cyan-300 transition-colors"
                >
                  <span>Request Quote for This Venue</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Workshop Proximity Banner */}
      <div className="mt-12 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-start gap-4 text-left">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-cyan-400" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-bold text-white">
              Exhibiting at Another Hotel or Convention Hall in Bali?
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
              We serve all venues across Nusa Dua, Sanur, Jimbaran, Kuta, Seminyak, Canggu, and Ubud—including site surveys, technical measurements, and venue permit submissions.
            </p>
          </div>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all"
        >
          Confirm Venue Logistics
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}