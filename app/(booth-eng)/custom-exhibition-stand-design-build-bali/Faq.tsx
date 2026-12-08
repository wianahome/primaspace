'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';

interface CustomFaqItem {
  id: string;
  question: string;
  answer: string;
}

const CUSTOM_FAQ_ITEMS: CustomFaqItem[] = [
  {
    id: 'custom-design-and-build-together',
    question:
      'Can PrimaSpace handle both custom 3D stand design and physical build in Bali?',
    answer:
      'Yes. We offer end-to-end custom exhibition stand design and build under one roof—starting with spatial layout and photorealistic 3D renders, continuing to structural CAD and electrical drawings, and finishing with CNC fabrication, spray-duco/HPL finishing, and on-site installation in Bali.',
  },
  {
    id: 'design-fee-credited',
    question:
      'How does 3D stand design pricing work if we decide to fabricate with PrimaSpace?',
    answer:
      'We charge a clear 3D design and technical drawing fee based on stand size and complexity. When you confirm turnkey stand fabrication with our Bali workshop, the design fee is credited toward your production invoice so you do not pay twice.',
  },
  {
    id: 'double-decker-and-pavilions',
    question:
      'Do you design and build double-decker stands, curved island booths, and country pavilions in Bali?',
    answer:
      'Yes. Our engineering and CNC workshop team builds custom curved island stands, peninsula booths, country pavilions, and two-story/double-decker structures—complete with structural load planning, staircases, and compliance with BNDCC, BICC Nusa Dua, and resort venue rules.',
  },
  {
    id: 'build-from-existing-3d',
    question:
      'What if our overseas brand agency already created the 3D stand design?',
    answer:
      'We regularly execute build-to-print projects from external 3D models (SketchUp, 3ds Max, Rhino, or CAD/PDF). Our technical team reviews structural feasibility, adapts materials and finishes for local Bali execution, shares material swatches, and builds directly from your approved design.',
  },
  {
    id: 'finishing-and-av-integration',
    question:
      'What materials, finishes, and AV elements can be integrated into a custom stand?',
    answer:
      'We fabricate custom structures using commercial multiplex, CNC-routed panels, HPL laminates, timber/fluted accents, tempered glass, and automotive-grade spray duco. We can also integrate LED videotron walls, 4K displays, illuminated 3D signage, and curated lounge furniture into the build.',
  },
  {
    id: 'timeline-custom-stand',
    question:
      'How far in advance should we start a custom exhibition stand design and build project in Bali?',
    answer:
      'We recommend starting 4 to 6 weeks before the event for full 3D design plus fabrication, or 3 to 4 weeks ahead if your 3D design is already finalized. For tight turnarounds at BNDCC, BICC, or Sanur, contact us early to check available CNC and carpentry slots.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: CUSTOM_FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function Faq() {
  const [openId, setOpenId] = useState<string | null>(CUSTOM_FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const whatsappUrl =
    'https://wa.me/6282114507599?text=Hello%20PrimaSpace%20Bali,%20we%20have%20questions%20about%20Custom%20Exhibition%20Stand%20Design%20%26%20Build%20in%20Bali.';

  return (
    <section
      id="faq"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-slate-900"
    >
      {/* FAQ Schema for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Section Header */}
      <div className="text-center space-y-4">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
          <HelpCircle className="w-3.5 h-3.5" />
          Design &amp; Build FAQ
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Custom Stand Design &amp; Build{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Questions Answered
          </span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Clear answers on 3D concept design, structural engineering, CNC fabrication, and venue readiness for custom exhibition stands in Bali.
        </p>
      </div>

      {/* Accordion List */}
      <div className="mt-12 space-y-3.5">
        {CUSTOM_FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;

          return (
            <div
              key={item.id}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isOpen
                  ? 'bg-slate-900/80 border-cyan-500/40'
                  : 'bg-slate-900/40 border-slate-800/90 hover:border-slate-700'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-expanded={isOpen}
                className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <span className="text-sm sm:text-base font-bold text-white leading-snug">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-cyan-400' : 'text-slate-400'
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Direct Contact Prompt */}
      <div className="mt-10 text-center">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-cyan-300 bg-slate-900 border border-cyan-500/30 hover:bg-cyan-500/15 transition-all"
        >
          <MessageSquare className="w-4 h-4" />
          Ask Our Bali 3D Design &amp; Fabrication Team
        </a>
      </div>
    </section>
  );
}