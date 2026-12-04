import React from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Mail,
  MessageSquare,
  Sparkles,
} from 'lucide-react';

export default function FinalCta() {
  const whatsappUrl =
    'https://wa.me/6281234567890?text=Hello%20PrimaSpace%20Bali,%20we%20are%20planning%20an%20exhibition%20in%20Bali%20and%20would%20like%20to%20request%20a%20quote%20and%203D%20review.';

  const emailSubject = encodeURIComponent(
    'Exhibition Booth Inquiry — Bali Event (PrimaSpace)'
  );
  const emailBody = encodeURIComponent(
    'Hello PrimaSpace Bali Team,\n\nWe are looking for an exhibition booth contractor in Bali with the following details:\n- Event Name & Dates:\n- Venue in Bali (e.g., BNDCC / BICC / Sanur / Resort):\n- Booth Size (sqm) & Type (Custom / Pavilion / Shell Upgrade):\n- Do you already have 3D/CAD files? (Yes / No):\n\nBest regards,'
  );
  const mailtoUrl = `mailto:hello@primaspace.id?subject=${emailSubject}&body=${emailBody}`;

  return (
    <section
      id="contact-cta"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900"
    >
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950 border border-cyan-500/30 p-8 sm:p-12 lg:p-16 shadow-2xl">
        {/* Ambient Glow Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-cyan-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-fuchsia-500/15 blur-3xl"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left 8 Columns: Headline, Copy & CTA Buttons */}
          <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-300">
              <Sparkles className="w-3.5 h-3.5" />
              Ready to Build Your Stand in Bali?
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              Partner With a Reliable{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
                Exhibition Booth Contractor
              </span>{' '}
              in Bali
            </h2>

            <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Send your 3D renders, floor plan, or event brief today. Our Bali workshop team will prepare an itemized BOQ, confirm venue technical requirements, and map out your fabrication timeline.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl font-bold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-cyan-400 to-fuchsia-500 hover:opacity-95 transition-all shadow-lg shadow-cyan-500/20"
              >
                <MessageSquare className="w-5 h-5" />
                Chat on WhatsApp for Fast Quote
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={mailtoUrl}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-sm sm:text-base text-slate-200 bg-slate-950/90 border border-slate-700 hover:border-cyan-400/50 hover:text-cyan-300 transition-all"
              >
                <Mail className="w-5 h-5 text-cyan-400" />
                Send Brief via Email
              </a>
            </div>

            {/* Bottom Assurance Checklist */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                Itemized BOQ in 24–48 hours
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                In-house Bali workshop &amp; CNC team
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                BNDCC, BICC &amp; Bali resort coverage
              </span>
            </div>
          </div>

          {/* Right 4 Columns: Quick Brief Checklist Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-cyan-300 font-bold text-sm">
                <Building2 className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>What to Include in Your Inquiry</span>
              </div>

              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-bold flex items-center justify-center shrink-0 text-[11px]">
                    1
                  </span>
                  <span>
                    <strong className="text-white">Event Dates &amp; Venue:</strong> e.g., BNDCC Nusa Dua, BICC, Sanur, or hotel ballroom.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-fuchsia-500/15 border border-fuchsia-500/30 text-fuchsia-300 font-bold flex items-center justify-center shrink-0 text-[11px]">
                    2
                  </span>
                  <span>
                    <strong className="text-white">Booth Size &amp; Layout:</strong> Dimensions (e.g., 6m × 6m island) and stand type.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-bold flex items-center justify-center shrink-0 text-[11px]">
                    3
                  </span>
                  <span>
                    <strong className="text-white">3D Files or Brief:</strong> SketchUp/3ds Max/CAD files or reference photos if available.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-fuchsia-500/15 border border-fuchsia-500/30 text-fuchsia-300 font-bold flex items-center justify-center shrink-0 text-[11px]">
                    4
                  </span>
                  <span>
                    <strong className="text-white">Add-Ons Needed:</strong> LED screens, TVs, furniture, rigging, or white-label NDA.
                  </span>
                </li>
              </ul>

              <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-400">
                Denpasar, Bali • Serving International Organizers &amp; Exhibitors Worldwide
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}