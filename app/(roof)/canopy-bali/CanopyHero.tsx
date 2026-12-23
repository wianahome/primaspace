import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  SunMedium,
} from "lucide-react";

const HERO_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Coastal-Grade Durability",
    description: "Anti-rust aluminum, galvanized steel & marine stainless frames.",
  },
  {
    icon: SunMedium,
    title: "Built for Bali's Climate",
    description: "UV-blocking fabrics, heat insulation & heavy-rain drainage.",
  },
  {
    icon: MapPin,
    title: "Free On-Site Survey",
    description: "Canggu, Seminyak, Uluwatu, Ubud, Sanur & across Bali.",
  },
];

const FEATURED_SYSTEMS = [
  "Tempered Glass",
  "SolarFlat",
  "SolarTuff",
  "Alderon",
  "PVC Membrane",
  "Shade Sail",
  "Sunbrella",
  "Retractable Awning",
  "Custom Pergola",
];

interface CanopyHeroProps {
  whatsappNumber?: string;
  heroImageUrl?: string;
  heroImageAlt?: string;
}

export default function CanopyHero({
  whatsappNumber = "6281234567890", // Ganti dengan nomor WhatsApp PrimaSpace
  heroImageUrl = "/images/canopy-bali-hero.jpg", // Ganti dengan path gambar proyek terbaik
  heroImageAlt = "Custom architectural tempered glass canopy and pergola installed at a modern villa in Bali",
}: CanopyHeroProps) {
  const whatsappMessage = encodeURIComponent(
    "Hello PrimaSpace, I'd like to request a free site survey and quotation for a canopy / outdoor shade structure in Bali."
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section
      aria-label="Custom Canopy and Outdoor Shade Solutions in Bali"
      className="relative overflow-hidden bg-slate-950 text-white"
    >
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImageUrl}
          alt={heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/40"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          {/* Eyebrow / Location Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-300 backdrop-blur-sm">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>Serving Villas, Hotels & Cafes Across Bali</span>
          </div>

          {/* Primary SEO H1 */}
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Custom Canopy, Pergola &amp; Outdoor Shade Solutions in Bali
          </h1>

          {/* Supporting Copy */}
          <p className="mt-6 text-lg leading-relaxed text-slate-300 sm:text-xl">
            Architectural roofing and tensile shade systems engineered for Bali&apos;s
            tropical heat, monsoon rains, and coastal air—custom-fabricated and
            installed by <strong className="font-semibold text-white">PrimaSpace</strong>.
          </p>

          {/* 9 Materials Quick Pills (Natural Keyword Context) */}
          <div className="mt-6 flex flex-wrap gap-2" aria-label="Available canopy systems">
            {FEATURED_SYSTEMS.map((system) => (
              <span
                key={system}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200 backdrop-blur-sm"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                {system}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-base font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              <MessageCircle className="h-5 w-5" />
              Request Free Site Survey
            </a>

            <Link
              href="#solutions"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              Explore 9 Shade Systems
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Bottom Trust Signals */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
          {HERO_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-emerald-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-white">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}