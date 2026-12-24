import type { Metadata } from "next";
import CanopyHero from "./CanopyHero";
import CanopySolutionsGrid from "./CanopySolutionsGrid";
import MaterialComparisonTable from "./MaterialComparisonTable";
import TropicalEngineeringSection from "./TropicalEngineeringSection";
import ProjectGalleryGrid from "./ProjectGalleryGrid";
import AreaCoverageSection from "./AreaCoverageSection";
import FAQAccordion from "./FAQAccordion";

export const metadata: Metadata = {
  title:
    "Canopy Bali, Pergola & Outdoor Shade Specialist in Bali | PrimaSpace",
  description:
    "Custom canopy and shade installation in Bali: tempered glass, SolarFlat, SolarTuff, Alderon, PVC membrane, shade sails, Sunbrella awnings, and pergolas for villas & commercial spaces.",
  alternates: {
    canonical: "/en/canopy-bali",
    languages: {
      en: "/en/canopy-bali",
      id: "/canopy-bali",
    },
  },
  openGraph: {
    title: "Custom Canopy, Pergola & Outdoor Shade Solutions in Bali",
    description:
      "Architectural shade structures built for Bali's tropical climate. Tempered glass, PVC membrane, shade sails, Sunbrella awnings, Alderon, SolarFlat, SolarTuff & pergolas.",
    type: "website",
  },
};

const canopySchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Custom Canopy, Pergola & Outdoor Shade Installation Bali",
  provider: {
    "@type": "Organization",
    name: "PrimaSpace",
    url: "https://primaspace.id",
  },
  areaServed: [
    "Canggu",
    "Seminyak",
    "Uluwatu",
    "Jimbaran",
    "Nusa Dua",
    "Sanur",
    "Ubud",
    "Denpasar",
    "Tabanan",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Canopy & Shade Systems",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tempered Glass Canopy" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "SolarFlat Canopy" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "SolarTuff Canopy" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Alderon uPVC Canopy" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "PVC Membrane Tensile Structure" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Shade Sail Bali" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sunbrella Fabric Canopy & Awning" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Retractable & Fixed Awning" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Pergola Bali" } },
    ],
  },
};

export default function CanopyBaliEnglishPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(canopySchema) }}
      />
        <CanopyHero whatsappNumber="6282114507599" />
        <CanopySolutionsGrid whatsappNumber="6282114507599" />
        <MaterialComparisonTable />
        <TropicalEngineeringSection />
        {/*<ProjectGalleryGrid whatsappNumber="6282114507599" />*/}
        <AreaCoverageSection whatsappNumber="6282114507599" />
        <FAQAccordion whatsappNumber="6282114507599"/>
    
      {/* QuoteCTASection */}
    </main>
  );
}