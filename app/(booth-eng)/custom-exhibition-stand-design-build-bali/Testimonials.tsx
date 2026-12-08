import React from 'react';
import { CheckCircle2, Quote, Star } from 'lucide-react';

interface CustomStandTestimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  country: string;
  venue: string;
  standSpec: string;
  quote: string;
  accent: 'cyan' | 'fuchsia';
}

const CUSTOM_TESTIMONIALS: CustomStandTestimonial[] = [
  {
    id: 1,
    name: 'Daniel Lim',
    role: 'Creative Director',
    company: 'Atelier Expo Studio',
    country: 'Singapore',
    venue: 'BNDCC, Nusa Dua, Bali',
    standSpec: '8m × 6m Curved Island Stand • 3D-to-Build',
    quote:
      'Our studio designed a sculptural curved island stand with recessed lighting and high-gloss duco panels for a Bali summit. PrimaSpace translated our 3D model into exact CAD shop drawings, CNC-machined every curve in Denpasar, and delivered a finished stand that matched our renders cleanly.',
    accent: 'cyan',
  },
  {
    id: 2,
    name: 'Claire Henderson',
    role: 'Executive Producer',
    company: 'Southern Cross MICE',
    country: 'Australia',
    venue: 'BICC The Westin, Nusa Dua',
    standSpec: '10m × 6m Two-Story VIP Stand • Custom Build',
    quote:
      'Building a two-story custom stand in Bali from Sydney required strict structural engineering and total trust on site. PrimaSpace handled the BICC technical compliance, shared daily workshop fabrication videos, and handed over a rock-solid upper meeting deck ahead of schedule.',
    accent: 'fuchsia',
  },
  {
    id: 3,
    name: 'Kenji Takahashi',
    role: 'Pavilion Project Lead',
    company: 'Pacific Trade Alliance',
    country: 'Japan',
    venue: 'Bali Beach Convention, Sanur',
    standSpec: '15m × 6m Country Pavilion • Design & Build',
    quote:
      'From initial spatial layout and 3D concepts to custom timber counters and integrated LED walls, PrimaSpace acted as a seamless design-and-build partner in Bali. Every detail felt cohesive, durable, and tailored to our delegation’s brand standards.',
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
          Design-to-Build Client Stories
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Trusted for{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Bespoke Stand Execution
          </span>{' '}
          in Bali
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Hear from international brand studios, pavilion organizers, and exhibitors who partnered with PrimaSpace for custom 3D stand design and fabrication in Bali.
        </p>
      </div>

      {/* 3-Column Testimonials Grid */}
      <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
        {CUSTOM_TESTIMONIALS.map((item) => {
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

                {/* Project Scope Tags */}
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-950 border border-slate-800 text-cyan-300">
                    {item.venue}
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-950 border border-slate-800 text-slate-300">
                    {item.standSpec}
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