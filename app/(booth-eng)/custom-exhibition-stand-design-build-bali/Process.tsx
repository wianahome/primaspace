import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Cpu,
  Eye,
  MessageSquare,
  PenTool,
  Truck,
} from 'lucide-react';

interface DesignBuildStep {
  step: string;
  timeline: string;
  title: string;
  description: string;
  deliverable: string;
  icon: React.ReactNode;
  accent: 'cyan' | 'fuchsia';
}

const DESIGN_BUILD_STEPS: DesignBuildStep[] = [
  {
    step: 'PHASE 01',
    timeline: 'Day 1 – 2',
    title: 'Spatial Brief & Brand Discovery',
    description:
      'Share your booth dimensions, orientation (island, peninsula, or corner), brand guidelines, visitor engagement goals, and target budget—or send existing 3D files for a build-to-print review.',
    deliverable: 'Project scope alignment & preliminary budget roadmap',
    icon: <Compass className="w-5 h-5 text-cyan-400" />,
    accent: 'cyan',
  },
  {
    step: 'PHASE 02',
    timeline: 'Day 3 – 7',
    title: '3D Architectural Concept & CAD Shop Drawings',
    description:
      'Our spatial designers craft photorealistic 3D renders, visitor flow layouts, lighting elevations, and venue-compliant structural CAD drawings tailored to BNDCC, BICC, or Bali resort manuals.',
    deliverable: 'Approved 3D renders, technical elevations & itemized BOQ',
    icon: <PenTool className="w-5 h-5 text-fuchsia-400" />,
    accent: 'fuchsia',
  },
  {
    step: 'PHASE 03',
    timeline: 'D-24 to D-5',
    title: 'CNC Machining, Carpentry & Duco Finishing',
    description:
      'Production begins inside our Denpasar workshop—routing curved panels on CNC machines, assembling reinforced timber/steel frames, and applying smooth spray duco or HPL finishes.',
    deliverable: 'Material swatch verification & daily workshop video logs',
    icon: <Cpu className="w-5 h-5 text-cyan-400" />,
    accent: 'cyan',
  },
  {
    step: 'PHASE 04',
    timeline: 'D-4 to D-3',
    title: 'Pre-Assembly Trial & Lighting QC',
    description:
      'We dry-fit key architectural walls, custom counters, 3D illuminated logos, and recessed LED systems at our workshop to guarantee millimeter-tight joints before loading.',
    deliverable: 'Pre-shipment QC inspection report & live video walkthrough',
    icon: <Eye className="w-5 h-5 text-fuchsia-400" />,
    accent: 'fuchsia',
  },
  {
    step: 'PHASE 05',
    timeline: 'D-2 to D-1 (Build-Up)',
    title: 'Venue Permits, Rigging & Turnkey Installation',
    description:
      'Our Bali crew manages contractor passes, loading bay schedules, structural assembly, LED wall/AV mounting, furniture placement, and final detailing ahead of opening.',
    deliverable: 'Show-ready stand handover before opening bell',
    icon: <Truck className="w-5 h-5 text-cyan-400" />,
    accent: 'cyan',
  },
  {
    step: 'PHASE 06',
    timeline: 'Show Days & Tear-Down',
    title: 'On-Site Standby Crew & Clean Dismantling',
    description:
      'Dedicated technicians stay on standby during event hours for immediate electrical or AV adjustments, followed by orderly, damage-free dismantling after closing.',
    deliverable: 'Continuous show-floor support & clean venue clearance',
    icon: <CheckCircle2 className="w-5 h-5 text-fuchsia-400" />,
    accent: 'fuchsia',
  },
];

export default function Process() {
  const whatsappUrl =
    'https://wa.me/6282114507599?text=Hello%20PrimaSpace%20Bali,%20we%20would%20like%20to%20start%20a%20Custom%20Exhibition%20Stand%20Design%20%26%20Build%20brief%20for%20our%20Bali%20event.';

  return (
    <section
      id="process"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-300">
          Seamless 3D-to-Build Workflow
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          From 3D Architectural Sketch to{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Show-Floor Reality in Bali
          </span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          A transparent, remote-friendly design and fabrication pipeline built for overseas brand teams, experiential studios, and international event organizers.
        </p>
      </div>

      {/* 6-Phase Grid */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {DESIGN_BUILD_STEPS.map((item) => {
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

                {/* Phase Title & Description */}
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-fuchsia-200 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Bottom Deliverable Box */}
              <div className="mt-6 pt-4 border-t border-slate-800/80">
                <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                  Phase Milestone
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
            Recommended Timeline: 4–6 Weeks for Custom 3D Design + Build (3–4 Weeks if 3D Files Are Ready)
          </p>
          <p className="text-xs sm:text-sm text-slate-400">
            Working on a tight international summit schedule? Message our Bali production desk to reserve an express workshop slot.
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-fuchsia-500 hover:opacity-95 transition-all"
        >
          <MessageSquare className="w-4 h-4" />
          Start Your 3D Brief
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}