import React from 'react';
import { CheckCircle2, Quote, Star } from 'lucide-react';

interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  company: string;
  country: string;
  venue: string;
  boothSpec: string;
  quote: string;
  accent: 'cyan' | 'fuchsia';
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: 'Marcus Tan',
    role: 'Senior Production Director',
    company: 'Apex MICE Events',
    country: 'Singapore',
    venue: 'BNDCC Nusa Dua',
    boothSpec: '12m × 6m Country Pavilion',
    quote:
      'Managing a pavilion build in Bali from Singapore used to be stressful until we partnered with PrimaSpace. They sent daily workshop videos, handled all BNDCC contractor permits, and handed over the stand 6 hours ahead of schedule with spotless spray-duco finishing.',
    accent: 'cyan',
  },
  {
    id: 2,
    name: 'Sarah Jenkins',
    role: 'Head of Experiential Marketing',
    company: 'Southern Cross Exhibitions',
    country: 'Australia',
    venue: 'BICC The Westin Nusa Dua',
    boothSpec: '6m × 6m Custom Island Stand',
    quote:
      'Instead of paying massive sea-freight and customs fees from Sydney, we sent our 3D CAD drawings to PrimaSpace. Their Denpasar CNC workshop matched our renders down to the millimeter, and our English-speaking PM kept communication effortless.',
    accent: 'fuchsia',
  },
  {
    id: 3,
    name: 'Henrik Lindqvist',
    role: 'International Event Manager',
    company: 'Nordic CleanTech Forum',
    country: 'Sweden',
    venue: 'Bali Beach Convention, Sanur',
    boothSpec: 'Main Stage Backdrop & 18 Sponsor Booths',
    quote:
      'PrimaSpace operated seamlessly as our white-label production partner in Bali. Their itemized USD BOQ was transparent, the LED screen integration was clean, and their standby technicians were right beside the stage throughout the 3-day summit.',
    accent: 'cyan',
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-300">
          International Client Feedback
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Trusted by{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Overseas Event Organizers
          </span>{' '}
          &amp; Global Brands
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          See how international agencies and corporate exhibitors deliver standout stands in Bali without overseas shipping headaches.
        </p>
      </div>

      {/* 3-Column Testimonials Grid */}
      <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
        {TESTIMONIALS.map((item) => {
          const isCyan = item.accent === 'cyan';

          return (
            <article
              key={item.id}
              className={`relative rounded-2xl bg-slate-900/60 border border-slate-800/90 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                isCyan
                  ? 'hover:border-cyan-500/50'
                  : 'hover:border-fuchsia-500/50'
              }`}
            >
              <div>
                {/* Top Row: Stars & Quote Icon */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <Quote
                    className={`w-7 h-7 ${
                      isCyan ? 'text-cyan-500/30' : 'text-fuchsia-500/30'
                    }`}
                  />
                </div>

                {/* Project Scope Tag */}
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-950 border border-slate-800 text-cyan-300">
                    {item.venue}
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-950 border border-slate-800 text-slate-300">
                    {item.boothSpec}
                  </span>
                </div>

                {/* Testimonial Quote */}
                <blockquote className="text-slate-300 text-sm leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              {/* Author Footer */}
              <div className="mt-6 pt-5 border-t border-slate-800/80 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-white">{item.name}</p>
                  <p className="text-xs text-slate-400">
                    {item.role}, {item.company}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border shrink-0 ${
                    isCyan
                      ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
                      : 'bg-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-300'
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  {item.country}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}