import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Sidebar from '../_components/Sidebar';
import { requireAuth } from '../_lib/auth';
import { listTables } from '../_lib/db';
import { customMenu } from '../_lib/menu';

export const metadata: Metadata = {
  title: 'Data Dashboard',
  robots: { index: false, follow: false },
};
export const dynamic = 'force-dynamic';

export default async function PanelLayout({ children }: { children: ReactNode }) {
  await requireAuth();
  const tables = await listTables();

  // fixed inset-0 + z-[100] menutup header/footer/tombol WhatsApp milik situs utama.
  return (
    <div className="fixed inset-0 z-[100] flex bg-neutral-950 text-neutral-200">
      <Sidebar menu={customMenu} tables={tables} />
      <main className="min-w-0 flex-1 overflow-auto p-4 pt-16 md:p-8 md:pt-8">{children}</main>
    </div>
  );
}
