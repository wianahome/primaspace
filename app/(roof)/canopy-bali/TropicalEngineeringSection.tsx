import Link from "next/link";
import {
  Anchor,
  ArrowRight,
  CloudRain,
  Shield,
  Sun,
  Wind,
  Wrench,
} from "lucide-react";

interface EngineeringPillar {
  id: string;
  code: string;
  title: string;
  summary: string;
  specs: string[];
  icon: typeof Anchor;
}

const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: "corrosion-control",
    code: "01",
    title: "Salt-Air & Corrosion Protection",
    summary:
      "Coastal zones like Uluwatu, Jimbaran, Nusa Dua, and Canggu accelerate oxidation. We pair roofing panels with rust-resistant framing and fasteners.",
    specs: [
      "Marine-grade 316 stainless bolts & spider fittings",
      "Epoxy primer + polyurethane or powder-coated finishes",
      "Zero-rust uPVC & PVDF membrane options",
    ],
    icon: Anchor,
  },
  {
    id: "wind-load",
    code: "02",
    title: "Wind-Load & Structural Anchoring",
    summary:
      "Open cliffside villas and beachfront decks face sudden gusts. Column sizes, truss spacing, and chemical anchors are sized for exposure.",
    specs: [
      "Reinforced baseplates & chemical anchoring",
      "Tensioned cables & turnbuckles for sails/membranes",
      "Laminated/tempered glass thickness matched to span",
    ],
    icon: Wind,
  },
  {
    id: "drainage-engineering",
    code: "03",
    title: "Concealed Drainage & Monsoon Slope",
    summary:
      "Tropical downpours expose weak pitch angles quickly. We engineer clean runoff paths so water never pools or overflows onto guests.",
    specs: [
      "Calculated roof slope & leak-sealed ridge caps",
      "Concealed box gutters & downpipe routing",
      "Silicone & EPDM gasket detailing at joints",
    ],
    icon: CloudRain,
  },
  {
    id: "thermal-comfort",
    code: "04",
    title: "Solar Heat & UV Attenuation",
    summary:
      "Lowering under-canopy temperature keeps lounges, carports, and pool decks usable at midday without over-relying on mechanical cooling.",
    specs: [
      "Twinwall Alderon & UV-coated polycarbonate layers",
      "Breathable shade sails & Sunbrella acrylic weaves",
      "Reflective/tinted glass options for west-facing facades",
    ],
    icon: Sun,
  },
];

const ZONE_NOTES = [
  {
    zone: "Cliffs & South Peninsula (Uluwatu, Pecatu, Ungasan)",
    recommendation: "Prioritize 316 stainless hardware, heavy anchoring, and low-profile tensioned systems.",
  },
  {
    zone: "Coastal West & Resort Strips (Canggu, Seminyak, Nusa Dua)",
    recommendation: "Use coated aluminum/steel frames, PVDF membranes, or Sunbrella to resist salt mist and UV.",
  },
  {
    zone: "Inland & High-Humidity Areas (Ubud, Gianyar, Tabanan)",
    recommendation: "Focus on anti-fungal finishes, breathable shade geometry, and generous rain drainage.",
  },
];

export default function TropicalEngineeringSection() {
  return (
    <section
      id="engineering"
      aria-labelledby="engineering-heading"
      className="border-t border-slate-200 bg-slate-950 py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-400">
              <Wrench className="h-4 w-4" />
              <span>Tropical Structural Standards</span>
            </div>
            <h2
              id="engineering-heading"
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Engineered for Bali&apos;s Coast, Monsoon Rain &amp; UV Load
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-slate-300">
              A canopy that looks good on day one still needs proper sub-framing,
              slope geometry, and corrosion protection to survive years in Bali.
            </p>
          </div>
        </div>

        {/* 4 Engineering Pillars */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ENGINEERING_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-emerald-400/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold tracking-widest text-slate-500">
                      SPEC {pillar.code}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {pillar.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm text-slate-200">
                  {pillar.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5">
                      <Shield className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Micro-Climate Zone Guidance */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-slate-900/80 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-semibold text-white">
                Micro-Climate Spec Guidance Across Bali
              </h3>
              <p className="text-sm text-slate-400">
                Final steel/aluminum gauge and anchor depth are verified during on-site measurement.
              </p>
            </div>
            <Link
              href="#comparison"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 transition hover:text-emerald-300"
            >
              <span>Compare all 9 materials</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ZONE_NOTES.map((item) => (
              <div key={item.zone} className="space-y-1.5">
                <p className="text-sm font-semibold text-emerald-300">
                  {item.zone}
                </p>
                <p className="text-sm leading-relaxed text-slate-300">
                  {item.recommendation}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}