'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { logout } from '../_lib/actions';
import { BASE, type MenuItem } from '../_lib/menu';
import type { TableInfo } from '../_lib/db';

type Props = {
  menu: MenuItem[];
  tables: TableInfo[];
};

function linkClass(active: boolean): string {
  return [
    'block truncate rounded-md px-3 py-1.5 text-sm transition-colors',
    active ? 'bg-white/10 font-medium text-white' : 'text-neutral-400 hover:bg-white/5 hover:text-white',
  ].join(' ');
}

function SectionTitle({ children }: { children: string }) {
  return (
    <p className="mb-1 mt-5 px-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
      {children}
    </p>
  );
}

export default function Sidebar({ menu, tables }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const tableList = tables.filter((t) => t.kind === 'table');
  const viewList = tables.filter((t) => t.kind === 'view');
  const tableHref = (name: string) => `${BASE}/table/${encodeURIComponent(name)}`;

  return (
    <>
      {/* Tombol menu (hanya di layar kecil) */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed left-3 top-3 z-50 rounded-md border border-white/10 bg-neutral-900 px-3 py-2 text-sm text-white md:hidden"
        aria-label="Buka menu"
      >
        ☰ Menu
      </button>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={[
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-white/10 bg-neutral-900 transition-transform',
          'md:static md:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
          <span className="text-base font-semibold text-white">Data Dashboard</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="text-neutral-400 md:hidden"
            aria-label="Tutup menu"
          >
            ✕
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 pb-4" onClick={() => setOpen(false)}>
          <SectionTitle>Menu</SectionTitle>
          {menu.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass(pathname === item.href)}>
              {item.label}
            </Link>
          ))}

          {tableList.length > 0 && <SectionTitle>Tabel</SectionTitle>}
          {tableList.map((t) => (
            <Link key={t.name} href={tableHref(t.name)} className={linkClass(pathname === tableHref(t.name))}>
              {t.name}
            </Link>
          ))}

          {viewList.length > 0 && <SectionTitle>View</SectionTitle>}
          {viewList.map((t) => (
            <Link key={t.name} href={tableHref(t.name)} className={linkClass(pathname === tableHref(t.name))}>
              {t.name}
            </Link>
          ))}
        </nav>

        <form action={logout} className="border-t border-white/10 p-3">
          <button
            type="submit"
            className="w-full rounded-md border border-white/10 px-3 py-2 text-sm text-neutral-300 hover:bg-white/5"
          >
            Keluar
          </button>
        </form>
      </aside>
    </>
  );
}
