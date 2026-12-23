"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Layers, MessageCircle } from "lucide-react";

type Category = "All" | "Architectural Roofing" | "Tensile & Fabric" | "Outdoor Systems";

interface CanopySolution {
  id: string;
  name: string;
  category: Exclude<Category, "All">;
  tagline: string;
  description: string;
  bestFor: string[];
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
}

const CANOPY_SOLUTIONS: CanopySolution[] = [
  {
    id: "tempered-glass",
    name: "Tempered Glass Canopy",
    category: "Architectural Roofing",
    tagline: "Sleek, transparent & modern villa finish",
    description:
      "Safety-grade tempered or laminated glass mounted on powder-coated steel, aluminum, or stainless spider fittings—maximizing natural daylight while blocking heavy rain.",
    bestFor: ["Modern Villas", "Entryways", "Skylights"],
    highlights: ["10–12mm safety glass", "UV tint or clear finish"],
    imageUrl: "https://res.cloudinary.com/dlerwn8af/image/upload/v1786877403/kanopi_kaca_vodkjt.jpg",
    imageAlt: "Modern tempered glass canopy installed over a Bali villa terrace",
  },
  {
    id: "solarflat",
    name: "SolarFlat Canopy",
    category: "Architectural Roofing",
    tagline: "Glass-like clarity with lightweight strength",
    description:
      "Flat solid polycarbonate sheets offering crystal-clear visibility and high impact resistance at a fraction of glass weight—ideal for minimalist frames and wide spans.",
    bestFor: ["Carports", "Walkways", "Balconies"],
    highlights: ["UV protection layer", "Impact & shatter resistant"],
    imageUrl: "https://res.cloudinary.com/dlerwn8af/image/upload/v1786877404/kanopi_solarflat_ixsvgi.jpg",
    imageAlt: "Clear SolarFlat polycarbonate canopy for a modern Bali carport",
  },
  {
    id: "solartuff",
    name: "SolarTuff Canopy",
    category: "Architectural Roofing",
    tagline: "Corrugated durability for tropical sun",
    description:
      "Engineered corrugated polycarbonate roofing that diffuses sunlight efficiently, resists yellowing under Bali's UV index, and handles coastal wind loads with ease.",
    bestFor: ["Patios", "Laundry Areas", "Commercial Decks"],
    highlights: ["Weatherproof corrugated profile", "Cost-effective daylighting"],
    imageUrl: "https://res.cloudinary.com/dlerwn8af/image/upload/v1786877404/kanopi_solartuff_veswl9.webp",
    imageAlt: "SolarTuff corrugated polycarbonate roof canopy in Bali",
  },
  {
    id: "alderon",
    name: "Alderon uPVC Canopy",
    category: "Architectural Roofing",
    tagline: "Superior heat & rain-noise insulation",
    description:
      "Double-walled twinwall and RS uPVC roofing designed to significantly reduce indoor heat transfer and dampen loud monsoon rain noise—zero rust and low maintenance.",
    bestFor: ["Carports", "Warehouses", "Backyards"],
    highlights: ["High thermal insulation", "Anti-corrosion uPVC"],
    imageUrl: "https://res.cloudinary.com/dlerwn8af/image/upload/v1786877404/kanopi_alderon_wszuu2.jpg",
    imageAlt: "Alderon uPVC twinwall canopy roof built for Bali monsoon weather",
  },
  {
    id: "pvc-membrane",
    name: "PVC Membrane Structure",
    category: "Tensile & Fabric",
    tagline: "Sculptural wide-span tensile architecture",
    description:
      "Architectural PVDF-coated PVC membrane stretched over engineered steel columns. Built for dramatic modern curves, large open spaces, and long-term weather resistance.",
    bestFor: ["Hotel Parking", "Beach Clubs", "Restaurants"],
    highlights: ["Wide column-free spans", "Waterproof & fire-retardant"],
    imageUrl: "https://res.cloudinary.com/dlerwn8af/image/upload/v1786877404/kanopi_membran_gov40t.jpg",
    imageAlt: "Architectural PVC membrane tensile canopy structure in Bali",
  },
  {
    id: "shade-sail",
    name: "Shade Sail Bali",
    category: "Tensile & Fabric",
    tagline: "Breathable coastal shade with modern geometry",
    description:
      "Tensioned triangular or rectangular shade sails using commercial HDPE or waterproof fabrics with marine-grade stainless steel hardware for breezy, stylish coverage.",
    bestFor: ["Poolside", "Gardens", "Outdoor Lounges"],
    highlights: ["Up to 95% UV block", "Marine-grade turnbuckles"],
    imageUrl: "/images/canopy/shade-sail.jpg",
    imageAlt: "Custom poolside shade sail installed at a tropical villa in Canggu Bali",
  },
  {
    id: "sunbrella",
    name: "Sunbrella Fabric Canopy",
    category: "Tensile & Fabric",
    tagline: "Fade-resistant luxury outdoor textiles",
    description:
      "Genuine Sunbrella solution-dyed acrylic fabric canopies crafted for boutique hospitality and residential terraces—resistant to mold, mildew, salt air, and UV fading.",
    bestFor: ["Resort Terraces", "Cafes", "Pool Decks"],
    highlights: ["Rich designer colorways", "Mold & mildew resistant"],
    imageUrl: "https://res.cloudinary.com/dlerwn8af/image/upload/v1786877403/kanopi_kain_vkryak.jpg",
    imageAlt: "Sunbrella outdoor fabric canopy covering a cafe terrace in Seminyak Bali",
  },
  {
    id: "awning",
    name: "Retractable & Fixed Awning",
    category: "Outdoor Systems",
    tagline: "Flexible storefront & terrace shading",
    description:
      "Manual or motorized retractable folding-arm awnings and fixed box awnings—giving you instant control over sunlight and shade for cafes, boutiques, and villa decks.",
    bestFor: ["Cafe Fronts", "Boutiques", "Balconies"],
    highlights: ["Manual or motorized remote", "Compact wall-mounted design"],
    imageUrl: "/images/canopy/awning.jpg",
    imageAlt: "Motorized retractable awning on a commercial facade in Bali",
  },
  {
    id: "pergola",
    name: "Custom Pergola",
    category: "Outdoor Systems",
    tagline: "Bespoke timber, steel & aluminum structures",
    description:
      "Custom-built architectural pergolas using kiln-dried wood, powder-coated aluminum, or galvanized steel—paired with glass, Alderon, louvers, or climbing greenery.",
    bestFor: ["Rooftops", "Garden Dining", "Poolside Cabanas"],
    highlights: ["Integrated LED & drainage", "Custom architectural finish"],
    imageUrl: "https://res.cloudinary.com/dlerwn8af/image/upload/v1786877404/kanopi_kayu_yuzxoc.jpg",
    imageAlt: "Custom modern aluminum and wood pergola built for a villa in Ubud Bali",
  },
];

