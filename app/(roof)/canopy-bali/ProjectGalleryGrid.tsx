"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Camera,
  Expand,
  MapPin,
  MessageCircle,
  Ruler,
  X,
} from "lucide-react";

type GalleryCategory =
  | "All"
  | "Glass & Polycarbonate"
  | "Alderon"
  | "Tensile & Fabric"
  | "Awnings & Pergolas";

type MaterialKey =
  | "Tempered Glass"
  | "SolarFlat"
  | "SolarTuff"
  | "Alderon"
  | "PVC Membrane"
  | "Shade Sail"
  | "Sunbrella"
  | "Awning"
  | "Pergola";

interface CanopyProject {
  id: string;
  title: string;
  material: MaterialKey;
  category: Exclude<GalleryCategory, "All">;
  area: string;
  propertyType: "Villa" | "Cafe & Bar" | "Resort" | "Residence";
  approxArea: string;
  frameSpec: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
}

const CANOPY_PROJECTS: CanopyProject[] = [
  {
    id: "proj-canggu-glass",
    title: "Minimalist Villa Entrance & Carport",
    material: "Tempered Glass",
    category: "Glass & Polycarbonate",
    area: "Canggu, Badung",
    propertyType: "Villa",
    approxArea: "38 m²",
    frameSpec: "Powder-coated steel + 12mm laminated tempered glass",
    summary:
      "Clean daylight canopy with concealed guttering and marine-grade anchors for a coastal villa.",
    imageUrl: "/images/projects/canggu-tempered-glass.jpg",
    imageAlt:
      "Tempered glass canopy installed at a modern villa entrance in Canggu, Bali",
  },
  {
    id: "proj-seminyak-solarflat",
    title: "Courtyard Walkway & Bike Deck",
    material: "SolarFlat",
    category: "Glass & Polycarbonate",
    area: "Seminyak, Badung",
    propertyType: "Residence",
    approxArea: "24 m²",
    frameSpec: "Matte black aluminum hollow + UV-coated SolarFlat",
    summary:
      "Lightweight solid polycarbonate roof providing glass-like clarity without heavy structural loads.",
    imageUrl: "/images/projects/seminyak-solarflat.jpg",
    imageAlt:
      "SolarFlat clear polycarbonate canopy along a courtyard walkway in Seminyak, Bali",
  },
  {
    id: "proj-sanur-solartuff",
    title: "Service Patio & Laundry Enclosure",
    material: "SolarTuff",
    category: "Glass & Polycarbonate",
    area: "Sanur, Denpasar",
    propertyType: "Villa",
    approxArea: "19 m²",
    frameSpec: "Galvanized steel truss + corrugated SolarTuff",
    summary:
      "Bright, weatherproof utility coverage engineered for high-humidity monsoon months.",
    imageUrl: "/images/projects/sanur-solartuff.jpg",
    imageAlt:
      "SolarTuff corrugated polycarbonate canopy over a service patio in Sanur, Bali",
  },
  {
    id: "proj-denpasar-alderon",
    title: "Heat-Insulated Family Carport",
    material: "Alderon",
    category: "Alderon",
    area: "Denpasar",
    propertyType: "Residence",
    approxArea: "42 m²",
    frameSpec: "Anti-rust coated hollow steel + Alderon twinwall",
    summary:
      "Cuts radiant heat and dampens heavy rain noise for two-car parking in warm urban conditions.",
    imageUrl: "/images/projects/denpasar-alderon.jpg",
    imageAlt:
      "Alderon twinwall uPVC canopy carport built for a residence in Denpasar, Bali",
  },
  {
    id: "proj-nusadua-membrane",
    title: "Resort Drop-Off & Guest Parking",
    material: "PVC Membrane",
    category: "Tensile & Fabric",
    area: "Nusa Dua, Badung",
    propertyType: "Resort",
    approxArea: "145 m²",
    frameSpec: "Engineered steel masts + PVDF-coated PVC membrane",
    summary:
      "Wide-span architectural tensile roof designed for high wind exposure and guest arrival comfort.",
    imageUrl: "/images/projects/nusadua-pvc-membrane.jpg",
    imageAlt:
      "Wide-span PVC membrane tensile canopy at a resort entrance in Nusa Dua, Bali",
  },
  {
    id: "proj-uluwatu-sail",
    title: "Cliffside Poolside Lounge Shade",
    material: "Shade Sail",
    category: "Tensile & Fabric",
    area: "Uluwatu, Badung",
    propertyType: "Villa",
    approxArea: "52 m²",
    frameSpec: "316 stainless steel posts & turnbuckles + HDPE sail",
    summary:
      "Breathable geometric shade sail anchored for coastal gusts while keeping ocean views open.",
    imageUrl: "/images/projects/uluwatu-shade-sail.jpg",
    imageAlt:
      "Custom poolside shade sail installed at a cliffside villa in Uluwatu, Bali",
  },
  {
    id: "proj-jimbaran-sunbrella",
    title: "Beachfront Cafe Terrace Canopy",
    material: "Sunbrella",
    category: "Tensile & Fabric",
    area: "Jimbaran, Badung",
    propertyType: "Cafe & Bar",
    approxArea: "64 m²",
    frameSpec: "Treated timber & marine hardware + Sunbrella fabric",
    summary:
      "Fade-resistant, mold-inhibiting outdoor textile canopy tailored for hospitality seating.",
    imageUrl: "/images/projects/jimbaran-sunbrella.jpg",
    imageAlt:
      "Sunbrella outdoor fabric canopy over a cafe terrace in Jimbaran, Bali",
  },
  {
    id: "proj-canggu-awning",
    title: "Storefront Motorized Shade System",
    material: "Awning",
    category: "Awnings & Pergolas",
    area: "Canggu, Badung",
    propertyType: "Cafe & Bar",
    approxArea: "28 m²",
    frameSpec: "Extruded aluminum cassette + folding-arm awning",
    summary:
      "Retractable facade shading that opens for sunset trade and retracts cleanly during storms.",
    imageUrl: "/images/projects/canggu-awning.jpg",
    imageAlt:
      "Motorized retractable awning mounted on a cafe storefront in Canggu, Bali",
  },
  {
    id: "proj-ubud-pergola",
    title: "Jungle Rooftop Cabana Pergola",
    material: "Pergola",
    category: "Awnings & Pergolas",
    area: "Ubud, Gianyar",
    propertyType: "Resort",
    approxArea: "56 m²",
    frameSpec: "Powder-coated aluminum louvers + integrated drainage",
    summary:
      "Custom architectural pergola balancing tropical foliage, warm lighting, and rain runoff.",
    imageUrl: "/images/projects/ubud-pergola.jpg",
    imageAlt:
      "Custom architectural pergola overlooking greenery in Ubud, Bali",
  },
];

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Glass & Polycarbonate",
  "Alderon",
  "Tensile & Fabric",
  "Awnings & Pergolas",
];

