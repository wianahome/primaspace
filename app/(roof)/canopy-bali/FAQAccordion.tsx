"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const CANOPY_FAQS: FAQItem[] = [
  {
    id: "best-material-heat-rain",
    question:
      "Which canopy material is best for blocking Bali's heat and heavy monsoon rain?",
    answer:
      "For maximum heat insulation and rain-noise damping, Alderon uPVC twinwall roofing is the top choice. If you prefer a softer architectural look for cafes or villa terraces, genuine Sunbrella outdoor fabric and PVDF-coated PVC membranes also block UV effectively while handling heavy rain.",
  },
  {
    id: "coastal-rust-resistance",
    question:
      "Will steel canopy frames rust quickly near the ocean in Canggu or Uluwatu?",
    answer:
      "Standard untreated steel corrodes quickly in Bali's salt air. For coastal sites, we specify galvanized or powder-coated aluminum framing, epoxy primer with polyurethane topcoats, and marine-grade 316 stainless steel bolts, cables, and spider fittings to maximize lifespan.",
  },
  {
    id: "glass-vs-solarflat",
    question:
      "What is the difference between Tempered Glass and SolarFlat polycarbonate?",
    answer:
      "Both offer clear, modern aesthetics. Tempered or laminated glass is heavier, more rigid, and scratch-resistant—ideal for high-end villa entrances and skylights. SolarFlat is a flat solid polycarbonate sheet that looks similar to glass but is much lighter, impact-resistant, and more economical for wide carports and walkways.",
  },
  {
    id: "shade-sail-waterproof",
    question: "Are Bali shade sails waterproof or only for sun protection?",
    answer:
      "We offer both. Commercial HDPE shade sails are breathable—allowing hot air and breezes to pass through while blocking up to 95% of UV rays—making them ideal for poolside lounges. If you need full rain coverage, we can fabricate waterproof membrane sails with the proper drainage slope.",
  },
  {
    id: "estimated-timeline",
    question:
      "How long does fabrication and installation take from site survey to handover?",
    answer:
      "Typical residential and villa canopy projects take 10 to 21 working days after final design approval and deposit. Larger commercial PVC membrane structures, custom motorized awnings, or multi-level pergolas may require 3 to 5 weeks depending on engineering and material lead times.",
  },
  {
    id: "pricing-and-survey",
    question: "How is canopy pricing calculated, and is the site survey free?",
    answer:
      "Pricing is calculated per square meter (m²) based on the chosen roofing material, frame specification (steel hollow, WF beam, aluminum, or timber), coastal hardware grade, height, and site access. Yes, we provide free on-site surveys and detailed quotations across Denpasar, Badung, Canggu, Seminyak, Uluwatu, Jimbaran, Nusa Dua, Sanur, Ubud, and Tabanan.",
  },
  {
    id: "warranty",
    question: "Do you provide a warranty against leaks and structural defects?",
    answer:
      "Yes. All PrimaSpace installations include a workmanship and leak-seal warranty, alongside manufacturer warranties for branded materials such as Alderon, SolarFlat, SolarTuff, Sunbrella fabrics, and PVDF membranes (coverage terms vary by product line and are detailed in your quotation).",
  },
];

interface FAQAccordionProps {
  whatsappNumber?: string;
}

export default function FAQAccordion({
  whatsappNumber = "6281234567890", // Ganti dengan nomor WhatsApp PrimaSpace
}: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(CANOPY_FAQS[0].id);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: CANOPY_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello PrimaSpace, I have a question about canopy / outdoor shade installation in Bali."
  )}`;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-slate-200 bg-white py-20 sm:py-24"
    >
      {/* Synced FAQPage Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <div className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-700">
            <HelpCircle className="h-4 w-4" />
            <span>Common Questions</span>
          </div>
          <h2
            id="faq-heading"
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Canopy &amp; Pergola FAQs for Bali
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            Quick answers on materials, coastal durability, lead times, and free
            site surveys.
          </p>
        </div>

        {/* Accordion List */}
        <div className="mt-12 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50/50">
          {CANOPY_FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="transition">
                <button
                  type="button"
                  id={`faq-btn-${faq.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-500"
                >
                  <span className="text-base font-semibold text-slate-900">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-emerald-600" : ""
                    }`}
                  />
                </button>

                <div
                  id={`faq-panel-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-btn-${faq.id}`}
                  className={`grid transition-all duration-200 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Prompt */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-emerald-200/80 bg-emerald-50/60 px-6 py-5 sm:flex-row">
          <div className="text-center sm:text-left">
            <h3 className="text-sm font-semibold text-slate-900">
              Still deciding between two materials?
            </h3>
            <p className="mt-0.5 text-sm text-slate-600">
              Send us a photo of your space for a quick recommendation.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Ask via WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}