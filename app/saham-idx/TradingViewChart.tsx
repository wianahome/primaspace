'use client';

import { memo, useEffect, useRef } from 'react';

// Widget gratis TradingView (Advanced Chart). Tanpa API key.
function TradingViewChart({ kode }: { kode: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.innerHTML = '';

    const widget = document.createElement('div');
    widget.className = 'tradingview-widget-container__widget';
    widget.style.height = '100%';
    widget.style.width = '100%';
    el.appendChild(widget);

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.async = true;
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol: `IDX:${kode}`,
      interval: 'D',
      timezone: 'Asia/Jakarta',
      theme: 'light',
      style: '1',
      locale: 'id',
      allow_symbol_change: false,
      hide_side_toolbar: true,
      save_image: false,
      support_host: 'https://www.tradingview.com',
    });
    el.appendChild(script);

    return () => {
      el.innerHTML = '';
    };
  }, [kode]);

  return <div ref={ref} className="tradingview-widget-container h-[460px] w-full" />;
}

export default memo(TradingViewChart);