interface ProjectGalleryGridProps {
  whatsappNumber?: string;
}

export default function ProjectGalleryGrid({
  whatsappNumber = "6281234567890",
}: ProjectGalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("All");
  const [selectedArea, setSelectedArea] = useState<string>("All Areas");
  const [activeProject, setActiveProject] = useState<CanopyProject | null>(null);

  const areaOptions = useMemo(() => {
    const uniqueAreas = Array.from(new Set(CANOPY_PROJECTS.map((p) => p.area)));
    return ["All Areas", ...uniqueAreas];
  }, []);

  const filteredProjects = useMemo(() => {
    return CANOPY_PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesArea =
        selectedArea === "All Areas" || project.area === selectedArea;
      return matchesCategory && matchesArea;
    });
  }, [selectedCategory, selectedArea]);

  const buildProjectWhatsappUrl = (project: CanopyProject) => {
    const text = encodeURIComponent(
      `Hello PrimaSpace, I saw the "${project.title}" (${project.material}, ${project.area}) project on your website and would like a similar quote.`
    );
    return `https://wa.me/${whatsappNumber}?text=${text}`;
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-700">
              <Camera className="h-4 w-4" />
              <span>Selected Bali Installations</span>
            </div>
            <h2
              id="projects-heading"
              className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Canopy, Membrane &amp; Pergola Project Gallery
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Explore recent villas, resorts, cafes, and residences fitted with
              our custom shade systems across Bali.
            </p>
          </div>

          {/* Area Filter */}
          <div className="flex items-center gap-3">
            <label
              htmlFor="project-area-filter"
              className="text-sm font-medium text-slate-700"
            >
              Area:
            </label>
            <select
              id="project-area-filter"
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              {areaOptions.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by material category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
            <p className="text-sm font-medium text-slate-700">
              No projects match this category and area filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedArea("All Areas");
              }}
              className="mt-4 inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-emerald-300 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <Image
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-slate-950/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {project.material}
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-slate-950/75 px-2.5 py-1 text-xs font-medium text-white opacity-90 backdrop-blur-sm transition group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                    Inspect
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                      {project.area}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700">
                      {project.propertyType} · {project.approxArea}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold text-slate-900">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {project.summary}
                  </p>

                  <div className="mt-auto pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      View frame &amp; site specs →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox / Spec Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-slate-900">
              <Image
                src={activeProject.imageUrl}
                alt={activeProject.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <button
                type="button"
                aria-label="Close project preview"
                onClick={() => setActiveProject(null)}
                className="absolute right-3 top-3 rounded-full bg-slate-950/75 p-2 text-white transition hover:bg-slate-950"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-700">
                <span className="rounded-full bg-emerald-50 px-3 py-1 ring-1 ring-inset ring-emerald-600/20">
                  {activeProject.material}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                  {activeProject.area}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                  <Ruler className="h-3.5 w-3.5" />
                  {activeProject.approxArea}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 text-2xl font-bold text-slate-900"
              >
                {activeProject.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {activeProject.summary}
              </p>

              <div className="mt-4 rounded-xl bg-slate-50 p-3.5 text-sm text-slate-700 ring-1 ring-slate-200/80">
                <span className="font-semibold text-slate-900">
                  Frame &amp; Material Spec:{" "}
                </span>
                {activeProject.frameSpec}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>
                <a
                  href={buildProjectWhatsappUrl(activeProject)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  Request Similar Quote on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}