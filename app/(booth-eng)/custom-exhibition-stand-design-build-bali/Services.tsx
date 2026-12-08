import React from 'react';
import {
  ArrowUpRight,
  Building,
  Check,
  Compass,
  Cpu,
  Layers,
  MonitorPlay,
  PenTool,
} from 'lucide-react';

interface CustomServiceItem {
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

const CUSTOM_SERVICES: CustomServiceItem[] = [
  {
    id: 'concept-3d-cad',
    badge: 'Design & Engineering',
    badgeColor: 'cyan',
    title: 'Bespoke 3D Stand Design & CAD Shop Drawings',
    subtitle: 'Spatial Planning & Photorealistic Renders',
    description:
      'Tailored architectural booth concepts engineered around visitor traffic flow, product demonstration zones, and strict Bali venue structural guidelines.',
    deliverables: [
      'Photorealistic 3D perspectives, elevations & floor layouts',
      'Detailed MEP electrical schematics & lighting distribution plans',
      'Venue-compliant structural drawings for BNDCC & BICC approval',
      'Design fee credited toward turnkey fabrication confirmation',
    ],
    icon: <PenTool className="w-6 h-6 text-cyan-400" />,
    whatsappText:
      'Hello PrimaSpace Bali, we would like to commission a Custom 3D Exhibition Stand Design & Build proposal in Bali.',
  },
  {
    id: 'island-peninsula-stands',
    badge: 'Most Requested',
    badgeColor: 'fuchsia',
    title: 'Custom Island & Peninsula Exhibition Stands',
    subtitle: '360° Open-Concept Brand Flagships',
    description:
      'Architectural multi-side open stands crafted in our Denpasar workshop using CNC-cut curves, commercial multiplex, and seamless high-end finishes.',
    deliverables: [
      'Precision CNC-routed curved walls, arches & custom display plinths',
      'High-gloss/matte spray duco, textured HPL & fluted wood cladding',
      '3D illuminated acrylic/stainless logos & recessed LED strip lighting',
      'Raised platform flooring with seamless carpet, vinyl, or laminate',
    ],
    icon: <Compass className="w-6 h-6 text-fuchsia-400" />,
    whatsappText:
      'Hello PrimaSpace Bali, we need a quote for a Custom Island / Peninsula Exhibition Stand in Bali.',
  },
  {
    id: 'double-decker-pavilion',
    badge: 'Heavy Engineering',
    badgeColor: 'emerald',
    title: 'Double-Decker Stands & Country Pavilions',
    subtitle: 'Two-Story VIP Decks & Large-Scale Zones',
    description:
      'Engineered steel-and-timber mezzanine structures and national pavilions built for maximum floor impact, private executive meetings, and multi-brand showcases.',
    deliverables: [
      'Load-certified structural steel framing & safety-compliant staircases',
      'Overhead suspended rigging headers & architectural truss integration',
      'Private upper-deck VIP meeting lounges & lockable storage rooms',
      'Full workshop pre-assembly trial before Bali venue transport',
    ],
    icon: <Building className="w-6 h-6 text-emerald-400" />,
    whatsappText:
      'Hello PrimaSpace Bali, we are planning a Double-Decker Stand / Country Pavilion in Bali and need an engineering & build quote.',
  },
  {
    id: 'cnc-carpentry-finishing',
    badge: 'In-House Workshop',
    badgeColor: 'cyan',
    title: 'Precision CNC Woodworking & Duco Finishing',
    subtitle: 'Architectural Joinery & Custom Counters',
    description:
      'Every reception desk, interactive product showcase, and sculptural brand feature is fabricated in-house by our Bali master carpenters and finishing specialists.',
    deliverables: [
      'Bespoke curved reception counters, bars & lockable showcases',
      'Multi-coat automotive-grade spray duco & scratch-resistant HPL',
      'Tempered glass vitrines, integrated tablet mounts & lighting',
      'Daily workshop photo & video inspection updates for overseas teams',
    ],
    icon: <Cpu className="w-6 h-6 text-cyan-400" />,
    whatsappText:
      'Hello PrimaSpace Bali, we would like to discuss custom CNC carpentry and finishing specifications for our Bali booth.',
  },
  {
    id: 'integrated-av-lighting',
    badge: 'Turnkey Tech & Decor',
    badgeColor: 'fuchsia',
    title: 'Integrated LED Walls, AV & Designer Furniture',
    subtitle: 'Seamless Tech & Lounge Styling',
    description:
      'We embed fine-pitch LED screens, 4K touch displays, architectural spotlights, and curated lounge furniture directly into your stand’s structural walls.',
    deliverables: [
      'Flush-mounted P2.6 indoor LED videotron & 55"–85" 4K displays',
      'Architectural track spotlights, warm cove lighting & lightboxes',
      'Curated executive sofas, meeting tables, barstools & planters',
      'Dedicated power distribution box & concealed cable routing',
    ],
    icon: <MonitorPlay className="w-6 h-6 text-fuchsia-400" />,
    whatsappText:
      'Hello PrimaSpace Bali, we want to integrate LED screens, architectural lighting, and furniture into our custom stand.',
  },
  {
    id: 'build-from-agency-3d',
    badge: 'For Overseas Agencies',
    badgeColor: 'emerald',
    title: 'Build-to-Print Fabrication for Global Studios',
    subtitle: 'Send Your 3D Files — We Build in Bali',
    description:
      'Already finalized your 3D stand design in Singapore, Australia, Europe, or the US? We translate your renders into local CAD drawings and build with millimeter accuracy.',
    deliverables: [
      'Full compatibility with SketchUp, 3ds Max, Rhino & AutoCAD files',
      'Material & color swatch verification photos before production',
      'White-label NDA execution & English-speaking Project Manager',
      'Turnkey transport, BNDCC/BICC permit clearance & dismantling',
    ],
    icon: <Layers className="w-6 h-6 text-emerald-400" />,
    whatsappText:
      'Hello PrimaSpace Bali, we already have a 3D booth design and need a custom fabrication partner in Bali.',
  },
];

const BADGE_STYLES: Record<CustomServiceItem['badgeColor'], string> = {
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
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-300">
          End-to-End Bespoke Capabilities
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Custom Exhibition Stand{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Design &amp; Build Services
          </span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          From initial 3D spatial concepts and structural CAD engineering to CNC fabrication and on-site installation across Bali&apos;s premier convention venues.
        </p>
      </div>

      {/* 3-Column Services Grid */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {CUSTOM_SERVICES.map((service) => {
          const waHref = `https://wa.me/6282114507599?text=${encodeURIComponent(
            service.whatsappText
          )}`;

          return (
            <div
              key={service.id}
              className="group relative rounded-2xl bg-slate-900/60 border border-slate-800/90 p-6 sm:p-7 hover:border-fuchsia-500/50 transition-all duration-300 flex flex-col justify-between"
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
                <h3 className="text-xl font-bold text-white group-hover:text-fuchsia-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs font-medium text-cyan-400 mt-1">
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
                  <span>Request Specs &amp; Quote</span>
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