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
  title: 'Exhibition Booth Contractor Bali | Custom Stand Builder & Fabrication - PrimaSpace',
  description:
    'Trusted exhibition booth contractor in Bali with an in-house fabrication workshop. Custom stand design, 3D rendering, production, and on-site installation at BNDCC, BICC & major Bali venues for international organizers.',
  keywords: [
    'exhibition booth contractor bali',
    'exhibition stand builder bali',
    'trade show booth builder bali',
    'custom exhibition stand bali',
    'event booth fabrication bali',
    'exhibition booth builder BNDCC',
    'local event production partner bali',
  ],
  alternates: {
    canonical: 'https://primaspace.id/exhibition-booth-contractor-bali',
  },
  openGraph: {
    title: 'Exhibition Booth Contractor Bali | In-House Workshop & Custom Fabrication',
    description:
      'End-to-end exhibition stand design, CNC fabrication, and installation in Bali for international event organizers and exhibitors.',
    url: 'https://primaspace.id/exhibition-booth-contractor-bali',
    siteName: 'PrimaSpace Bali',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Exhibition Booth Contractor & Custom Stand Fabrication Bali',
  provider: {
    '@type': 'LocalBusiness',
    name: 'PrimaSpace Bali',
    url: 'https://primaspace.id',
    areaServed: {
      '@type': 'Place',
      name: 'Bali, Indonesia',
    },
  },
  serviceType: 'Exhibition Stand Design, Fabrication & Installation',
  description:
    'In-house exhibition booth contractor in Bali serving international event organizers, MICE agencies, and exhibitors across BNDCC, BICC Nusa Dua, and Sanur.',
};

export default function ExhibitionBoothContractorBaliPage() {
  const whatsappUrl =
    'https://wa.me/6281234567890?text=Hello%20PrimaSpace%20Bali,%20we%20are%20looking%20for%20an%20exhibition%20booth%20contractor%20in%20Bali.';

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
              Services
            </a>
            <a href="#portfolio" className="hover:text-cyan-400 transition-colors">
              Portfolio
            </a>
            <a href="#workshop" className="hover:text-cyan-400 transition-colors">
              In-House Workshop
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
            Request a Quote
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

      {/* 3. Core Fabrication Capabilities Section (SEO Anchor & Quick Overview) */}
      <section
        id="workshop"
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900"
      >
        <div className="text-center space-y-4 mb-12">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-300">
            Direct Bali Fabrication Partner
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            End-to-End{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
              Exhibition Stand Solutions
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Built directly in our Bali workshop with precision CNC machining, custom carpentry, and strict compliance with international convention venue standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-xl mb-4">
              01
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">
              Custom Exhibition Booths
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Bespoke island, peninsula, and inline stands engineered with multiplex, HPL, spray duco finishing, integrated LED lighting, and structural rigging.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-fuchsia-500/50 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-fuchsia-500/10 text-fuchsia-400 flex items-center justify-center font-bold text-xl mb-4">
              02
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">
              Country Pavilions & Stage Sets
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Large-scale multi-exhibitor pavilions, registration counters, feature walls, and conference backdrops for international summits and trade expos.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-pink-500/50 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center font-bold text-xl mb-4">
              03
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">
              White-Label Production for EO
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Reliable local production partner in Bali for overseas event agencies—from 3D technical drawings and pre-assembly QC to on-site installation and dismantling.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Footer */}
      <footer className="border-t border-slate-800 py-10 px-4 text-center text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            © {new Date().getFullYear()} PrimaSpace Bali — Exhibition Booth Contractor & Custom Fabrication. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-slate-400">
            <a href="#portfolio" className="hover:text-cyan-400 transition-colors">
              Projects
            </a>
            <a href="#services" className="hover:text-cyan-400 transition-colors">
              Capabilities
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
              Contact Bali Team
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}