'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

declare global {
  interface Window {
    gtag_report_conversion?: (url?: string) => boolean | void;
  }
}

export function WhatsAppFloat() {
  const pathname = usePathname() || '/';

  // Determine service context from pathname
  let serviceLabel = 'Layanan Anda';
  if (pathname.startsWith('/kontraktor-bali')) serviceLabel = 'Kontraktor Bali (bangunan/renovasi)';
  else if (pathname.startsWith('/kontraktor-interior-bali')) serviceLabel = 'Kontraktor Interior Bali (interior & finishing)';
  else if (pathname.startsWith('/kontraktor-kolam-renang-bali')) serviceLabel = 'Kontraktor Kolam Renang Bali';
  else if (pathname.startsWith('/kitchen-set-bali') || pathname.startsWith('/kitchen-set')) serviceLabel = 'Kitchen Set Custom Bali';
  else if (pathname.startsWith('/booth-pameran-bali')) serviceLabel = 'Booth Pameran Bali';
  else if (pathname.startsWith('/kanopi-bali')) serviceLabel = 'Kanopi Bali';
  else if (pathname.startsWith('/acp-bali')) serviceLabel = 'ACP Bali';
  else if (pathname.startsWith('/alumunium-bali')) serviceLabel = 'Alumunium Bali';
  else if (pathname.startsWith('/neonbox-bali')) serviceLabel = 'Neon Box Bali';

  const defaultMessage = `Halo PrimaSpace, saya tertarik dengan ${serviceLabel}. Bisa dapat info estimasi dan RAB?`;
  const waHref = `https://wa.me/6282114507599?text=${encodeURIComponent(defaultMessage)}`;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window !== 'undefined' && typeof window.gtag_report_conversion === 'function') {
      e.preventDefault();
      let opened = false;
      const openWhatsApp = () => {
        if (!opened) {
          opened = true;
          window.open(waHref, '_blank', 'noopener,noreferrer');
        }
      };

      window.gtag_report_conversion(undefined);
      setTimeout(openWhatsApp, 250);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label={`Konsultasi via WhatsApp - ${serviceLabel}`}
        className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 p-3 shadow-lg hover:scale-105 transition-transform duration-200"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
          <path d="M20.52 3.48A11.85 11.85 0 0 0 12.03.75C6.17.75 1.53 5.39 1.53 11.25c0 1.98.52 3.92 1.52 5.63L1.24 23.25l1.66-1.74a11.4 11.4 0 0 0 5.13 1.12h.01c5.86 0 10.5-4.64 10.5-10.5 0-2.8-1.09-5.44-3.07-7.42Z" fill="currentColor" />
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.149-.672.15-.198.297-.769.967-.942 1.166-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.479-1.761-1.652-2.058-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.496.099-.199.05-.372-.025-.521-.074-.149-.672-1.617-.92-2.214-.242-.58-.488-.502-.672-.511l-.572-.01c-.199 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" fill="#065f46" />
        </svg>

        <span className="hidden sm:inline-block bg-white/5 text-white px-3 py-2 rounded-full text-sm font-semibold tracking-wide">
          Konsultasi via WhatsApp
        </span>
      </a>

      {/* subtle floating pulse for attention on larger screens */}
      <span className="hidden md:inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden />
    </div>
  );
}
