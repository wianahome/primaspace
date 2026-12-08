'use client';

import React, { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';

type Category =
  | 'All Projects'
  | 'Custom Island Booth'
  | 'Country Pavilion'
  | 'Stage & Backdrop'
  | 'Inline & Peninsula';

interface ProjectItem {
  id: number;
  category: Exclude<Category, 'All Projects'>;
  venue: string;
  title: string;
  specs: string;
  dimensions: string;
  image: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    category: 'Custom Island Booth',
    venue: 'BNDCC, Nusa Dua, Bali',
    title: 'Global Tech Summit — 8m × 6m Island Stand',
    specs: 'CNC Multiplex + HPL Matte Finish + Seamless LED Screen & Rigging',
    dimensions: '8m × 6m',
    image: 'https://res.cloudinary.com/dlerwn8af/image/upload/v1796708110/custom-island-booth-bali_u2o6ke.jpg',
  },
  {
    id: 2,
    category: 'Country Pavilion',
    venue: 'BICC The Westin, Nusa Dua',
    title: 'ASEAN Trade & Tourism Pavilion — 12m × 6m',
    specs: 'Duco Spray Structure + Suspended Header + Custom Display Counters',
    dimensions: '12m × 6m',
    image: 'https://res.cloudinary.com/dlerwn8af/image/upload/v1796708511/bicc-booth-bali_bmqiot.jpg',
  },
  {
    id: 3,
    category: 'Stage & Backdrop',
    venue: 'Bali Beach Convention, Sanur',
    title: 'International Medical Congress Main Stage',
    specs: '24m Layered Timber Backdrop + Podium + DMX Architectural Lighting',
    dimensions: '24m × 5m',
    image: 'https://res.cloudinary.com/dlerwn8af/image/upload/v1796708828/medical-booth-bali_dhwxd4.jpg',
  },
  {
    id: 4,
    category: 'Inline & Peninsula',
    venue: 'InterContinental, Jimbaran',
    title: 'Hospitality & Marine Expo — 6m × 3m Peninsula',
    specs: 'Curved Laminate Wall + Backlit 3D Acrylic Logo + Lounge Area',
    dimensions: '6m × 3m',
    image: 'https://res.cloudinary.com/dlerwn8af/image/upload/v1796709148/marine-booth-bali_uf1lsd.jpg',
  },
  {
    id: 5,
    category: 'Custom Island Booth',
    venue: 'BNDCC, Nusa Dua, Bali',
    title: 'Clean Energy Forum — Double-Level Feature Stand',
    specs: 'Reinforced Steel & Timber Frame + Acrylic Lightboxes + VIP Deck',
    dimensions: '9m × 6m',
    image: 'https://res.cloudinary.com/dlerwn8af/image/upload/v1796709682/Gemini_Generated_Image_cp463rcp463rcp46_gnaidw.jpg',
  },
  {
    id: 6,
    category: 'Stage & Backdrop',
    venue: 'The Mulia, Nusa Dua, Bali',
    title: 'Gala Dinner & Brand Activation Entrance Arch',
    specs: 'Custom CNC Archway + Neon Flex Accents + Registration Counters',
    dimensions: '10m × 4m',
    image: 'https://res.cloudinary.com/dlerwn8af/image/upload/v1796709979/entrance-booth-bali_nxsfw9.jpg',
  },
];

const CATEGORIES: Category[] = [
  'All Projects',
  'Custom Island Booth',
  'Country Pavilion',
  'Stage & Backdrop',
  'Inline & Peninsula',
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<Category>('All Projects');

  const filteredProjects =
    activeCategory === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const whatsappUrl =
    'https://wa.me/6282114507599?text=Hello%20PrimaSpace%20Bali,%20I%20saw%20your%20exhibition%20booth%20portfolio%20and%20would%20like%20to%20discuss%20our%20booth%20design.';

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Selected Exhibition Projects{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Across Bali
          </span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          From custom island booths to international country pavilions—explore stands engineered and installed by our Bali workshop team for global organizers and exhibitors.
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

      {/* 3-Column Portfolio Grid */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="group rounded-2xl bg-slate-900/60 border border-slate-800/90 overflow-hidden hover:border-cyan-500/50 transition-all duration-300 flex flex-col"
          >
            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
              <img
                src={project.image}
                alt={`${project.title} built by PrimaSpace at ${project.venue}`}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

              {/* Category Pill (Top Left - matching screenshot) */}
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-950/85 border border-slate-700/80 text-slate-200 backdrop-blur-md">
                {project.category}
              </span>

              {/* Booth Size Pill (Top Right) */}
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 backdrop-blur-md">
                {project.dimensions}
              </span>
            </div>

            {/* Card Content */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-fuchsia-400">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  {project.venue}
                </p>
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                  {project.specs}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom CTA Strip (Matching Reference Layout) */}
      <div className="mt-14 text-center space-y-4">
        <p className="text-sm text-slate-400">
          Have an existing 3D design or floor plan ready for your upcoming Bali event?
        </p>
        <div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-cyan-300 bg-slate-900/90 border border-cyan-500/40 hover:bg-cyan-500/15 hover:border-cyan-400 transition-all"
          >
            Submit Your 3D Drawing for Free BOQ
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}