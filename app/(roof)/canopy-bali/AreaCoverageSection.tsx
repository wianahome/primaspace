import {
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Truck,
} from "lucide-react";

interface ServiceZone {
  id: string;
  region: string;
  surveyEta: string;
  summary: string;
  areas: string[];
  popularSystems: string;
}

const SERVICE_ZONES: ServiceZone[] = [
  {
    id: "south-peninsula",
    region: "South Peninsula & Bukit",
    surveyEta: "Same-day / Next-day survey",
    summary:
      "Cliffside villas, luxury resorts, and ocean-view decks requiring wind-rated anchors and marine-grade 316 stainless hardware.",
    areas: ["Uluwatu", "Pecatu", "Ungasan", "Jimbaran", "Nusa Dua", "Benoa"],
    popularSystems: "Shade Sails, Tempered Glass, PVC Membrane",
  },
  {
    id: "west-coast",
    region: "West Coast & Resort Strip",
    surveyEta: "Same-day / Next-day survey",
    summary:
      "Fast-turnaround installations for boutique villas, cafes, beach clubs, and commercial storefronts in high-footfall areas.",
    areas: ["Canggu", "Pererenan", "Kerobokan", "Seminyak", "Legian", "Kuta"],
    popularSystems: "Sunbrella, Retractable Awnings, SolarFlat",
  },
  {
    id: "central-bali",
    region: "Central & Highland Bali",
    surveyEta: "Scheduled 1–2 days",
    summary:
      "Humidity- and rain-ready shade structures designed for jungle resorts, restaurants, and hillside residences.",
    areas: ["Ubud", "Gianyar", "Tegallalang", "Sayan", "Payangan", "Tabanan"],
    popularSystems: "Custom Pergolas, Alderon uPVC, SolarTuff",
  },
  {
    id: "east-urban",
    region: "Denpasar & East Coast",
    surveyEta: "Same-day / Next-day survey",
    summary:
      "Residential carports, commercial parking bays, warehouses, and coastal garden lounges across the capital and Sanur strip.",
    areas: ["Denpasar", "Sanur", "Renon", "Sesetan", "Gatsu", "Ketewel"],
    popularSystems: "Alderon uPVC, PVC Membrane, SolarFlat",
  },
];

const LOGISTICS_HIGHLIGHTS = [
  {
    icon: Clock,
    label: "Free On-Site Measurement",
    detail: "No obligation quote after checking slope, walls & sun path.",
  },
  {
    icon: Truck,
    label: "In-House Bali Fabrication",
    detail: "Steel, aluminum & tensioned fabrics prepped before site install.",
  },
  {
    icon: Compass,
    label: "Nusa Penida & Outer Areas",
    detail: "Available by project schedule for resorts and commercial builds.",
  },
];

interface AreaCoverageSectionProps {
  whatsappNumber?: string;
}

export default function AreaCoverageSection({
  whatsappNumber = "6281234567890", // Ganti dengan nomor WhatsApp PrimaSpace
}: AreaCoverageSectionProps) {
  const buildAreaWhatsappUrl = (region: string) => {
    const text = encodeURIComponent(
      `Hello PrimaSpace, I'd like to schedule a free canopy / shade site survey in ${region}, Bali.`
    );
    return `https://wa.me/${whatsappNumber}?text=${text}`;
  };

  return (
    <section
      id="areas"
      aria-labelledby="areas-heading"
      className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-700">
              <MapPin className="h-4 w-4" />
              <span>Island-Wide Installation</span>
            </div>
            <h2
              id="areas-heading"
              className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Areas We Serve Across Bali
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Our fabrication and installation teams regularly cover residential,
              villa, and commercial sites from Bukit Peninsula to Ubud and Tabanan.
            </p>
          </div>

          <a
            href={buildAreaWhatsappUrl("Bali")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" />
            <span>Book Free Site Survey</span>
          </a>
        </div>

        {/* 4 Regional Coverage Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICE_ZONES.map((zone) => (
            <article
              key={zone.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-emerald-300"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-slate-900">
                    {zone.region}
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {zone.surveyEta}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {zone.summary}
                </p>

                {/* Neighborhood / Sub-district Tags */}
                <ul
                  aria-label={`Sub-areas served in ${zone.region}`}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {zone.areas.map((area) => (
                    <li
                      key={area}
                      className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">Popular: </span>
                  {zone.popularSystems}
                </p>
                <a
                  href={buildAreaWhatsappUrl(zone.region)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-emerald-700 transition hover:text-emerald-800"
                >
                  <span>Check schedule</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Logistics Strip */}
        <div className="mt-10 grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-3">
          {LOGISTICS_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    {item.label}
                  </h4>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}