import React from 'react';
import {
  ArrowRight,
  Compass,
  Cpu,
  Layers,
  MessageSquare,
  PenTool,
  ShieldCheck,
} from 'lucide-react';

export default function Hero() {
  const whatsappUrl =
    'https://wa.me/6282114507599?text=Hello%20PrimaSpace%20Bali,%20we%20are%20looking%20for%20a%20Custom%20Exhibition%20Stand%20Design%20%26%20Build%20partner%20in%20Bali.';

  return (
    <section className="relative overflow-hidden py-20 sm:py-28 lg:py-32 border-b border-slate-900">
      {/* Ambient Background Glow (Cyan & Fuchsia) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full bg-gradient-to-r from-cyan-500/15 via-fuchsia-500/15 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[320px] rounded-full bg-fuchsia-500/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left 7 Columns: SEO H1 & Bespoke Design-Build Value Prop */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-fuchsia-500/30 text-xs sm:text-sm font-medium text-fuchsia-300">
              <span className="w-2 h-2 rounded-full bg-fuchsia-400 animate-pulse" />
              3D Concept Architecture + In-House Bali CNC Fabrication
            </div>

            {/* Primary H1 SEO Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Bespoke{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-fuchsia-500 bg-clip-text text-transparent">
                Custom Exhibition Stand Design &amp; Build
              </span>{' '}
              in Bali
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              From photorealistic 3D architectural renders and structural CAD engineering to precision CNC fabrication and turnkey installation at{' '}
              <span className="text-white font-medium">
                BNDCC, BICC Nusa Dua, Sanur, and Bali&apos;s premier convention venues
              </span>
              —crafted under one roof for global brands and overseas organizers.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-fuchsia-500 hover:opacity-95 transition-all shadow-lg shadow-cyan-500/20"
              >
                <MessageSquare className="w-5 h-5" />
                Request Custom 3D Proposal &amp; BOQ
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-200 bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300 transition-all"
              >
                Explore Custom Stand Builds
              </a>
            </div>

            {/* 3 Core Design & Build Pillars */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800/80 text-left">
              <div className="flex items-start gap-2.5">
                <PenTool className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-white">3D Render &amp; CAD</p>
                  <p className="text-xs text-slate-400">Tailored brand architecture</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Cpu className="w-5 h-5 text-fuchsia-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-white">CNC &amp; Spray Duco</p>
                  <p className="text-xs text-slate-400">In-house Bali workshop</p>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-start gap-2.5">
                <Layers className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-white">Island &amp; 2-Story</p>
                  <p className="text-xs text-slate-400">Engineered rigging &amp; safety</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Architectural 3D-to-Reality Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-slate-900/70 border border-slate-800 p-4 sm:p-5 shadow-2xl backdrop-blur-sm">
              {/* Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-950 border border-slate-800">
                <img
                  src="https://res.cloudinary.com/dlerwn8af/image/upload/v1796707344/booth-pavillion_bali_yhrx8v.jpg"
                  alt="Custom exhibition stand design and build by PrimaSpace Bali"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                {/* Top Left Badge */}
                <span className="absolute top-3 left-3 px-3 py-1 rounded-md text-xs font-semibold bg-slate-950/85 border border-slate-700 text-fuchsia-300 backdrop-blur-md">
                  Bespoke Architecture • 3D to Reality
                </span>

                {/* Bottom Overlay Caption */}
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs text-cyan-400 font-medium">
                    📍 BNDCC &amp; BICC Nusa Dua, Bali
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white">
                    Custom Curved Island Stand &amp; Overhead Rigging
                  </p>
                </div>
              </div>

              {/* Spec Summary Bar */}
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80">
                  <p className="text-lg font-extrabold text-cyan-400">3–5 Days</p>
                  <p className="text-[11px] text-slate-400">Custom 3D Concept</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80">
                  <p className="text-lg font-extrabold text-fuchsia-400">100%</p>
                  <p className="text-[11px] text-slate-400">Render-to-Build Match</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80">
                  <p className="text-lg font-extrabold text-white">Turnkey</p>
                  <p className="text-[11px] text-slate-400">Design, Build &amp; AV</p>
                </div>
              </div>

              {/* Bottom Assurance Strip */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <Compass className="w-4 h-4 text-fuchsia-400" />
                  Have 3D files already? We fabricate them too
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  CAD Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}