'use client';

import React from 'react';

declare global {
  interface Window {
    gtag_report_conversion?: (url?: string) => boolean | void;
  }
}

interface WhatsAppCtaButtonProps {
  href: string;
  className?: string;
  children: React.ReactNode;
}

export default function WhatsAppCtaButton({
  href,
  className,
  children,
}: WhatsAppCtaButtonProps) {
  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window !== 'undefined' && typeof window.gtag_report_conversion === 'function') {
      e.preventDefault();
      let opened = false;
      const openWhatsApp = () => {
        if (!opened) {
          opened = true;
          window.open(href, '_blank', 'noopener,noreferrer');
        }
      };

      window.gtag_report_conversion(undefined);
      setTimeout(openWhatsApp, 250);
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleWhatsAppClick}
      className={className}
    >
      {children}
    </a>
  );
}