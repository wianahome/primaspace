import React from 'react';
import type { Metadata } from 'next';
import Hero from './Hero';
import Portfolio from './Portfolio';
import Services from './Services';
import ClientLogos from './ClientLogos';
import PriceCalculator from './PriceCalculator';
import Features from './Features';
import Process from './Process';
import ServiceArea from './ServiceArea';
import Testimonials from './Testimonials';
import Faq from './Faq';
import FinalCta from './FinalCta';

export const metadata: Metadata = {
  title:
    'Custom Exhibition Stand Design & Build Bali | Bespoke Booth Builder - PrimaSpace',
  description:
    'Bespoke custom exhibition stand design and build in Bali. From 3D architectural concepts and CNC fabrication to on-site installation at BNDCC, BICC Nusa Dua & Sanur for international brands and event organizers.',
  keywords: [
    'custom exhibition stand design and build bali',
    'custom exhibition stand bali',
    'bespoke trade show booth bali',
    'custom booth design bali',
    'double decker exhibition stand bali',
    'exhibition stand designer and builder bali',
  ],
  alternates: {
    canonical: 'https://primaspace.id/custom-exhibition-stand-design-build-bali',
  },
  openGraph: {
    title:
      'Custom Exhibition Stand Design & Build Bali | 3D Design & In-House Fabrication',
    description:
      'Turnkey custom exhibition stand design, engineering, CNC production, and installation in Bali for global exhibitors and overseas event agencies.',
    url: 'https://primaspace.id/custom-exhibition-stand-design-build-bali',
    siteName: 'PrimaSpace Bali',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Custom Exhibition Stand Design & Build Bali',
  provider: {
    '@type': 'LocalBusiness',
    name: 'PrimaSpace Bali',
    url: 'https://primaspace.id',
    areaServed: {
      '@type': 'Place',
      name: 'Bali, Indonesia',
    },
  },
  serviceType: 'Custom Exhibition Stand Architecture, 3D Design & Fabrication',
  description:
    'End-to-end custom exhibition stand design and build in Bali featuring 3D rendering, CAD engineering, in-house CNC workshop production, and on-site installation at BNDCC, BICC, and Bali venues.',
};

export default function CustomExhibitionStandDesignBuildBaliPage() {
  const whatsappUrl =
    'https://wa.me/6282114507599?text=Hello%20PrimaSpace%20Bali,%20we%20are%20interested%20in%20your%20Custom%20Exhibition%20Stand%20Design%20%26%20Build%20service%20in%20Bali.';

  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-cyan-500 selection:text-slate-950">
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Header / Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
              PRIMASPACE<span className="text-white">BALI</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#services" className="hover:text-cyan-400 transition-colors">
              Design &amp; Build
            </a>
            <a href="#portfolio" className="hover:text-cyan-400 transition-colors">
              Custom Stands
            </a>
            <a href="#process" className="hover:text-cyan-400 transition-colors">
              3D-to-Build Process
            </a>
            <a href="#venues" className="hover:text-cyan-400 transition-colors">
              Bali Venues
            </a>
            <a href="#faq" className="hover:text-cyan-400 transition-colors">
              FAQ
            </a>
          </nav>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm font-medium hover:bg-cyan-500/20 transition-all"
          >
            Start 3D Brief
          </a>
        </div>
      </header>

      {/* 2. Modular Sections */}
      <div className="pt-16">
        <Hero />
        <Portfolio />
        <Services />
        <ClientLogos />
        <PriceCalculator />
        <Features />
        <Process />
        <ServiceArea />
        <Testimonials />
        <Faq />
        <FinalCta />
      </div>

      {/* 3. Bespoke Design & Build Pillars Section */}
      <section
        id="design-build-pillars"
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900"
      >
        <div className="text-center space-y-4 mb-12">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-300">
            Bespoke Architecture &amp; Engineering
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Why Custom Stand{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
              Design &amp; Build Under One Roof
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            When your 3D exhibition designer and Bali fabrication workshop are the same team, every curve, rigging point, and lighting detail is engineered to be built cleanly on budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-xl mb-4">
              01
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">
              3D Concept &amp; Spatial Strategy
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Visitor flow planning, product demo zones, VIP meeting lounges, and photorealistic 3D renders tailored to your brand guidelines and booth orientation.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-fuchsia-500/50 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-fuchsia-500/10 text-fuchsia-400 flex items-center justify-center font-bold text-xl mb-4">
              02
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">
              Architectural CNC &amp; Duco Craft
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Precision CNC-routed curves, seamless spray-duco finishes, tempered glass showcases, and integrated 3D illuminated signage built in our Denpasar shop.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-pink-500/50 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center font-bold text-xl mb-4">
              03
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">
              Structural Safety &amp; Turnkey Handover
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Full load calculations for double-decker stands and overhead rigging, compliant with BNDCC, BICC, and Bali luxury resort engineering standards.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Footer */}
      <footer className="border-t border-slate-800 py-10 px-4 text-center text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            © {new Date().getFullYear()} PrimaSpace Bali — Custom Exhibition Stand Design &amp; Build. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-slate-400">
            <a href="/exhibition-booth-contractor-bali" className="hover:text-cyan-400 transition-colors">
              Exhibition Contractor Bali
            </a>
            <a href="#portfolio" className="hover:text-cyan-400 transition-colors">
              Custom Stands
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
              Request 3D Proposal
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}