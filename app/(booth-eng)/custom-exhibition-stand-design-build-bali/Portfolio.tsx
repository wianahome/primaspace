'use client';

import React, { useState } from 'react';
import { ArrowRight, Layers, MapPin } from 'lucide-react';

type StandCategory =
  | 'All Custom Stands'
  | 'Custom Island Stands'
  | 'Double-Decker & Architectural'
  | 'Country Pavilions'
  | 'Peninsula & Corner Booths';

interface CustomStandProject {
  id: number;
  category: Exclude<StandCategory, 'All Custom Stands'>;
  venue: string;
  title: string;
  designBuildSpecs: string;
  dimensions: string;
  buildType: string;
  image: string;
}

const CUSTOM_PROJECTS: CustomStandProject[] = [
  {
    id: 1,
    category: 'Custom Island Stands',
    venue: 'BNDCC, Nusa Dua, Bali',
    title: 'Global FinTech Summit — Sculpted Curved Island Stand',
    designBuildSpecs:
      '3D Concept-to-Build • CNC Curved Multiplex + High-Gloss Spray Duco + Recessed LED',
    dimensions: '8m × 6m',
    buildType: '3D Design + Build',
    image: 'https://res.cloudinary.com/dlerwn8af/image/upload/v1796708110/custom-island-booth-bali_u2o6ke.jpg',
  },
  {
    id: 2,
    category: 'Double-Decker & Architectural',
    venue: 'BICC The Westin, Nusa Dua',
    title: 'International Energy Forum — Two-Story VIP Pavilion',
    designBuildSpecs:
      'Engineered Steel Mezzanine + Staircase + Suspended Branding Halo & Meeting Deck',
    dimensions: '10m × 6m',
    buildType: 'Architectural Build',
    image: 'https://res.cloudinary.com/dlerwn8af/image/upload/v1796709682/Gemini_Generated_Image_cp463rcp463rcp46_gnaidw.jpg',
  },
  {
    id: 3,
    category: 'Country Pavilions',
    venue: 'BNDCC, Nusa Dua, Bali',
    title: 'European Trade Delegation — Bespoke Multi-Zone Pavilion',
    designBuildSpecs:
      'Custom Timber Archways + 6 Exhibitor Counters + Central Lounge & LED Wall',
    dimensions: '15m × 6m',
    buildType: '3D Design + Build',
    image: 'https://res.cloudinary.com/dlerwn8af/image/upload/v1796708828/medical-booth-bali_dhwxd4.jpg',
  },
  {
    id: 4,
    category: 'Peninsula & Corner Booths',
    venue: 'Bali Beach Convention, Sanur',
    title: 'Asia-Pacific Medical Expo — 3-Side Open Peninsula Booth',
    designBuildSpecs:
      'Matte HPL Laminate + Backlit 3D Acrylic Signage + Interactive Product Plinths',
    dimensions: '6m × 4m',
    buildType: 'Custom Build',
    image: 'https://res.cloudinary.com/dlerwn8af/image/upload/v1796708511/bicc-booth-bali_bmqiot.jpg',
  },
  {
    id: 5,
    category: 'Custom Island Stands',
    venue: 'InterContinental, Jimbaran, Bali',
    title: 'Luxury Hospitality Showcase — Timber & Brass Feature Stand',
    designBuildSpecs:
      'Fluted Wood Panels + Brushed Gold Trim + Warm Architectural Spotlighting',
    dimensions: '6m × 6m',
    buildType: '3D Design + Build',
    image: 'https://res.cloudinary.com/dlerwn8af/image/upload/v1796709148/marine-booth-bali_uf1lsd.jpg',
  },
  {
    id: 6,
    category: 'Peninsula & Corner Booths',
    venue: 'The Mulia, Nusa Dua, Bali',
    title: 'Clean Mobility Launch — Cantilevered Header Corner Stand',
    designBuildSpecs:
      'Reinforced Cantilever Fascia + Seamless SEG Lightbox + Semi-Private VIP Room',
    dimensions: '7m × 4m',
    buildType: 'Agency 3D Build',
    image: 'https://res.cloudinary.com/dlerwn8af/image/upload/v1796709979/entrance-booth-bali_nxsfw9.jpg',
  },
];

const CATEGORIES: StandCategory[] = [
  'All Custom Stands',
  'Custom Island Stands',
  'Double-Decker & Architectural',
  'Country Pavilions',
  'Peninsula & Corner Booths',
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] =
    useState<StandCategory>('All Custom Stands');

  const filteredProjects =
    activeCategory === 'All Custom Stands'
      ? CUSTOM_PROJECTS
      : CUSTOM_PROJECTS.filter((item) => item.category === activeCategory);

  const whatsappUrl =
    'https://wa.me/6282114507599?text=Hello%20PrimaSpace%20Bali,%20we%20loved%20your%20custom%20exhibition%20stand%20portfolio%20and%20want%20to%20discuss%20a%203D%20design%20%26%20build%20project.';

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
          <Layers className="w-3.5 h-3.5" />
          3D Concept to Show-Floor Reality
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Bespoke Exhibition Stands{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Designed &amp; Built in Bali
          </span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Explore custom island booths, double-decker structures, and country pavilions engineered in our Denpasar CNC workshop for international exhibitors and event agencies.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                  : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-cyan-500/40 hover:text-white'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* 3-Column Custom Stand Grid */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="group rounded-2xl bg-slate-900/60 border border-slate-800/90 overflow-hidden hover:border-fuchsia-500/50 transition-all duration-300 flex flex-col"
          >
            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
              <img
                src={project.image}
                alt={`${project.title} — Custom exhibition stand design and build in Bali by PrimaSpace`}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

              {/* Top Left Category Tag */}
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-950/85 border border-slate-700/80 text-slate-200 backdrop-blur-md">
                {project.category}
              </span>

              {/* Top Right Dimensions & Scope Tag */}
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-fuchsia-500/20 border border-fuchsia-500/35 text-fuchsia-200 backdrop-blur-md">
                {project.dimensions} • {project.buildType}
              </span>
            </div>

            {/* Card Content */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  {project.venue}
                </p>
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-fuchsia-300 transition-colors line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                  {project.designBuildSpecs}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom CTA Strip */}
      <div className="mt-14 text-center space-y-4">
        <p className="text-sm text-slate-400">
          Need a bespoke 3D stand concept designed from scratch—or already have CAD/3D renders ready for fabrication in Bali?
        </p>
        <div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-cyan-300 bg-slate-900/90 border border-cyan-500/40 hover:bg-cyan-500/15 hover:border-cyan-400 transition-all"
          >
            Request Custom 3D Design &amp; Fabrication Quote
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}