const CATEGORIES: Category[] = [
  "All",
  "Architectural Roofing",
  "Tensile & Fabric",
  "Outdoor Systems",
];

interface CanopySolutionsGridProps {
  whatsappNumber?: string;
}

export default function CanopySolutionsGrid({
  whatsappNumber = "6281234567890", // Ganti dengan nomor WhatsApp PrimaSpace
}: CanopySolutionsGridProps) {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredSolutions =
    activeCategory === "All"
      ? CANOPY_SOLUTIONS
      : CANOPY_SOLUTIONS.filter((item) => item.category === activeCategory);

  const buildWhatsappUrl = (solutionName: string) => {
    const text = encodeURIComponent(
      `Hello PrimaSpace, I'd like to ask for pricing and consultation for ${solutionName} in Bali.`
    );
    return `https://wa.me/${whatsappNumber}?text=${text}`;
  };

  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-600">
              <Layers className="h-4 w-4" />
              <span>9 Specialized Shade Systems</span>
            </div>
            <h2
              id="solutions-heading"
              className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Canopy, Membrane &amp; Pergola Systems Tailored for Bali
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Choose the right balance of daylight, heat insulation, rain protection,
              and architectural aesthetic for your villa, cafe, or commercial project.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter canopy systems by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid of 9 Solutions */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredSolutions.map((solution) => (
            <article
              key={solution.id}
              id={solution.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-emerald-300 hover:shadow-md"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src={solution.imageUrl}
                  alt={solution.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-slate-950/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {solution.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-slate-900">
                  {solution.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-emerald-700">
                  {solution.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {solution.description}
                </p>

                {/* Key Highlights */}
                <ul className="mt-4 space-y-1.5">
                  {solution.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Best For Tags */}
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                  {solution.bestFor.map((place) => (
                    <span
                      key={place}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                    >
                      {place}
                    </span>
                  ))}
                </div>

                {/* Action Footer */}
                <div className="mt-5 pt-2">
                  <a
                    href={buildWhatsappUrl(solution.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-emerald-500 hover:bg-emerald-500 hover:text-slate-950"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Get Quote for {solution.name}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-70" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}