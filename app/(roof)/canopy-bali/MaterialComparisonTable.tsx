"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, SlidersHorizontal } from "lucide-react";

type CategoryFilter =
  | "All"
  | "Architectural Roofing"
  | "Tensile & Fabric"
  | "Outdoor Systems";

type RatingLevel = "High" | "Medium" | "Low" | "Variable";

interface MaterialRow {
  id: string;
  name: string;
  category: Exclude<CategoryFilter, "All">;
  framePairing: string;
  heatUvBlock: RatingLevel;
  rainProtection: RatingLevel;
  noiseDamping: RatingLevel;
  coastalResistance: string;
  bestFor: string;
}

const MATERIAL_ROWS: MaterialRow[] = [
  {
    id: "tempered-glass",
    name: "Tempered Glass",
    category: "Architectural Roofing",
    framePairing: "Powder-coated steel / SS spider",
    heatUvBlock: "Medium",
    rainProtection: "High",
    noiseDamping: "Low",
    coastalResistance: "High (with SS 316)",
    bestFor: "Minimalist villas, entryways",
  },
  {
    id: "solarflat",
    name: "SolarFlat",
    category: "Architectural Roofing",
    framePairing: "Hollow steel / aluminum",
    heatUvBlock: "Medium",
    rainProtection: "High",
    noiseDamping: "Low",
    coastalResistance: "Good (UV-coated)",
    bestFor: "Carports, walkways, light spans",
  },
  {
    id: "solartuff",
    name: "SolarTuff",
    category: "Architectural Roofing",
    framePairing: "Galvanized / steel truss",
    heatUvBlock: "Medium",
    rainProtection: "High",
    noiseDamping: "Low",
    coastalResistance: "Good (corrugated)",
    bestFor: "Patios, utility decks",
  },
  {
    id: "alderon",
    name: "Alderon (uPVC)",
    category: "Architectural Roofing",
    framePairing: "Steel hollow / galvanized",
    heatUvBlock: "High",
    rainProtection: "High",
    noiseDamping: "High",
    coastalResistance: "High (no rust)",
    bestFor: "Hot carports, heavy monsoon rain",
  },
  {
    id: "pvc-membrane",
    name: "PVC Membrane",
    category: "Tensile & Fabric",
    framePairing: "Engineered steel masts",
    heatUvBlock: "High",
    rainProtection: "High",
    noiseDamping: "Medium",
    coastalResistance: "High (PVDF coat)",
    bestFor: "Beach clubs, wide parking",
  },
  {
    id: "shade-sail",
    name: "Shade Sail",
    category: "Tensile & Fabric",
    framePairing: "SS 316 posts & cables",
    heatUvBlock: "High",
    rainProtection: "Variable",
    noiseDamping: "Medium",
    coastalResistance: "High (breathable)",
    bestFor: "Poolside, gardens, breezes",
  },
  {
    id: "sunbrella",
    name: "Sunbrella Fabric",
    category: "Tensile & Fabric",
    framePairing: "Aluminum / treated timber",
    heatUvBlock: "High",
    rainProtection: "High",
    noiseDamping: "High",
    coastalResistance: "High (mold-resistant)",
    bestFor: "Boutique cafes, lounges",
  },
  {
    id: "awning",
    name: "Awning (Retractable / Fixed)",
    category: "Outdoor Systems",
    framePairing: "Folding arm / aluminum box",
    heatUvBlock: "High",
    rainProtection: "Medium",
    noiseDamping: "Medium",
    coastalResistance: "Medium–High",
    bestFor: "Storefronts, flexible shade",
  },
  {
    id: "pergola",
    name: "Custom Pergola",
    category: "Outdoor Systems",
    framePairing: "Aluminum, timber, or steel",
    heatUvBlock: "Variable",
    rainProtection: "Variable",
    noiseDamping: "Variable",
    coastalResistance: "High (spec-dependent)",
    bestFor: "Rooftops, cabanas, dining",
  },
];

const FILTERS: CategoryFilter[] = [
  "All",
  "Architectural Roofing",
  "Tensile & Fabric",
  "Outdoor Systems",
];

function RatingBadge({ level }: { level: RatingLevel }) {
  const styles: Record<RatingLevel, string> = {
    High: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    Medium: "bg-amber-50 text-amber-700 ring-amber-600/20",
    Low: "bg-slate-100 text-slate-600 ring-slate-500/20",
    Variable: "bg-sky-50 text-sky-700 ring-sky-600/20",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[level]}`}
    >
      {level}
    </span>
  );
}

export default function MaterialComparisonTable() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");

  const rows =
    selectedCategory === "All"
      ? MATERIAL_ROWS
      : MATERIAL_ROWS.filter((row) => row.category === selectedCategory);

  return (
    <section
      id="comparison"
      aria-labelledby="comparison-heading"
      className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-700">
              <SlidersHorizontal className="h-4 w-4" />
              <span>Side-by-Side Specs</span>
            </div>
            <h2
              id="comparison-heading"
              className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Canopy &amp; Shade Material Comparison for Bali
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Compare heat insulation, rain coverage, acoustic comfort, and coastal
              durability before requesting a site survey.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter comparison table by category"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const active = selectedCategory === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(filter)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                    active
                      ? "bg-slate-900 text-white"
                      : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-900 text-xs font-semibold uppercase tracking-wider text-slate-200">
                <tr>
                  <th scope="col" className="px-5 py-4">
                    Material
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Heat &amp; UV
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Rain Guard
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Noise Damping
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Coastal Spec
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Best For
                  </th>
                  <th scope="col" className="px-5 py-4 text-right">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    className="transition hover:bg-emerald-50/40"
                  >
                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="font-semibold text-slate-900">
                        {row.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {row.framePairing}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <RatingBadge level={row.heatUvBlock} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <RatingBadge level={row.rainProtection} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <RatingBadge level={row.noiseDamping} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-slate-700">
                      {row.coastalResistance}
                    </td>
                    <td className="px-4 py-4 text-slate-700">{row.bestFor}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-right">
                      <Link
                        href={`#${row.id}`}
                        className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:text-emerald-800"
                      >
                        <span>View</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 text-xs text-slate-500">
          Note: Ratings reflect typical installations in Bali. Final structural
          sizing (steel/aluminum gauge, slope, anchors) is confirmed after on-site
          wind and drainage inspection.
        </p>
      </div>
    </section>
  );
}