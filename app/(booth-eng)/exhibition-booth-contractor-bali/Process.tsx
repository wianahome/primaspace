import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Eye,
  Hammer,
  MessageSquare,
  PenTool,
  Truck,
} from 'lucide-react';

interface ProcessStep {
  step: string;
  timeline: string;
  title: string;
  description: string;
  deliverable: string;
  icon: React.ReactNode;
  accent: 'cyan' | 'fuchsia';
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'STEP 01',
    timeline: 'Day 1 – 2',
    title: 'Brief Review & Itemized BOQ',
    description:
      'Share your existing 3D drawings, floor plan, or concept brief along with your Bali event dates and venue name. We evaluate structural requirements and send a transparent quotation.',
    deliverable: 'Detailed USD / IDR BOQ within 24–48 hours',
    icon: <ClipboardList className="w-5 h-5 text-cyan-400" />,
    accent: 'cyan',
  },
  {
    step: 'STEP 02',
    timeline: 'Day 3 – 7',
    title: '3D Visualization & Technical CAD Drawings',
    description:
      'Need a custom design from scratch or local engineering adaptations? Our design team produces photorealistic 3D renders, electrical layouts, and venue-compliant shop drawings.',
    deliverable: 'Approved 3D renders & structural CAD elevations',
    icon: <PenTool className="w-5 h-5 text-fuchsia-400" />,
    accent: 'fuchsia',
  },
  {
    step: 'STEP 03',
    timeline: 'D-21 to D-5',
    title: 'In-House CNC & Carpentry Fabrication',
    description:
      'Production begins at our Denpasar workshop using precision CNC routing, commercial-grade multiplex, HPL laminates, spray duco finishing, and high-res large-format printing.',
    deliverable: 'Daily workshop progress photos & videos via WhatsApp/Email',
    icon: <Hammer className="w-5 h-5 text-cyan-400" />,
    accent: 'cyan',
  },
  {
    step: 'STEP 04',
    timeline: 'D-4 to D-3',
    title: 'Pre-Assembly Trial & Quality Inspection',
    description:
      'Before loading onto trucks, critical booth walls, headers, and electrical lighting systems are dry-fitted at our workshop to verify seamless joints and zero on-site surprises.',
    deliverable: 'Pre-shipment QC report & live video walkthrough',
    icon: <Eye className="w-5 h-5 text-fuchsia-400" />,
    accent: 'fuchsia',
  },
  {
    step: 'STEP 05',
    timeline: 'D-2 to D-1 (Build-Up)',
    title: 'Venue Logistics, Permit & On-Site Installation',
    description:
      'We handle venue contractor passes, loading dock scheduling, structural rigging, AV/LED mounting, and deep cleaning—handing over a show-ready stand ahead of opening.',
    deliverable: 'On-time handover sign-off before show doors open',
    icon: <Truck className="w-5 h-5 text-cyan-400" />,
    accent: 'cyan',
  },
  {
    step: 'STEP 06',
    timeline: 'Show Days & Tear-Down',
    title: 'Standby Technical Crew & Dismantling',
    description:
      'Our technician team remains on standby during event hours for immediate electrical or touch-up support, followed by fast, damage-free dismantling after the closing bell.',
    deliverable: '24/7 show-floor support & clean venue clearance',
    icon: <CheckCircle2 className="w-5 h-5 text-fuchsia-400" />,
    accent: 'fuchsia',
  },
];

export default function Process() {
  const whatsappUrl =
    'https://wa.me/6282114507599?text=Hello%20PrimaSpace%20Bali,%20we%20have%20an%20upcoming%20event%20in%20Bali%20and%20would%20like%20to%20start%20with%20a%20brief%20review.';

  return (
    <section
      id="process"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-300">
          Remote-Friendly Production Workflow
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          How We Build Your Booth{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            From Overseas Brief to Handover
          </span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Manage your Bali exhibition stand remotely with full visibility at every milestone—no need to fly in weeks early to supervise workshop production.
        </p>
      </div>

      {/* 6-Step Grid */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {PROCESS_STEPS.map((item) => {
          const isCyan = item.accent === 'cyan';

          return (
            <div
              key={item.step}
              className={`group relative rounded-2xl bg-slate-900/60 border border-slate-800/90 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between ${
                isCyan
                  ? 'hover:border-cyan-500/50'
                  : 'hover:border-fuchsia-500/50'
              }`}
            >
              <div>
                {/* Top Meta Row */}
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                        isCyan
                          ? 'bg-cyan-500/10 border-cyan-500/25'
                          : 'bg-fuchsia-500/10 border-fuchsia-500/25'
                      }`}
                    >
                      {item.icon}
                    </div>
                    <span
                      className={`text-xs font-extrabold tracking-wider ${
                        isCyan ? 'text-cyan-400' : 'text-fuchsia-400'
                      }`}
                    >
                      {item.step}
                    </span>
                  </div>

                  <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-950 border border-slate-800 text-slate-300">
                    {item.timeline}
                  </span>
                </div>

                {/* Step Title & Description */}
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-cyan-200 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Bottom Deliverable Box */}
              <div className="mt-6 pt-4 border-t border-slate-800/80">
                <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                  Key Deliverable
                </p>
                <p className="text-xs font-semibold text-slate-200 mt-0.5">
                  {item.deliverable}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Lead Time Note + CTA */}
      <div className="mt-12 rounded-2xl bg-slate-900/50 border border-slate-800 p-6 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <p className="text-sm sm:text-base font-bold text-white">
            Recommended Lead Time: 3–5 Weeks Before Show Opening
          </p>
          <p className="text-xs sm:text-sm text-slate-400">
            Have an urgent last-minute exhibition in Bali? Contact our workshop team for express production slot availability.
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-fuchsia-500 hover:opacity-95 transition-all"
        >
          <MessageSquare className="w-4 h-4" />
          Check Workshop Availability
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}