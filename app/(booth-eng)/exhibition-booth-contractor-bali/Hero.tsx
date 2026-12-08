import React from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Hammer,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';

export default function Hero() {
  const whatsappUrl =
    'https://wa.me/6282114507599?text=Hello%20PrimaSpace%20Bali,%20we%20are%20planning%20an%20exhibition%20in%20Bali%20and%20would%20like%20to%20request%20a%20booth%20fabrication%20quote.';

  return (
    <section className="relative overflow-hidden py-20 sm:py-28 lg:py-32 border-b border-slate-900">
      {/* Background Glow Effects (Cyan & Fuchsia Ambient) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full bg-gradient-to-r from-cyan-500/15 via-fuchsia-500/15 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[400px] h-[300px] rounded-full bg-fuchsia-500/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Copywriting & SEO H1 */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-xs sm:text-sm font-medium text-cyan-300">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Direct In-House Exhibition Workshop in Bali • No Middleman
            </div>

            {/* Primary H1 SEO Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Trusted{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-fuchsia-500 bg-clip-text text-transparent">
                Exhibition Booth Contractor
              </span>{' '}
              in Bali
            </h1>

            {/* Subheadline for International Event Organizers & Exhibitors */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              We design, fabricate, and install custom trade show stands, country pavilions, and stage structures across{' '}
              <span className="text-white font-medium">BNDCC, BICC Nusa Dua, Sanur, and major Bali venues</span>—built directly in our local workshop for international event organizers and global brands.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-fuchsia-500 hover:opacity-95 transition-all shadow-lg shadow-cyan-500/20"
              >
                <MessageSquare className="w-5 h-5" />
                Send 3D Brief / Request Quote
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#calculator"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-200 bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300 transition-all"
              >
                Estimate Booth Cost
              </a>
            </div>

            {/* Key B2B Trust Indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800/80 text-left">
              <div className="flex items-start gap-2.5">
                <Hammer className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-white">100% In-House Build</p>
                  <p className="text-xs text-slate-400">Denpasar CNC & carpentry shop</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Building2 className="w-5 h-5 text-fuchsia-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-white">Venue Compliant</p>
                  <p className="text-xs text-slate-400">BNDCC, BICC & hotel rules</p>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-start gap-2.5">
                <Clock className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-white">On-Time Handover</p>
                  <p className="text-xs text-slate-400">English-speaking PM & crew</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase Card (Matching Portfolio Card Style) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-slate-900/70 border border-slate-800 p-4 sm:p-5 shadow-2xl backdrop-blur-sm">
              {/* Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-950 border border-slate-800">
                <img
                  src="https://res.cloudinary.com/dlerwn8af/image/upload/v1796707344/booth-pavillion_bali_yhrx8v.jpg"
                  alt="Custom exhibition booth built by PrimaSpace Bali at Nusa Dua Convention Center"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                {/* Top Left Tag */}
                <span className="absolute top-3 left-3 px-3 py-1 rounded-md text-xs font-semibold bg-slate-950/85 border border-slate-700 text-cyan-300 backdrop-blur-md">
                  Custom Island Booth • 6m × 6m
                </span>

                {/* Bottom Overlay Caption */}
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-xs text-fuchsia-400 font-medium">
                      📍 Nusa Dua, Bali (BNDCC)
                    </p>
                    <p className="text-sm sm:text-base font-bold text-white">
                      International Summit Pavilion & Custom Stand
                    </p>
                  </div>
                </div>
              </div>

              {/* Spec Summary Bar Below Image */}
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80">
                  <p className="text-lg font-extrabold text-cyan-400">24–48h</p>
                  <p className="text-[11px] text-slate-400">BOQ & Quote Turnaround</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80">
                  <p className="text-lg font-extrabold text-fuchsia-400">3D + CAD</p>
                  <p className="text-[11px] text-slate-400">Technical Shop Drawings</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80">
                  <p className="text-lg font-extrabold text-white">24/7</p>
                  <p className="text-[11px] text-slate-400">On-Site Event Standby</p>
                </div>
              </div>

              {/* Bottom Agency Assurance Strip */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  White-label support for overseas agencies
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Ready for 2026–2027 Events
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}