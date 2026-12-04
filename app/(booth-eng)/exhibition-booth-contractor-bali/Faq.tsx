'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'choose-exhibition-booth-contractor-bali',
    question:
      'What should an international organizer look for when hiring an exhibition booth contractor in Bali?',
    answer:
      'When choosing an exhibition booth contractor in Bali, verify that the vendor operates a real in-house workshop in Bali, understands convention venue rules (such as BNDCC, BICC Nusa Dua, and Sanur), provides transparent itemized BOQs, and assigns an English-speaking project manager who can coordinate build-up schedules and dismantling reliably.',
  },
  {
    id: 'exhibition-stand-builder-bali-vs-shipping',
    question:
      'Is hiring a local exhibition stand builder in Bali better than shipping booth materials from overseas?',
    answer:
      'Yes. Working with a local exhibition stand builder in Bali helps overseas agencies and exhibitors avoid high international air/sea freight costs, customs clearance delays, and damaged displays. We fabricate custom timber, CNC, HPL, and duco structures directly in Bali and deliver them straight to your event venue.',
  },
  {
    id: 'trade-show-booth-builder-bali-lead-time',
    question:
      'How early should we contact a trade show booth builder in Bali for an upcoming event?',
    answer:
      'For custom stands, country pavilions, or multi-booth projects, we recommend contacting a trade show booth builder in Bali 3 to 5 weeks prior to build-up. If you have an existing 3D design or an urgent timeline at BNDCC, BICC, or a Bali resort venue, reach out to check our current workshop production schedule.',
  },
  {
    id: 'custom-3d-and-venue-compliance',
    question:
      'Can you build from our agency 3D files and handle BNDCC or BICC venue technical requirements?',
    answer:
      'Yes. As a full-service exhibition booth contractor in Bali, we can fabricate from your existing 3D/CAD drawings or create custom designs from scratch, prepare technical shop drawings, and coordinate contractor passes, loading dock access, and safety compliance across Bali’s major convention and hotel venues.',
  },
  {
    id: 'white-label-partner-for-overseas-eo',
    question:
      'Do you work as a white-label production partner for overseas event organizers and agencies?',
    answer:
      'Yes. Many overseas event organizers and experiential agencies partner with us as their on-the-ground exhibition stand builder in Bali. We can work under NDA, share daily workshop progress photos and videos, issue clear USD or IDR invoices, and support your team from build-up through post-event dismantling.',
  },
  {
    id: 'bundled-av-and-furniture',
    question:
      'Can you supply LED screens, furniture, and on-site support alongside custom booth fabrication?',
    answer:
      'Yes. Beyond custom carpentry and branding, our trade show booth builder team in Bali can coordinate booth furniture, counters, LED displays/TVs, and on-site standby technicians so your booth is turnkey and ready before doors open.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const whatsappUrl =
    'https://wa.me/6281234567890?text=Hello%20PrimaSpace%20Bali,%20we%20are%20looking%20for%20an%20exhibition%20booth%20contractor%20in%20Bali%20and%20have%20a%20few%20questions.';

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
          Frequently Asked Questions
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Exhibition Booth Contractor{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Bali FAQ
          </span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Practical answers for overseas event organizers, brand agencies, and exhibitors searching for a reliable exhibition stand builder and trade show booth builder in Bali.
        </p>
      </div>

      {/* Accordion List */}
      <div className="mt-12 space-y-3.5">
        {FAQ_ITEMS.map((item) => {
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
          Still Have Questions? Chat With Our Bali Production Team
        </a>
      </div>
    </section>
  );
}